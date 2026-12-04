# Architecture documentation

This document shows the architecture of each lab in the CCT College Dublin Cloud Services (CA2) assessment. The labs were independent exercises. They are shown separately and must not be read as one combined production architecture.

Status labels used throughout:

| Label | Meaning |
|---|---|
| **Implemented** | Built and tested in the AWS Academy lab, with evidence in the assessment |
| **Research only** | Studied and analysed; not built in the lab |
| **Theoretical** | Discussed as a possible future option; not deployed |

The full report is in [docs/Medi_Advice_Cloud_Infrastructure_Portfolio_Report.pdf](Medi_Advice_Cloud_Infrastructure_Portfolio_Report.pdf). The main project overview is in [README.md](../README.md).

## Lab summary

| Task | Architecture | Status |
|---|---|---|
| 1. EC2 website deployment | Ubuntu EC2 instance running Apache2, with SFTP transfer | Implemented |
| 2. Samba interoperability | Samba read-only share on Ubuntu, accessed from Windows over SMB | Implemented (Windows); macOS not tested |
| 3. CloudFront CDN | Proposed CloudFront distribution in front of a private S3 origin | Research only |
| 4. VPC peering | Two VPCs connected by a peering connection, with IIS and Apache | Implemented |
| 5. CloudFormation | Template defining a security group, EC2 instance, EBS volume and S3 bucket | Implemented (lab); repository template not redeployed |
| 6. Internet Scale | No lab; analysis of scalability and energy use | Research only |
| 7. RDS MySQL and integration | RDS MySQL primary and read replica, with PHP pages on the Ubuntu instance | Implemented (challenge: web integration) |
| 8. Docker and ECR | Nginx Alpine container image, pushed to a private ECR repository | Implemented (challenge: ECR publication); Kubernetes theoretical |

---

## Task 1: EC2 website deployment

**Status: Implemented.** The Ubuntu instance is named Medi-Zilla in the report.

```mermaid
flowchart LR
  local["Local Windows computer<br/>FileZilla SFTP client"]
  browser["Web browser"]
  subgraph ec2 ["Ubuntu EC2 instance (Medi-Zilla)"]
    apache["Apache2<br/>document root /var/www/html"]
  end
  local -- "SFTP over SSH<br/>key-pair authentication" --> ec2
  browser -- "HTTP" --> apache
```

The website files were transferred with SFTP and served by Apache2. Browser and mobile tests confirmed that the site loaded from the instance's public address.

---

## Task 2: Samba interoperability

**Status: Implemented** for a Windows client. A macOS client was not tested.

```mermaid
flowchart LR
  win["Windows Server client<br/>in the same VPC"]
  subgraph linux ["Ubuntu EC2 instance (Medi-Zilla)"]
    samba["Samba share<br/>authenticated user, read-only"]
    dir["Shared directory<br/>Medi-Advice brochure"]
    samba --> dir
  end
  win -- "SMB over TCP 445<br/>net use authentication" --> samba
```

The share was reached through a UNC path. Attempts to create files were denied, which confirmed read-only access. The brochure was replaced over SFTP and verified with SHA-256 checksums.

---

## Task 3: CloudFront CDN

**Status: Research only.** CloudFront was not deployed, because the AWS Academy environment does not provide access to the service. The diagram shows a proposed design, not a deployed one.

```mermaid
flowchart LR
  users["Customers in Ireland<br/>and North America"]
  edge["CloudFront edge locations<br/>caching by TTL and headers"]
  s3[("Private Amazon S3 bucket<br/>proposed origin")]
  users -- "brochure request" --> edge
  edge -- "cache miss: origin request<br/>through origin access control" --> s3
```

The proposed design keeps the bucket private and allows only CloudFront to retrieve objects. Evaluation would use download latency in both target markets, the cache hit ratio and origin request counts. These are proposed measures, not results.

---

## Task 4: VPC peering

**Status: Implemented.** Two VPCs were used, representing the Manufacturing and Engineering departments.

```mermaid
flowchart LR
  subgraph mfg ["Manufacturing VPC"]
    iis["Windows Server<br/>Microsoft IIS website"]
  end
  subgraph eng ["Engineering VPC"]
    apache["Ubuntu EC2 instance<br/>Apache2 with Medi-Advice website"]
  end
  iis <-- "VPC peering connection<br/>routes in both route tables" --> apache
```

The peering connection was active, and route tables in both VPCs pointed to the peer. Security groups limited the permitted traffic. HTTP responses were confirmed in both directions using private IP addresses. The Engineering website was backed up and replaced over SFTP before the cross-VPC tests.

---

## Task 5: CloudFormation

**Status: Implemented** in the lab. The repository template ([infrastructure/cloudformation.yaml](../infrastructure/cloudformation.yaml)) is a sanitised, parameterised version. It has not been redeployed.

