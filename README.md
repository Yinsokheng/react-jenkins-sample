# React Jenkins sample

A three-task release checklist built with React. Check off tasks to update the progress bar. Reset starts a fresh checklist.

## Run locally

Install Node.js 22 and run these commands inside the project folder.

```sh
npm ci
npm run dev
```

Open http://localhost:5173. To build the production files in dist, run `npm run build`.

## Run with Docker

```sh
docker build -t jenkins-react -f prod.Dockerfile .
docker run --rm -p 127.0.0.1:8081:80 jenkins-react
```

Open http://localhost:8081 on the Docker host.

## Build in Jenkins

1. Create a Git repository for this app. Commit the contents of this folder at the repository root, including the Jenkinsfile, prod.Dockerfile and package-lock.json.
2. In Jenkins, create a Pipeline job. Under Pipeline, choose **Pipeline script from SCM**, select **Git**, enter the app repository URL and select its branch (for example, */main). Set Script Path to **Jenkinsfile**.
3. Save and click **Build Now**. Jenkins checks out this app, calls the existing shared library to scan src, then builds the jenkins-react image on the agent.

The pipeline assumes your existing shared-lib@master, sonarScan step, sonar-scanner tool, and SonarQube project reactjs-devops13-template. The agent needs Docker access. The Docker build installs Node dependencies inside the build container.
