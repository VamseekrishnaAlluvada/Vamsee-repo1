// CI/CD for the IntelliQE-generated Playwright suite (Jenkins).
// Mirrors .github/workflows/playwright.yml. Before the first run, add these
// credentials under Manage Jenkins -> Credentials as "Secret text", using the
// id shown in quotes: 'BASE_URL', 'APP_USERNAME', 'APP_PASSWORD'. The DB_*
// credentials are optional — only needed if your tests query the database.
pipeline {
  // Pin the Playwright image to match @playwright/test in package.json.
  agent {
    docker {
      image 'mcr.microsoft.com/playwright:v1.49.1-jammy'
      args '-u root:root'
    }
  }

  options {
    timeout(time: 60, unit: 'MINUTES')
    disableConcurrentBuilds()
  }

  triggers {
    // Poll SCM as a portable default. Replace with a webhook / multibranch
    // trigger for faster feedback if your Jenkins is wired to the git host.
    pollSCM('H/15 * * * *')
  }

  environment {
    BASE_URL     = credentials('BASE_URL')
    APP_USERNAME = credentials('APP_USERNAME')
    APP_PASSWORD = credentials('APP_PASSWORD')
    HEADLESS     = 'true'
    CI           = 'true'
  }

  stages {
    stage('Install dependencies') {
      // No lockfile is shipped, so fall back to npm install.
      steps { sh 'npm ci || npm install' }
    }

    stage('Install Playwright browser (chromium)') {
      steps { sh 'npx playwright install --with-deps chromium' }
    }

    stage('Run Playwright tests') {
      steps { sh 'npx playwright test' }
    }
  }

  post {
    always {
      // JUnit plugin (bundled with Jenkins) renders the test trend.
      junit testResults: 'report/junit.xml', allowEmptyResults: true
      // Archive the HTML report, traces/videos and logs for every build.
      // (Core steps — no extra plugins required.)
      archiveArtifacts artifacts: 'report/**, traces/**, logs/**', allowEmptyArchive: true, fingerprint: true
    }
  }
}
