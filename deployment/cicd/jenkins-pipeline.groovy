// Jenkins Pipeline for TIP QA System
// Comprehensive CI/CD pipeline with advanced deployment strategies

pipeline {
    agent any
    
    options {
        buildDiscarder(logRotator(numToKeepStr: '10'))
        timeout(time: 60, unit: 'MINUTES')
        timestamps()
        retry(3)
    }
    
    environment {
        // Docker registry configuration
        DOCKER_REGISTRY = 'your-registry.com'
        DOCKER_REPO = 'tipqa'
        
        // Kubernetes configuration
        KUBECONFIG_DEV = credentials('kubeconfig-dev')
        KUBECONFIG_STAGING = credentials('kubeconfig-staging')
        KUBECONFIG_PROD = credentials('kubeconfig-prod')
        
        // Database credentials
        DB_CREDENTIALS = credentials('tipqa-database-credentials')
        
        // Notification settings
        SLACK_CHANNEL = '#tipqa-deployments'
        SLACK_TOKEN = credentials('slack-token')
        
        // Version information
        BUILD_VERSION = "${env.BUILD_NUMBER}-${env.GIT_COMMIT.take(7)}"
        
        // Java and Node versions
        JAVA_VERSION = '17'
        NODE_VERSION = '20'
    }
    
    stages {
        stage('Checkout') {
            steps {
                script {
                    // Clean workspace and checkout code
                    cleanWs()
                    checkout scm
                    
                    // Set build description
                    currentBuild.description = "Branch: ${env.BRANCH_NAME}, Version: ${BUILD_VERSION}"
                }
            }
        }
        
        stage('Code Quality & Security') {
            parallel {
                stage('SonarQube Analysis') {
                    when {
                        anyOf {
                            branch 'main'
                            branch 'develop'
                            changeRequest()
                        }
                    }
                    steps {
                        script {
                            def scannerHome = tool 'SonarQubeScanner'
                            withSonarQubeEnv('SonarQube') {
                                sh """
                                    ${scannerHome}/bin/sonar-scanner \
                                        -Dsonar.projectKey=tipqa \
                                        -Dsonar.projectName='TIP QA System' \
                                        -Dsonar.projectVersion=${BUILD_VERSION} \
                                        -Dsonar.sources=code/server/src,code/client/src \
                                        -Dsonar.java.binaries=code/server/target/classes \
                                        -Dsonar.typescript.lcov.reportPaths=code/client/coverage/lcov.info
                                """
                            }
                        }
                    }
                }
                
                stage('Security Scan') {
                    steps {
                        script {
                            // Trivy filesystem scan
                            sh 'trivy fs --format json --output trivy-report.json .'
                            
                            // OWASP Dependency Check
                            dependencyCheck additionalArguments: '--format JSON --format HTML', odcInstallation: 'OWASP-DC'
                            dependencyCheckPublisher pattern: '**/dependency-check-report.*'
                        }
                    }
                }
                
                stage('License Compliance') {
                    steps {
                        script {
                            // Check Maven dependencies
                            dir('code/server') {
                                sh 'mvn license:check'
                            }
                            
                            // Check NPM dependencies
                            dir('code/client') {
                                sh 'npm audit --audit-level moderate'
                                sh 'npx license-checker --production --onlyAllow "MIT;Apache-2.0;BSD-2-Clause;BSD-3-Clause;ISC"'
                            }
                        }
                    }
                }
            }
        }
        
        stage('Build & Test') {
            parallel {
                stage('Backend Build') {
                    steps {
                        script {
                            dir('code/server') {
                                // Set up Java environment
                                def javaHome = tool name: "JDK-${JAVA_VERSION}", type: 'jdk'
                                env.JAVA_HOME = javaHome
                                env.PATH = "${javaHome}/bin:${env.PATH}"
                                
                                // Maven build and test
                                sh '''
                                    mvn clean compile test \
                                        -B -V \
                                        -Dspring.profiles.active=test \
                                        -Dmaven.test.failure.ignore=false \
                                        -DfailIfNoTests=false
                                '''
                                
                                // Publish test results
                                publishTestResults testResultsPattern: '**/target/surefire-reports/*.xml'
                                
                                // Package application
                                sh '''
                                    mvn package \
                                        -DskipTests \
                                        -B -V \
                                        -Dspring.profiles.active=production
                                '''
                                
                                // Archive artifacts
                                archiveArtifacts artifacts: '**/target/*.war,**/target/*.jar', fingerprint: true
                            }
                        }
                    }
                    post {
                        always {
                            // Publish JUnit test results
                            junit testResultsPattern: 'code/server/**/target/surefire-reports/*.xml', allowEmptyResults: true
                            
                            // Publish JaCoCo coverage
                            publishCoverage adapters: [jacocoAdapter('code/server/**/target/site/jacoco/jacoco.xml')], sourceFileResolver: sourceFiles('STORE_LAST_BUILD')
                        }
                    }
                }
                
                stage('Frontend Build') {
                    steps {
                        script {
                            dir('code/client') {
                                // Set up Node.js environment
                                def nodeHome = tool name: "NodeJS-${NODE_VERSION}", type: 'nodejs'
                                env.PATH = "${nodeHome}/bin:${env.PATH}"
                                
                                // Install dependencies
                                sh 'npm ci --production=false'
                                
                                // Run linting
                                sh 'npm run lint'
                                
                                // Run unit tests
                                sh 'npm run test -- --watch=false --browsers=ChromeHeadless --code-coverage'
                                
                                // Build application
                                sh 'npm run build'
                                
                                // Archive build artifacts
                                archiveArtifacts artifacts: 'dist/**/*', fingerprint: true
                            }
                        }
                    }
                    post {
                        always {
                            // Publish test results
                            publishTestResults testResultsPattern: 'code/client/test-results.xml'
                            
                            // Publish coverage
                            publishCoverage adapters: [coberturaAdapter('code/client/coverage/cobertura-coverage.xml')], sourceFileResolver: sourceFiles('STORE_LAST_BUILD')
                        }
                    }
                }
                
                stage('Database Migration Test') {
                    steps {
                        script {
                            // Start PostgreSQL container for testing
                            sh '''
                                docker run -d --name postgres-test \
                                    -e POSTGRES_DB=tipqa_test \
                                    -e POSTGRES_USER=test_user \
                                    -e POSTGRES_PASSWORD=test_password \
                                    -p 5433:5432 \
                                    postgres:15-alpine
                                
                                # Wait for PostgreSQL to be ready
                                sleep 30
                            '''
                            
                            // Test migrations
                            sh '''
                                export PGPASSWORD=test_password
                                
                                for migration in deployment/database/migrations/*.sql; do
                                    echo "Testing migration: $migration"
                                    psql -h localhost -p 5433 -U test_user -d tipqa_test -f "$migration"
                                done
                                
                                # Verify schema
                                psql -h localhost -p 5433 -U test_user -d tipqa_test -c "\\dt tipqa.*"
                            '''
                        }
                    }
                    post {
                        always {
                            // Cleanup test database
                            sh 'docker rm -f postgres-test || true'
                        }
                    }
                }
            }
        }
        
        stage('Quality Gate') {
            when {
                anyOf {
                    branch 'main'
                    branch 'develop'
                    changeRequest()
                }
            }
            steps {
                script {
                    timeout(time: 5, unit: 'MINUTES') {
                        def qg = waitForQualityGate()
                        if (qg.status != 'OK') {
                            error "Pipeline aborted due to quality gate failure: ${qg.status}"
                        }
                    }
                }
            }
        }
        
        stage('Build Docker Images') {
            when {
                anyOf {
                    branch 'main'
                    branch 'develop'
                }
            }
            steps {
                script {
                    def imageTag = "${BUILD_VERSION}"
                    def branchTag = env.BRANCH_NAME == 'main' ? 'latest' : env.BRANCH_NAME
                    
                    // Build backend image
                    def backendImage = docker.build(
                        "${DOCKER_REGISTRY}/${DOCKER_REPO}/backend:${imageTag}",
                        "-f deployment/docker/backend.Dockerfile ."
                    )
                    
                    // Build WebSocket image
                    def websocketImage = docker.build(
                        "${DOCKER_REGISTRY}/${DOCKER_REPO}/websocket:${imageTag}",
                        "-f deployment/docker/websocket-server.Dockerfile ."
                    )
                    
                    // Build frontend image
                    def frontendImage = docker.build(
                        "${DOCKER_REGISTRY}/${DOCKER_REPO}/frontend:${imageTag}",
                        "-f deployment/docker/frontend.Dockerfile ."
                    )
                    
                    // Push images
                    docker.withRegistry("https://${DOCKER_REGISTRY}", 'docker-registry-credentials') {
                        backendImage.push()
                        backendImage.push(branchTag)
                        
                        websocketImage.push()
                        websocketImage.push(branchTag)
                        
                        frontendImage.push()
                        frontendImage.push(branchTag)
                    }
                    
                    // Store image tags for later stages
                    env.BACKEND_IMAGE = "${DOCKER_REGISTRY}/${DOCKER_REPO}/backend:${imageTag}"
                    env.WEBSOCKET_IMAGE = "${DOCKER_REGISTRY}/${DOCKER_REPO}/websocket:${imageTag}"
                    env.FRONTEND_IMAGE = "${DOCKER_REGISTRY}/${DOCKER_REPO}/frontend:${imageTag}"
                }
            }
        }
        
        stage('Integration Tests') {
            when {
                anyOf {
                    branch 'main'
                    branch 'develop'
                }
            }
            steps {
                script {
                    // Run integration tests using Docker Compose
                    sh '''
                        # Update docker-compose with new image tags
                        sed -i "s|tipqa/backend:latest|${BACKEND_IMAGE}|g" deployment/docker/docker-compose.yml
                        sed -i "s|tipqa/websocket-server:latest|${WEBSOCKET_IMAGE}|g" deployment/docker/docker-compose.yml
                        sed -i "s|tipqa/frontend:latest|${FRONTEND_IMAGE}|g" deployment/docker/docker-compose.yml
                        
                        cd deployment/docker
                        
                        # Start services
                        docker-compose up -d --wait
                        
                        # Wait for services to be ready
                        timeout 300 bash -c 'until curl -f http://localhost:8080/actuator/health; do sleep 5; done'
                        timeout 300 bash -c 'until curl -f http://localhost:8081/ws/health; do sleep 5; done'
                        timeout 300 bash -c 'until curl -f http://localhost:80/health; do sleep 5; done'
                        
                        # Run integration tests
                        echo "Testing API endpoints..."
                        curl -f http://localhost:8080/actuator/health
                        curl -f http://localhost:8080/actuator/info
                        
                        echo "Testing WebSocket service..."
                        curl -f http://localhost:8081/ws/health
                        
                        echo "Testing frontend..."
                        curl -f http://localhost:80/health
                        
                        echo "Testing database connectivity..."
                        docker-compose exec -T postgres psql -U tipqa_user -d tipqa -c "SELECT 1;"
                        
                        echo "Testing Redis connectivity..."
                        docker-compose exec -T redis-node-1 redis-cli ping
                    '''
                }
            }
            post {
                always {
                    // Cleanup
                    sh 'cd deployment/docker && docker-compose down -v || true'
                }
            }
        }
        
        stage('Deploy to Development') {
            when {
                branch 'develop'
            }
            environment {
                KUBECONFIG = "${KUBECONFIG_DEV}"
            }
            steps {
                script {
                    // Deploy to development environment
                    sh '''
                        # Update Kubernetes manifests with new image tags
                        find deployment/kubernetes -name "*.yaml" -exec sed -i "s|tipqa/backend:latest|${BACKEND_IMAGE}|g" {} \\;
                        find deployment/kubernetes -name "*.yaml" -exec sed -i "s|tipqa/websocket-server:latest|${WEBSOCKET_IMAGE}|g" {} \\;
                        find deployment/kubernetes -name "*.yaml" -exec sed -i "s|tipqa/frontend:latest|${FRONTEND_IMAGE}|g" {} \\;
                        
                        # Apply development configuration
                        kubectl apply -f deployment/config/environments/development.yaml
                        kubectl apply -f deployment/kubernetes/ -n tipqa-dev
                        
                        # Wait for deployments to complete
                        kubectl rollout status deployment/tipqa-backend -n tipqa-dev --timeout=600s
                        kubectl rollout status deployment/tipqa-websocket -n tipqa-dev --timeout=600s
                        kubectl rollout status deployment/tipqa-frontend -n tipqa-dev --timeout=600s
                    '''
                    
                    // Run smoke tests
                    sh '''
                        echo "Running development smoke tests..."
                        sleep 30
                        
                        # Get service endpoints
                        BACKEND_IP=$(kubectl get service tipqa-backend-service -n tipqa-dev -o jsonpath='{.status.loadBalancer.ingress[0].ip}')
                        
                        if [ ! -z "$BACKEND_IP" ]; then
                            curl -f "http://${BACKEND_IP}:8080/actuator/health"
                        else
                            echo "Backend service not yet available"
                        fi
                    '''
                }
            }
        }
        
        stage('Deploy to Staging') {
            when {
                branch 'main'
            }
            environment {
                KUBECONFIG = "${KUBECONFIG_STAGING}"
            }
            steps {
                script {
                    // Deploy to staging using blue-green strategy
                    sh '''
                        chmod +x deployment/strategies/blue-green-switch.sh
                        
                        # Extract image tag
                        IMAGE_TAG=$(echo "${BACKEND_IMAGE}" | cut -d':' -f2)
                        
                        # Deploy using blue-green strategy
                        ./deployment/strategies/blue-green-switch.sh deploy "${IMAGE_TAG}"
                    '''
                    
                    // Run staging tests
                    sh '''
                        echo "Running staging tests..."
                        
                        # Add comprehensive staging test suite here
                        # This could include API tests, UI tests, performance tests, etc.
                        
                        sleep 60
                        
                        # Basic smoke tests
                        kubectl get pods -n tipqa-staging
                        
                        # Health checks
                        BACKEND_URL=$(kubectl get ingress tipqa-ingress -n tipqa-staging -o jsonpath='{.spec.rules[0].host}')
                        curl -f "https://${BACKEND_URL}/api/actuator/health"
                    '''
                }
            }
        }
        
        stage('Production Deployment Approval') {
            when {
                branch 'main'
            }
            steps {
                script {
                    // Send notification for production deployment approval
                    slackSend(
                        channel: SLACK_CHANNEL,
                        color: 'warning',
                        message: """
                            🚀 TIP QA Production Deployment Ready
                            
                            Build: ${BUILD_VERSION}
                            Branch: ${env.BRANCH_NAME}
                            Commit: ${env.GIT_COMMIT.take(7)}
                            
                            Staging tests passed. Ready for production deployment.
                            
                            Please approve the deployment in Jenkins.
                        """
                    )
                    
                    // Wait for manual approval
                    timeout(time: 30, unit: 'MINUTES') {
                        input message: 'Deploy to Production?', ok: 'Deploy',
                              submitterParameter: 'DEPLOYER'
                    }
                }
            }
        }
        
        stage('Deploy to Production') {
            when {
                branch 'main'
            }
            environment {
                KUBECONFIG = "${KUBECONFIG_PROD}"
            }
            steps {
                script {
                    // Create backup before deployment
                    sh '''
                        chmod +x deployment/strategies/disaster-recovery.sh
                        ./deployment/strategies/disaster-recovery.sh backup full
                    '''
                    
                    // Deploy to production using blue-green strategy
                    sh '''
                        chmod +x deployment/strategies/blue-green-switch.sh
                        
                        # Extract image tag
                        IMAGE_TAG=$(echo "${BACKEND_IMAGE}" | cut -d':' -f2)
                        
                        # Deploy using blue-green strategy
                        ./deployment/strategies/blue-green-switch.sh deploy "${IMAGE_TAG}"
                    '''
                    
                    // Run production smoke tests
                    sh '''
                        echo "Running production smoke tests..."
                        
                        # Wait for deployment to stabilize
                        sleep 120
                        
                        # Critical production checks
                        kubectl get pods -n tipqa-prod
                        
                        # Health checks
                        BACKEND_URL=$(kubectl get ingress tipqa-ingress -n tipqa-prod -o jsonpath='{.spec.rules[0].host}')
                        curl -f "https://${BACKEND_URL}/api/actuator/health"
                        
                        # Database connectivity
                        kubectl exec -n tipqa-prod deployment/tipqa-backend -- curl -f http://localhost:8080/actuator/health/db
                        
                        # WebSocket connectivity
                        curl -f "https://${BACKEND_URL}/ws/health"
                    '''
                }
            }
        }
    }
    
    post {
        always {
            // Clean up workspace
            cleanWs()
        }
        
        success {
            script {
                if (env.BRANCH_NAME == 'main') {
                    slackSend(
                        channel: SLACK_CHANNEL,
                        color: 'good',
                        message: """
                            ✅ TIP QA Production Deployment Successful!
                            
                            Build: ${BUILD_VERSION}
                            Deployed by: ${env.DEPLOYER ?: 'System'}
                            Duration: ${currentBuild.durationString}
                            
                            🚀 Production is now running the latest version.
                        """
                    )
                }
            }
        }
        
        failure {
            script {
                slackSend(
                    channel: SLACK_CHANNEL,
                    color: 'danger',
                    message: """
                        ❌ TIP QA Deployment Failed!
                        
                        Build: ${BUILD_VERSION}
                        Branch: ${env.BRANCH_NAME}
                        Stage: ${env.STAGE_NAME}
                        
                        Please check the build logs: ${BUILD_URL}
                    """
                )
                
                // If production deployment failed, consider rollback
                if (env.STAGE_NAME == 'Deploy to Production') {
                    echo "Production deployment failed. Consider manual rollback if necessary."
                }
            }
        }
        
        unstable {
            slackSend(
                channel: SLACK_CHANNEL,
                color: 'warning',
                message: """
                    ⚠️ TIP QA Build Unstable
                    
                    Build: ${BUILD_VERSION}
                    Branch: ${env.BRANCH_NAME}
                    
                    Some tests failed but deployment may have succeeded.
                    Please review: ${BUILD_URL}
                """
            )
        }
    }
}