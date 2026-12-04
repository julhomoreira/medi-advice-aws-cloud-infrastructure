# Medi-Advice: Engineering the Future of Digital Healthcare

An academic cloud infrastructure portfolio based on the CCT College Dublin **Cloud Services (CA2)** assessment. It covers Linux web hosting, cross-platform file sharing, private networking, infrastructure as code, managed databases and containers on Amazon Web Services (AWS), together with the static Medi-Advice website.

![AWS](https://img.shields.io/badge/AWS-EC2%20%7C%20S3%20%7C%20VPC%20%7C%20RDS%20%7C%20ECR-232F3E?logo=amazonaws&logoColor=white)
![CloudFormation](https://img.shields.io/badge/IaC-CloudFormation-FF9900)
![Docker](https://img.shields.io/badge/Container-Docker-2496ED?logo=docker&logoColor=white)
![Nginx](https://img.shields.io/badge/Web%20server-Nginx-009639?logo=nginx&logoColor=white)
![Ubuntu](https://img.shields.io/badge/OS-Ubuntu%20Linux-E95420?logo=ubuntu&logoColor=white)
![MySQL](https://img.shields.io/badge/Database-MySQL-4479A1?logo=mysql&logoColor=white)
![HTML5](https://img.shields.io/badge/Frontend-HTML5%20%7C%20CSS3%20%7C%20JavaScript-1572B6)

> **Academic proof of concept.** This repository showcases coursework. It is not a production application, the website is not publicly deployed, and all healthcare content and records are fictional.

## Contents

1. [Project overview](#1-project-overview)
2. [Academic context](#2-academic-context)
3. [Technologies and tools](#3-technologies-and-tools)
4. [Technical tasks](#4-technical-tasks)
5. [Key technical achievements](#5-key-technical-achievements)
6. [Architecture](#6-architecture)
7. [Security practices](#7-security-practices)
8. [Repository structure](#8-repository-structure)
9. [Technical documentation](#9-technical-documentation)
10. [Skills demonstrated](#10-skills-demonstrated)
11. [Project limitations](#11-project-limitations)
12. [Running the website](#12-running-the-website)
13. [Author](#13-author)

---

## 1. Project overview

Medi-Advice is a **fictional** healthcare technology company that provides online medical services to customers in Ireland and North America, including remote consultations, appointments, prescriptions and payments. In the scenario, its existing infrastructure relies mainly on Windows servers and Microsoft SQL Server. Performance problems, over-provisioning and manual administration create the need for more flexible cloud infrastructure.

**Project objectives**

- Demonstrate a functional proof of concept on AWS, rather than a production healthcare system.
- Evaluate Linux web hosting, secure file transfer, file sharing, content delivery, private networking, infrastructure as code, managed databases and containers.
- Consider security, cost, scalability and operational limitations throughout.

**Cloud infrastructure requirements addressed**

| Requirement | Addressed by |
|---|---|
| Host the website on a Linux server | Task 1 |
| Share documents securely with Windows clients | Task 2 |
| Deliver content to distant customers quickly | Task 3 (research) |
| Connect separate departments privately | Task 4 |
| Define and change infrastructure reproducibly | Task 5 |
| Plan for growth and assess sustainability | Task 6 (research) |
| Store and query structured data | Task 7 |
| Package and store the website as a container | Task 8 |

## 2. Academic context

| Item | Detail |
|---|---|
| Institution | CCT College Dublin |
| Programme | BSc (Honours) in Computing & IT |
| Module | Cloud Services |
| Assessment | CA2: *Designing and Implementing a Proof-of-Concept Cloud Solution* |
| Author | Julho César |
| Project type | Academic Cloud Infrastructure Portfolio |

## 3. Technologies and tools

The status column distinguishes practical implementation, research and theoretical study. *Implemented* means the activity was carried out in the AWS Academy lab environment and recorded as evidence in the assessment.

| Technology | Use in this project | Status |
|---|---|---|
| Amazon Web Services (AWS) | Cloud platform for all practical labs | Implemented |
| Amazon EC2 | Ubuntu and Windows Server instances | Implemented |
| Amazon EBS | 10 GiB gp3 volume attached through CloudFormation | Implemented |
| Amazon S3 | Bucket with all Block Public Access settings enabled; proposed CloudFront origin | Implemented (bucket); Research (origin design) |
| Amazon VPC | Two VPCs connected through VPC peering | Implemented |
| AWS CloudFormation | YAML template, Change Sets | Implemented |
| Amazon RDS (MySQL) | Primary database and read replica | Implemented |
| Amazon ECR | Private repository for the container image (challenge task) | Implemented |
| Amazon CloudFront | Content delivery design for brochures | Research only, not deployed |
| Docker | Build and run the website image | Implemented |
| Nginx (Alpine) | Web server inside the container image | Implemented |
| Apache HTTP Server | Web server on the Ubuntu EC2 instance and in the Engineering VPC | Implemented |
| Microsoft IIS | Website hosted on Windows Server in the Manufacturing VPC | Implemented |
| Ubuntu Linux | Server operating system for Medi-Zilla and the Engineering VPC | Implemented |
| Windows Server | Client and IIS host in the Samba and VPC labs | Implemented |
| Samba / SMB | Authenticated, read-only file share | Implemented |
| SFTP and FileZilla | Secure website and document transfer with SSH keys | Implemented |
| MySQL and MySQL Workbench | Schema, data, SQL queries and validation | Implemented |
| PHP | Pages that read live data from Amazon RDS (challenge task) | Implemented |
| HTML5, CSS3 and JavaScript | Static website | Implemented |
| Kubernetes (Amazon EKS mentioned) | Container orchestration | Theoretical only, not deployed |

## 4. Technical tasks

The task titles below are taken from the assessment report. Each task's objective, activities and status are summarised from the report and the evidence document.

| Task | Objective | Technologies | Technical activities | Skills demonstrated | Status |
|---|---|---|---|---|---|
| **Task 1: EC2 website deployment** | Host the Medi-Advice website on a Linux server and transfer files securely | EC2 (Ubuntu), Apache2, FileZilla, SFTP, SSH keys | Launched an Ubuntu instance, installed and tested Apache2, transferred the website with SFTP and key authentication, and tested the responsive layout | Linux administration, secure file transfer, web hosting | **Implemented** (AWS Academy) |
| **Task 2: Samba interoperability** | Share a brochure with Windows clients over SMB | Samba, SMB, Windows Server, PowerShell | Configured an authenticated, read-only share; verified TCP 445 connectivity; confirmed that file creation was denied; replaced the brochure and verified it with SHA-256 checksums | File sharing, access control, troubleshooting | **Implemented** (Windows client). A macOS client test was not performed. |
| **Task 3: CloudFront CDN** | Reduce latency for international brochure downloads | Amazon CloudFront, Amazon S3, edge caching | Explained caching concepts, proposed a private S3 origin with CloudFront access control, and defined evaluation measures | Content delivery design, critical analysis | **Research only.** CloudFront was not deployed, because the AWS Academy environment does not provide the service. |
| **Task 4: VPC peering** | Allow private communication between two departmental VPCs | Amazon VPC, VPC peering, route tables, security groups, IIS, Apache | Created a peering connection; updated route tables in both directions; hosted IIS and Apache; tested HTTP over private IP addresses in both directions | Cloud networking, routing, least-exposure rules | **Implemented** (AWS Academy) |
| **Task 5: CloudFormation** | Define infrastructure as code and apply changes with a review step | AWS CloudFormation (YAML), Change Sets, EC2, EBS, S3 | Created a stack; reviewed and executed Change Sets that added an HTTP rule, a 10 GiB gp3 volume and an S3 bucket; corrected the bucket name, which required replacing that resource | Infrastructure as code, change management, impact review | **Implemented** (AWS Academy). The repository template is a sanitised, parameterised version and has not been redeployed. |
| **Task 6: Internet Scale** | Analyse scalability, AI infrastructure and sustainability | Hyperscale data centres, accelerated computing, IEA and NVIDIA sources | Critically reviewed scalability, energy demand and the implications for Medi-Advice | Research, critical thinking, sustainability awareness | **Research only** (no practical lab required) |
| **Task 7: RDS MySQL and integration** | Provide a managed relational database with a read replica and web integration | Amazon RDS for MySQL, read replica, MySQL Workbench, SSH tunnel, PHP, TLS | Created the primary database and read replica; designed the schema with constraints and a generated total price; validated the inventory; created a least-privilege application account; built PHP pages that read live data | Database administration, SQL, least privilege, web-to-database integration | **Implemented** (AWS Academy). Web integration is the **challenge task** (section 8.3). |
| **Task 8: Docker and ECR** | Containerise the static website and store the image in a private registry | Docker, Nginx (Alpine), Amazon ECR, AWS CLI, IAM instance profile | Installed Docker and verified it; built the image from an Nginx Alpine base; ran the container on host port 8080 mapped to container port 80; created a private ECR repository; authenticated with the instance profile; pushed and validated the image | Containerisation, image lifecycle, registry management | **Implemented** (AWS Academy). ECR publication is the **challenge task** (section 9.2). Kubernetes was discussed and was **not deployed**. |

### Challenge tasks

| Challenge | Description | Status |
|---|---|---|
| Web application integration (Task 7, section 8.3) | PHP and MySQL extensions installed on the Ubuntu instance; a dedicated application account with SELECT permission only on the `services` and `medical_inventory` tables; credentials kept outside the web root; an encrypted connection to RDS; live pages that display records from the database | Implemented. Price changes made during testing appeared on the website and were then restored. |
| Amazon ECR publication (Task 8, section 9.2) | A private ECR repository, authentication with the EC2 instance profile, and a pushed and validated container image | Implemented. The image was validated in the ECR console. |

## 5. Key technical achievements

- **Linux web hosting** on EC2 with Apache2, with the website transferred over SFTP using SSH key authentication.
- **Verified cross-platform file sharing** from Windows to an Ubuntu Samba server, with read-only access and integrity checks using SHA-256.
- **Private VPC peering** between two VPCs, with HTTP confirmed in both directions using private IP addresses and no public access required for the inter-department test.
- **Reproducible infrastructure** with CloudFormation Change Sets, where each change was reviewed before execution and the existing EC2 and EBS resources were preserved.
- **Database inventory validation** on the primary database and the read replica. The aggregate queries confirmed **10 product types**, **2,200 units** and a total inventory value of **$2,400.00**. The same totals appeared on the replica, which was configured as read-only.
- **Least-privilege database access**, with the application account limited to SELECT on the two required tables.
- **Containerised website** built from an Nginx Alpine base image, run on the lab instance, and pushed to a private Amazon ECR repository.
- **Evidence-based reporting**, with the report and evidence document separating implemented, researched and theoretical work.

## 6. Architecture

The repository contains the components of the proof of concept. Each lab was an independent exercise, so the diagram below shows how the repository's files relate to each other. It is **not** a combined production architecture.

```mermaid
flowchart LR
  site["website/<br/>static Medi-Advice site"]
  df["docker/Dockerfile<br/>nginx:alpine"]
  img["Container image<br/>(Task 8 lab)"]
  ecr[("Amazon ECR<br/>private repository<br/>(Task 8 challenge)")]
  cfn["infrastructure/cloudformation.yaml<br/>EC2, EBS, S3 template (Task 5)"]
  site -- "COPY website/" --> df
  df -- "docker build" --> img
  img -- "docker push" --> ecr
  cfn -. "defines resources for" .-> lab5["Task 5 lab stack"]
```

Each lab is documented separately in [docs/architecture.md](docs/architecture.md), which includes the diagrams for Tasks 1, 2, 4, 5, 7 and 8. Tasks 3 and 6 are research and are marked as such there.

### Status overview

```mermaid
flowchart LR
  t1["Task 1<br/>EC2 website"]:::impl --> t2["Task 2<br/>Samba"]:::impl
  t2 --> t3["Task 3<br/>CloudFront"]:::research
  t3 --> t4["Task 4<br/>VPC peering"]:::impl
  t4 --> t5["Task 5<br/>CloudFormation"]:::impl
  t5 --> t6["Task 6<br/>Internet Scale"]:::research
  t6 --> t7["Task 7<br/>RDS MySQL"]:::impl
  t7 --> t8["Task 8<br/>Docker and ECR"]:::impl
  classDef impl fill:#d1fae5,stroke:#059669,color:#064e3b
  classDef research fill:#fef3c7,stroke:#b45309,color:#78350f
```

Green boxes are implemented in the AWS Academy lab environment. Amber boxes are research only. The arrows show the order of the assessment, not a dependency between the labs.

## 7. Security practices

### Practices demonstrated in the assessment

- **SSH key authentication** for SFTP transfers.
- **Authenticated, read-only Samba share**, with write attempts denied during testing.
- **Private networking** between VPCs, with routes in both directions and security groups limiting traffic.
- **No public database access.** The database was administered through an encrypted SSH tunnel.
- **Least-privilege database account** with SELECT only on the tables the website needs.
- **Credentials kept outside the web root**, with encrypted connections to RDS using the AWS certificate bundle.
- **S3 Block Public Access** enabled on all four settings.
- **Change review** with CloudFormation Change Sets before any resource was replaced.
- **Private container registry** in ECR, with the image identified by its digest and Docker logged out after the push.

### Portfolio adaptations

The public repository is a sanitised version of the academic work. The changes below apply only to the files in this repository; the original lab configurations were not redeployed.

| Area | Original academic configuration | Portfolio adaptation |
|---|---|---|
| SSH access | Restricted to a single administrator IP address | Replaced by the required `AllowedSshCidr` parameter, which has no default value |
| S3 bucket name | Contained the student's name and student number | Replaced by the required `BucketName` parameter, with S3 naming constraints |
| AMI | Hardcoded AMI ID | Replaced by the required `AmiId` parameter (`AWS::EC2::Image::Id`) |
| Template metadata | Named after the student | Neutral description marking the template as a sanitised, parameterised adaptation |
| Container port | Port 8080 restricted to the student's address in the lab | Not part of the repository's template; the README describes the local port mapping only |
| Personal data | Student number, public IP addresses, instance IDs and account-specific values | Removed from the repository documentation and templates |
| Credentials and keys | Private key files used for SSH in the lab | Not included. `.gitignore` blocks key files, credentials and student documents |

The `.gitignore` file excludes all PDFs and student documents except the one academic report in `docs/`.

### Security considerations for production

The lab used HTTP, not HTTPS. The lab role provided AWS API access, while a production deployment would need a narrowly scoped IAM role. Access controls, HTTPS, auditing and backup testing would all be required before handling real patient information.

## 8. Repository structure

```
medi-advice-aws-cloud-infrastructure/
├── .dockerignore                 Sends only website/ to the Docker build
├── .gitignore                    Blocks credentials, keys, student documents and screenshots
├── README.md                     This document
├── docs/
│   ├── Medi_Advice_Cloud_Infrastructure_Portfolio_Report.pdf   Academic report
│   └── architecture.md           Architecture diagrams for each lab
├── website/
│   ├── index.html                Single-page website
│   ├── style.css                 Styling
│   ├── script.js                 Vanilla JavaScript behaviour
│   └── assets/
│       ├── icons/                logo.svg and four service icons
│       └── images/               hero-healthcare.svg
├── infrastructure/
│   └── cloudformation.yaml       Sanitised, parameterised CloudFormation template (Task 5)
└── docker/
    └── Dockerfile                Nginx Alpine image for the website (Task 8)
```

## 9. Technical documentation

| Document | Description |
|---|---|
| [docs/Medi_Advice_Cloud_Infrastructure_Portfolio_Report.pdf](docs/Medi_Advice_Cloud_Infrastructure_Portfolio_Report.pdf) | Academic report with the full discussion, figures and references |
| [docs/architecture.md](docs/architecture.md) | Architecture diagrams for each practical lab, with status and research notes |
| [infrastructure/cloudformation.yaml](infrastructure/cloudformation.yaml) | Sanitised, parameterised CloudFormation template for the Task 5 resources |
| [docker/Dockerfile](docker/Dockerfile) | Nginx Alpine image definition for the website |
| [website/index.html](website/index.html) | Entry point of the static website |

## 10. Skills demonstrated

- **Cloud computing:** EC2, EBS, S3, VPC, RDS and ECR, with the trade-offs between managed and self-managed services.
- **Cloud security:** SSH key authentication, least-privilege access, restricted network paths, Block Public Access, and sanitising public code.
- **DevOps and infrastructure as code:** CloudFormation templates, Change Sets, parameterisation, Docker images and registry publication.
- **Networking:** VPC peering, route tables in both directions, security group rules, and HTTP and SMB connectivity tests (TCP 445).
- **Linux administration:** Ubuntu server management, Apache2, Samba, file permissions and checksums.
- **Database management:** MySQL schema design with constraints, generated columns, SQL aggregate queries, read replicas and TLS connections.
- **Web development:** Responsive HTML5, CSS3 and vanilla JavaScript, with accessibility considerations and PHP-to-database integration.
- **Research and critical analysis:** Content delivery, Internet-scale infrastructure, energy use and the limits of AI and cloud growth.

## 11. Project limitations

- This is an **academic proof of concept**. It is not production-ready, and it has not been reviewed for clinical, regulatory or data-protection compliance.
- The **website is not publicly deployed** in this repository. The screenshots and results come from the AWS Academy lab used for the assessment.
- The **portfolio CloudFormation template was sanitised and parameterised.** It has not been redeployed. Static validation was completed using **cfn-lint**; no stack was created.
- The **updated Dockerfile** reflects the documented Nginx Alpine implementation. It was **not rebuilt** during portfolio preparation.
- **Research-based tasks must not be presented as deployed infrastructure.** CloudFront (Task 3) and Internet Scale (Task 6) are research. Kubernetes was discussed theoretically and was not deployed.
- The **macOS Samba test** was not performed because no Mac was available.
- The **PHP pages, database schema and Samba configuration** from the lab are described in the report but are **not included** in this repository, which contains only the static website and infrastructure files.
- The lab used **HTTP** rather than HTTPS, and it did not include production monitoring, backup testing or a disaster-recovery plan.
- The contact form is a **demonstration only**. Submissions are validated in the browser but are not sent or stored.

## 12. Running the website

**Open locally:** no server or installation is needed. Open `website/index.html` in a modern browser.

**Build the container image (not executed during portfolio preparation):**

```bash
# From the project root
docker build -f docker/Dockerfile -t medi-advice:1.0 .

# Run, then open http://localhost:8080
docker run --rm -p 8080:80 medi-advice:1.0
```

No AWS credentials are required to build or run the image locally.

## 13. Author

**Julho César**
BSc (Honours) in Computing & IT
CCT College Dublin

---

*Medi-Advice is a fictional organisation. The content is for demonstration only, is not medical advice, and must not be used to make healthcare decisions. In an emergency, contact your local emergency services.*