```mermaid
flowchart LR
  sg["Security group<br/>SSH 22: AllowedSshCidr parameter<br/>HTTP 80: 0.0.0.0/0"]
  ec2["EC2 instance<br/>t3.micro, AMI from AmiId parameter"]
  vol["EBS volume<br/>10 GiB, gp3"]
  s3["S3 bucket<br/>BucketName parameter<br/>all Block Public Access settings on"]
  ec2 -- "uses" --> sg
  vol -- "attached as /dev/sdf" --> ec2
```

The S3 bucket has no direct connection to the compute resources in the template. In the lab, the stack was built in stages with Change Sets: first the HTTP rule, then the EBS volume, then the S3 bucket. Each Change Set was reviewed before execution. Changing the bucket name required replacing the bucket; the original bucket was empty, and the EC2 and EBS resources were kept.

---

## Task 6: Internet Scale

**Status: Research only.** This task is a critical analysis of scalability, AI infrastructure and sustainability. It includes no lab and no architecture diagram.

Key points from the analysis:

- Cloud elasticity could let Medi-Advice grow without buying hardware.
- AI training and inference depend on accelerated computing, high-speed networking and significant electricity supply.
- Scaling decisions for Medi-Advice should be based on measured demand, not on the assumption that more capacity is always needed.

---

## Task 7: RDS MySQL and integration

**Status: Implemented.** The PHP pages (challenge task) are described in the report but are **not included** in this repository.

```mermaid
flowchart LR
  admin["MySQL Workbench<br/>administrator"]
  browser["Web browser"]
  subgraph ec2 ["Ubuntu EC2 instance (Medi-Zilla)"]
    php["PHP pages<br/>services and inventory"]
  end
  primary[("Amazon RDS for MySQL<br/>primary, mediadvice schema<br/>no public database access")]
  replica[("Read replica<br/>read_only enabled<br/>separate availability zone")]
  admin -- "TLS through SSH tunnel<br/>to the instance" --> ec2
  browser -- "HTTP" --> php
  php -- "application account<br/>SELECT on two tables, TLS" --> primary
  primary -- "asynchronous replication" --> replica
```

The database tables were `patients`, `physicians`, `services`, `appointments` and `medical_inventory`, using fictional records. The inventory table has a primary key, validation constraints and a generated `total_price` column. The validation queries returned **10 product types**, **2,200 units** and a total value of **$2,400.00** on the primary database and on the read replica.

Asynchronous replication can lag behind the primary. Promoting the replica is a manual step and is not the same as automatic Multi-AZ failover.

---

## Task 8: Docker and ECR

**Status: Implemented.** The Dockerfile in this repository ([docker/Dockerfile](../docker/Dockerfile)) matches the Nginx Alpine implementation documented in the assessment. It was not rebuilt during portfolio preparation.

```mermaid
flowchart LR
  src["Dockerfile and website/ folder"]
  img["Container image<br/>nginx:alpine base<br/>mediadvice-web v1"]
  cont["Local container on the<br/>Ubuntu instance<br/>host port 8080 to container port 80"]
  ecr[("Private Amazon ECR repository<br/>mediadvice-web")]
  src -- "docker build" --> img
  img -- "docker run" --> cont
  img -- "docker tag and push<br/>AWS CLI with instance profile" --> ecr
```

The container used host port 8080 so that it did not conflict with the Apache service on port 80. The image was built from the static website only; no database credentials were included in the image. The ECR repository was private, the image was identified by its digest, and Docker was logged out after the push.

### Theoretical: Kubernetes

Kubernetes was discussed as a possible way to manage replicas, rolling updates and health checks, and Amazon EKS was mentioned as a managed option. It was **not deployed**. Simpler container services may suit a small website better, because orchestration adds cost and operational complexity.

---

## Repository components

This diagram shows how the files in this repository relate to each other. It does not show a deployed system.

```mermaid
flowchart LR
  site["website/<br/>index.html, style.css, script.js, assets/"]
  df["docker/Dockerfile<br/>FROM nginx:alpine"]
  dock[".dockerignore<br/>sends only website/ to the build"]
  cfn["infrastructure/cloudformation.yaml<br/>Task 5 template"]
  site -- "COPY website/" --> df
  dock -. "limits build context" .-> df
```

The Dockerfile copies the `website/` folder into the image at `/usr/share/nginx/html/`. The CloudFormation template is separate: it is not linked to the Dockerfile.

## Open points

- The CloudFormation template and this document were written from the assessment report and the repository files. Only the static checks described in the README were run; no stack was deployed.
- The Dockerfile has not been built in this repository. The Task 8 build and push are recorded in the assessment evidence only.
