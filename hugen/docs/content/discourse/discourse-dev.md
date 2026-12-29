+++
title = "Development Environment"
+++

How to Setup a simple Discourse development instance for visual testing theme components and highlighting

<!--more-->

We use a WSL2 Ubuntu instance connected to our Windows Docker Desktop.

Installation was straight forward and lead to a running Instance with admin access to install our
theme component.

### Install WSL2 and Ubuntu

* Open PowerShell as Administrator:
   ```
   wsl --install -d Ubuntu-24.04
   ```

* Restart Windows if requested.

* Start Ubuntu from a new terminal instance.
   ```
   wsl --install -d Ubuntu-24.04
   ```
   it will prompt for username and password

* Check that WSL2 is active: wsl --list --verbose

   You should see an _Ubuntu-24.04_ entry (VERSION = 2).

### Install Docker Desktop

* Download and install: _Docker Desktop for Windows_

* Configure Docker to use the WSL2 Engine:

   1. Start Docker Desktop

   1. Enable the WSL 2 based engine.

      The menu will be at different places depending on your Docker Desktop version
      - Classic UI: Settings → Resources → WSL Integration.
      - Modern UI: Settings → Choose Virtual Machine Manager (VMM)

   1. Apply the changes.

   1. Check Docker from your Ubuntu terminal:
      ```
      docker --version docker
      docker run hello-world
      ```

      You should get the Docker test confirmation.

### Install Discourse development environment

For local testing, Discourse provides an official Docker development environment. It includes the
application, database and required dependencies.

1. Open Ubuntu and log in

   ```
   wsl -d Ubuntu-24.04
   ```

1. Clone the discourse repository and build

   > Important: Keep the repository inside the Ubuntu filesystem (~/discourse), not under /mnt/c/.
   > Discourse explicitly warns that the latter causes problems with its development Docker setup.
   > GitHub

   ```
   cd ~
   git clone https://github.com/discourse/discourse.git --single-branch -depth 1
   cd discourse
   d/boot_dev --init
   ```

   This will take some time and

   - Download and build the development container.
   - Install dependencies.
   - Initialize the PostgreSQL database.
   - Run database migrations.
   - Ask you to create an administrator account.
      > When asked if your initial user should become _admin_, just say no, so you have one admin
      > and one normal user.

1. Add your `Ubuntu` user to the _docker_ group

   ```
   sudo usermod -aG docker $USER
   ```

* close your Ubuntu instance.

1. Start Discourse

   > You need to start *two* Ubuntu terminal windows using
   >
   > `wsl -d Ubuntu-24.04`

   Terminal 1:

   ```
   cd ~/discourse
   d/rails s
   ```

   Terminal 2:

   ```
   cd ~/discourse
   d/dev --only ember
   ```

1. Point your Windows Host Web browser to [http://localhost:3000]

> At time of writing this installed _Discourse 2026.11.0-latest.2_ which exactly matches the version
> on [Hugo Discourse Forum](https://discourse.gohugo.io/)

### Useful commands for the container

all executed in the _WSL Ubuntu_ terminal in folder `~/discourse`

| Task                        | Command                                   |
| --------------------------- | ----------------------------------------- |
| Start development container | `d/boot_dev`                              |
| Stop development container  | `d/shutdown_dev`                          |
| Open container shell        | `d/shell`                                 |
| Run database migrations     | `d/rake db:migrate RAILS_ENV=development` |
| Run Discourse tests         | `d/rake autospec`                         |

## References:

Guided by ChatGPT using `> Install Discourse 2026 on Windows 11 for Testing` as prompt

- [Developing using Docker](https://github.com/discourse/discourse/blob/main/docs/developer-guides/docs/02-development-environments/03-docker-setup.md)
- [Discourse Dev Container](https://meta.discourse.org/t/developing-discourse-using-a-dev-container/336366?silent=true)
- [Install a DEV Environment on Windows 11](https://meta.discourse.org/t/guide-to-setting-up-discourse-development-environment-windows-11/282227)
