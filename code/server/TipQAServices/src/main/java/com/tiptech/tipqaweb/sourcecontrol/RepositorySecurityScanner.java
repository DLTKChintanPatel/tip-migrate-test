// LINT_TAG Source Control Integration Specialist - Repository Security Scanner
package com.tiptech.tipqaweb.sourcecontrol;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Component;
import org.springframework.beans.factory.annotation.Value;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.JsonNode;

import java.time.Instant;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

/**
 * Repository Security Scanner and Compliance Checker
 * 
 * Provides comprehensive security scanning:
 * - Secret detection and scanning
 * - Vulnerability assessment
 * - Dependency security analysis
 * - Code pattern security checks
 * - Compliance validation
 * - Security policy enforcement
 * - Risk scoring and classification
 * - Security reporting
 * - Remediation recommendations
 * - Integration with security tools
 */
@Component
public class RepositorySecurityScanner {
    
    private static final Logger logger = LogManager.getLogger(RepositorySecurityScanner.class);
    private static final Logger securityLogger = LogManager.getLogger("SECURITY_SCANNER");
    private static final Logger auditLogger = LogManager.getLogger("SECURITY_AUDIT");
    
    @Value("${git.security.scan.enabled:true}")
    private boolean securityScanEnabled;
    
    @Value("${git.security.secrets.detection.enabled:true}")
    private boolean secretsDetectionEnabled;
    
    @Value("${git.security.dependency.check.enabled:true}")
    private boolean dependencyCheckEnabled;
    
    @Value("${git.security.code.analysis.enabled:true}")
    private boolean codeAnalysisEnabled;
    
    @Value("${git.security.compliance.level:STANDARD}")
    private String complianceLevel;
    
    // Security patterns and rules
    private final Map<String, List<SecurityPattern>> securityPatterns = new ConcurrentHashMap<>();
    private final Map<String, ComplianceRule> complianceRules = new ConcurrentHashMap<>();
    private final Map<String, VulnerabilityDefinition> knownVulnerabilities = new ConcurrentHashMap<>();
    
    // Scan results cache
    private final Map<String, SecurityScanResult> scanResultsCache = new ConcurrentHashMap<>();
    
    private final ObjectMapper objectMapper = new ObjectMapper();
    
    public enum SecurityLevel {
        LOW("Low", 1),
        MEDIUM("Medium", 2),
        HIGH("High", 3),
        CRITICAL("Critical", 4);
        
        public final String displayName;
        public final int severity;
        
        SecurityLevel(String displayName, int severity) {
            this.displayName = displayName;
            this.severity = severity;
        }
    }
    
    public enum VulnerabilityType {
        SECRET_EXPOSURE("Exposed Secrets"),
        INSECURE_DEPENDENCY("Insecure Dependencies"),
        CODE_INJECTION("Code Injection"),
        AUTHENTICATION_BYPASS("Authentication Bypass"),
        DATA_EXPOSURE("Data Exposure"),
        CRYPTOGRAPHIC_WEAKNESS("Cryptographic Issues"),
        CONFIGURATION_ERROR("Configuration Errors"),
        ACCESS_CONTROL("Access Control Issues");
        
        public final String displayName;
        
        VulnerabilityType(String displayName) {
            this.displayName = displayName;
        }
    }
    
    public enum ComplianceStandard {
        OWASP_TOP10("OWASP Top 10"),
        PCI_DSS("PCI DSS"),
        SOX("Sarbanes-Oxley"),
        GDPR("GDPR"),
        HIPAA("HIPAA"),
        ISO27001("ISO 27001"),
        NIST("NIST Cybersecurity Framework");
        
        public final String displayName;
        
        ComplianceStandard(String displayName) {
            this.displayName = displayName;
        }
    }
    
    /**
     * Initialize the repository security scanner
     */
    public void initialize() {
        logger.info("Initializing Repository Security Scanner");
        
        try {
            // Load security patterns
            loadSecurityPatterns();
            
            // Load compliance rules
            loadComplianceRules();
            
            // Load vulnerability definitions
            loadVulnerabilityDefinitions();
            
            logger.info("Security Scanner initialized - {} patterns, {} compliance rules, {} vulnerabilities", 
                       securityPatterns.size(), complianceRules.size(), knownVulnerabilities.size());
            
        } catch (Exception e) {
            logger.error("Error initializing Repository Security Scanner", e);
            throw new RuntimeException("Failed to initialize Repository Security Scanner", e);
        }
    }
    
    /**
     * Scan repository for security issues
     */
    public SecurityScanResult scanRepository(GitRepositoryService.Repository repository, 
                                           List<GitRepositoryService.FileTree> fileTree) {
        if (!securityScanEnabled) {
            logger.debug("Security scanning is disabled");
            return createEmptyResult(repository);
        }
        
        logger.info("Starting security scan for repository: {}", repository.fullName);
        securityLogger.info("Security scan started: {}", repository.fullName);
        
        SecurityScanResult result = new SecurityScanResult();
        result.repositoryId = repository.fullName;
        result.scanTimestamp = Instant.now();
        result.scannerVersion = "1.0";
        
        try {
            // Secrets detection
            if (secretsDetectionEnabled) {
                result.secretFindings = scanForSecrets(repository, fileTree);
                result.hasSecretsExposed = !result.secretFindings.isEmpty();
            }
            
            // Dependency vulnerability check
            if (dependencyCheckEnabled) {
                result.dependencyFindings = scanDependencies(repository, fileTree);
                result.hasInsecureDependencies = result.dependencyFindings.stream()
                    .anyMatch(finding -> finding.severity.severity >= SecurityLevel.MEDIUM.severity);
            }
            
            // Code analysis
            if (codeAnalysisEnabled) {
                result.codeFindings = scanCodePatterns(repository, fileTree);
            }
            
            // Configuration analysis
            result.configFindings = scanConfiguration(repository, fileTree);
            
            // Calculate overall security score
            calculateSecurityScore(result);
            
            // Determine if vulnerabilities exist
            result.hasVulnerabilities = !result.secretFindings.isEmpty() || 
                                       !result.dependencyFindings.isEmpty() || 
                                       !result.codeFindings.isEmpty() || 
                                       !result.configFindings.isEmpty();
            
            // Cache results
            scanResultsCache.put(repository.fullName, result);
            
            securityLogger.info("Security scan completed: {} - Score: {}, Issues: {}", 
                              repository.fullName, result.securityScore, 
                              result.secretFindings.size() + result.dependencyFindings.size() + 
                              result.codeFindings.size() + result.configFindings.size());
            
            // Log high-severity findings
            logHighSeverityFindings(result);
            
        } catch (Exception e) {
            logger.error("Error during security scan for repository: {}", repository.fullName, e);
            result.scanError = e.getMessage();
            result.hasVulnerabilities = true; // Assume vulnerabilities if scan failed
        }
        
        return result;
    }
    
    /**
     * Perform compliance check
     */
    public GitRepositoryService.SecurityComplianceResult performComplianceCheck(
            GitRepositoryService.Repository repository, List<GitRepositoryService.FileContent> files) {
        
        logger.info("Performing compliance check for repository: {}", repository.fullName);
        
        GitRepositoryService.SecurityComplianceResult result = new GitRepositoryService.SecurityComplianceResult();
        result.repositoryId = repository.fullName;
        result.scanDate = Instant.now();
        
        List<String> issues = new ArrayList<>();
        List<String> recommendations = new ArrayList<>();
        int totalScore = 100;
        
        try {
            // Check for required security files
            boolean hasSecurityMd = files.stream()
                .anyMatch(file -> file.name.equalsIgnoreCase("SECURITY.md"));
            if (!hasSecurityMd) {
                issues.add("Missing SECURITY.md file for vulnerability disclosure");
                recommendations.add("Add SECURITY.md file with vulnerability disclosure process");
                totalScore -= 10;
            }
            
            // Check for license file
            boolean hasLicense = files.stream()
                .anyMatch(file -> file.name.toUpperCase().startsWith("LICENSE"));
            if (!hasLicense) {
                issues.add("Missing LICENSE file");
                recommendations.add("Add appropriate LICENSE file for legal compliance");
                totalScore -= 5;
            }
            
            // Check dependency files for known vulnerabilities
            for (GitRepositoryService.FileContent file : files) {
                if (isDependencyFile(file.name)) {
                    List<String> depIssues = checkDependencyCompliance(file);
                    issues.addAll(depIssues);
                    totalScore -= depIssues.size() * 5;
                }
            }
            
            // Check for Docker security
            for (GitRepositoryService.FileContent file : files) {
                if (file.name.equalsIgnoreCase("Dockerfile")) {
                    List<String> dockerIssues = checkDockerCompliance(file);
                    issues.addAll(dockerIssues);
                    totalScore -= dockerIssues.size() * 8;
                }
            }
            
            // Check for CI/CD security
            for (GitRepositoryService.FileContent file : files) {
                if (isCiCdFile(file.path)) {
                    List<String> cicdIssues = checkCiCdCompliance(file);
                    issues.addAll(cicdIssues);
                    totalScore -= cicdIssues.size() * 10;
                }
            }
            
            result.securityIssues = issues;
            result.recommendations = recommendations;
            result.securityScore = Math.max(0, totalScore);
            
            // Determine compliance status
            if (result.securityScore >= 80) {
                result.complianceStatus = "COMPLIANT";
            } else if (result.securityScore >= 60) {
                result.complianceStatus = "WARNING";
            } else {
                result.complianceStatus = "NON_COMPLIANT";
            }
            
            logger.info("Compliance check completed for {}: {} (score: {})", 
                       repository.fullName, result.complianceStatus, result.securityScore);
            
        } catch (Exception e) {
            logger.error("Error during compliance check for repository: {}", repository.fullName, e);
            result.complianceStatus = "NON_COMPLIANT";
            result.securityIssues = Arrays.asList("Compliance check failed: " + e.getMessage());
        }
        
        return result;
    }
    
    /**
     * Get security scan results
     */
    public SecurityScanResult getSecurityScanResult(String repositoryId) {
        return scanResultsCache.get(repositoryId);
    }
    
    /**
     * Get security summary for multiple repositories
     */
    public SecuritySummary getSecuritySummary(List<String> repositoryIds) {
        SecuritySummary summary = new SecuritySummary();
        summary.totalRepositories = repositoryIds.size();
        
        Map<SecurityLevel, Integer> severityCounts = new HashMap<>();
        for (SecurityLevel level : SecurityLevel.values()) {
            severityCounts.put(level, 0);
        }
        
        double totalScore = 0;
        int scannedRepos = 0;
        
        for (String repoId : repositoryIds) {
            SecurityScanResult result = scanResultsCache.get(repoId);
            if (result != null) {
                scannedRepos++;
                totalScore += result.securityScore;
                
                // Count findings by severity
                List<SecurityFinding> allFindings = new ArrayList<>();
                allFindings.addAll(result.secretFindings);
                allFindings.addAll(result.dependencyFindings);
                allFindings.addAll(result.codeFindings);
                allFindings.addAll(result.configFindings);
                
                for (SecurityFinding finding : allFindings) {
                    severityCounts.put(finding.severity, severityCounts.get(finding.severity) + 1);
                }
                
                if (result.hasVulnerabilities) {
                    summary.repositoriesWithIssues++;
                }
            }
        }
        
        summary.scannedRepositories = scannedRepos;
        summary.averageSecurityScore = scannedRepos > 0 ? totalScore / scannedRepos : 0;
        summary.findingsBySeverity = severityCounts;
        
        return summary;
    }
    
    // Private helper methods
    
    private void loadSecurityPatterns() {
        // Load secret patterns
        List<SecurityPattern> secretPatterns = Arrays.asList(
            new SecurityPattern("AWS_ACCESS_KEY", "AKIA[0-9A-Z]{16}", SecurityLevel.CRITICAL, 
                               "AWS Access Key detected"),
            new SecurityPattern("AWS_SECRET_KEY", "aws(.{0,20})?['\"][0-9a-zA-Z/+]{40}['\"]", 
                               SecurityLevel.CRITICAL, "AWS Secret Key detected"),
            new SecurityPattern("GITHUB_TOKEN", "gh[pousr]_[A-Za-z0-9_]{36}", SecurityLevel.HIGH, 
                               "GitHub Token detected"),
            new SecurityPattern("PRIVATE_KEY", "-----BEGIN [A-Z]+ PRIVATE KEY-----", SecurityLevel.CRITICAL, 
                               "Private Key detected"),
            new SecurityPattern("API_KEY", "api[_-]?key['\"]?\\s*[:=]\\s*['\"][a-zA-Z0-9_-]{20,}['\"]", 
                               SecurityLevel.HIGH, "API Key detected"),
            new SecurityPattern("DATABASE_PASSWORD", "password['\"]?\\s*[:=]\\s*['\"][^'\"\\s]{8,}['\"]", 
                               SecurityLevel.HIGH, "Database password detected")
        );
        securityPatterns.put("secrets", secretPatterns);
        
        // Load code security patterns
        List<SecurityPattern> codePatterns = Arrays.asList(
            new SecurityPattern("SQL_INJECTION", "execute\\s*\\([^)]*\\+[^)]*\\)", SecurityLevel.HIGH, 
                               "Potential SQL injection vulnerability"),
            new SecurityPattern("XSS_VULNERABILITY", "innerHTML\\s*=\\s*[^;]*\\+", SecurityLevel.MEDIUM, 
                               "Potential XSS vulnerability"),
            new SecurityPattern("COMMAND_INJECTION", "exec\\s*\\([^)]*\\+[^)]*\\)", SecurityLevel.HIGH, 
                               "Potential command injection"),
            new SecurityPattern("HARDCODED_SECRET", "(password|secret|key)\\s*=\\s*['\"][^'\"]{8,}['\"]", 
                               SecurityLevel.MEDIUM, "Hardcoded secret detected")
        );
        securityPatterns.put("code", codePatterns);
        
        logger.info("Loaded security patterns: {} secret patterns, {} code patterns", 
                   secretPatterns.size(), codePatterns.size());
    }
    
    private void loadComplianceRules() {
        // Load compliance rules for different standards
        ComplianceRule owaspRule = new ComplianceRule();
        owaspRule.id = "OWASP_TOP10_2021";
        owaspRule.standard = ComplianceStandard.OWASP_TOP10;
        owaspRule.description = "OWASP Top 10 2021 compliance";
        
        complianceRules.put(owaspRule.id, owaspRule);
        
        logger.info("Loaded {} compliance rules", complianceRules.size());
    }
    
    private void loadVulnerabilityDefinitions() {
        // Load known vulnerability definitions
        VulnerabilityDefinition secretExposure = new VulnerabilityDefinition();
        secretExposure.id = "SECRET_EXPOSURE";
        secretExposure.type = VulnerabilityType.SECRET_EXPOSURE;
        secretExposure.severity = SecurityLevel.CRITICAL;
        secretExposure.description = "Exposed secrets in repository";
        
        knownVulnerabilities.put(secretExposure.id, secretExposure);
        
        logger.info("Loaded {} vulnerability definitions", knownVulnerabilities.size());
    }
    
    private SecurityScanResult createEmptyResult(GitRepositoryService.Repository repository) {
        SecurityScanResult result = new SecurityScanResult();
        result.repositoryId = repository.fullName;
        result.scanTimestamp = Instant.now();
        result.securityScore = 100;
        result.hasVulnerabilities = false;
        result.hasSecretsExposed = false;
        result.hasInsecureDependencies = false;
        return result;
    }
    
    private List<SecurityFinding> scanForSecrets(GitRepositoryService.Repository repository, 
                                                List<GitRepositoryService.FileTree> fileTree) {
        List<SecurityFinding> findings = new ArrayList<>();
        List<SecurityPattern> secretPatterns = securityPatterns.get("secrets");
        
        if (secretPatterns == null) {
            return findings;
        }
        
        for (GitRepositoryService.FileTree file : fileTree) {
            // Skip certain file types
            if (shouldSkipFile(file.path)) {
                continue;
            }
            
            try {
                // In a real implementation, we would fetch file content here
                String content = getFileContentForScanning(repository, file.path);
                if (content != null) {
                    for (SecurityPattern pattern : secretPatterns) {
                        if (Pattern.compile(pattern.regex, Pattern.CASE_INSENSITIVE).matcher(content).find()) {
                            SecurityFinding finding = new SecurityFinding();
                            finding.type = VulnerabilityType.SECRET_EXPOSURE;
                            finding.severity = pattern.severity;
                            finding.title = pattern.description;
                            finding.description = "Secret pattern detected in file: " + file.path;
                            finding.filePath = file.path;
                            finding.patternName = pattern.name;
                            finding.recommendation = "Remove the secret and use secure credential management";
                            
                            findings.add(finding);
                            
                            securityLogger.warn("Secret detected in {}: {} pattern in file {}", 
                                              repository.fullName, pattern.name, file.path);
                        }
                    }
                }
            } catch (Exception e) {
                logger.debug("Error scanning file for secrets: {}", file.path);
            }
        }
        
        return findings;
    }
    
    private List<SecurityFinding> scanDependencies(GitRepositoryService.Repository repository, 
                                                  List<GitRepositoryService.FileTree> fileTree) {
        List<SecurityFinding> findings = new ArrayList<>();
        
        for (GitRepositoryService.FileTree file : fileTree) {
            if (isDependencyFile(file.path)) {
                try {
                    String content = getFileContentForScanning(repository, file.path);
                    if (content != null) {
                        findings.addAll(analyzeDependencyFile(file.path, content));
                    }
                } catch (Exception e) {
                    logger.debug("Error scanning dependency file: {}", file.path);
                }
            }
        }
        
        return findings;
    }
    
    private List<SecurityFinding> scanCodePatterns(GitRepositoryService.Repository repository, 
                                                  List<GitRepositoryService.FileTree> fileTree) {
        List<SecurityFinding> findings = new ArrayList<>();
        List<SecurityPattern> codePatterns = securityPatterns.get("code");
        
        if (codePatterns == null) {
            return findings;
        }
        
        for (GitRepositoryService.FileTree file : fileTree) {
            if (isCodeFile(file.path)) {
                try {
                    String content = getFileContentForScanning(repository, file.path);
                    if (content != null) {
                        for (SecurityPattern pattern : codePatterns) {
                            if (Pattern.compile(pattern.regex, Pattern.CASE_INSENSITIVE).matcher(content).find()) {
                                SecurityFinding finding = new SecurityFinding();
                                finding.type = VulnerabilityType.CODE_INJECTION;
                                finding.severity = pattern.severity;
                                finding.title = pattern.description;
                                finding.description = "Insecure code pattern detected in file: " + file.path;
                                finding.filePath = file.path;
                                finding.patternName = pattern.name;
                                finding.recommendation = "Review and secure the code pattern";
                                
                                findings.add(finding);
                            }
                        }
                    }
                } catch (Exception e) {
                    logger.debug("Error scanning code file: {}", file.path);
                }
            }
        }
        
        return findings;
    }
    
    private List<SecurityFinding> scanConfiguration(GitRepositoryService.Repository repository, 
                                                   List<GitRepositoryService.FileTree> fileTree) {
        List<SecurityFinding> findings = new ArrayList<>();
        
        // Check for missing security files
        boolean hasGitignore = fileTree.stream().anyMatch(file -> file.path.equals(".gitignore"));
        if (!hasGitignore) {
            SecurityFinding finding = new SecurityFinding();
            finding.type = VulnerabilityType.CONFIGURATION_ERROR;
            finding.severity = SecurityLevel.MEDIUM;
            finding.title = "Missing .gitignore file";
            finding.description = "Repository lacks a .gitignore file which may lead to accidental commits of sensitive files";
            finding.recommendation = "Add appropriate .gitignore file for the project type";
            findings.add(finding);
        }
        
        // Check for public repository with potentially sensitive content
        if (!repository.isPrivate) {
            boolean hasSensitiveFiles = fileTree.stream()
                .anyMatch(file -> file.path.toLowerCase().contains("config") || 
                                file.path.toLowerCase().contains("secret") ||
                                file.path.toLowerCase().contains(".env"));
            
            if (hasSensitiveFiles) {
                SecurityFinding finding = new SecurityFinding();
                finding.type = VulnerabilityType.DATA_EXPOSURE;
                finding.severity = SecurityLevel.HIGH;
                finding.title = "Public repository with sensitive files";
                finding.description = "Public repository contains files that may contain sensitive information";
                finding.recommendation = "Review repository visibility and sensitive file content";
                findings.add(finding);
            }
        }
        
        return findings;
    }
    
    private void calculateSecurityScore(SecurityScanResult result) {
        int score = 100;
        
        // Deduct points for each finding based on severity
        for (SecurityFinding finding : result.secretFindings) {
            score -= finding.severity.severity * 15;
        }
        
        for (SecurityFinding finding : result.dependencyFindings) {
            score -= finding.severity.severity * 10;
        }
        
        for (SecurityFinding finding : result.codeFindings) {
            score -= finding.severity.severity * 8;
        }
        
        for (SecurityFinding finding : result.configFindings) {
            score -= finding.severity.severity * 5;
        }
        
        result.securityScore = Math.max(0, score);
    }
    
    private void logHighSeverityFindings(SecurityScanResult result) {
        List<SecurityFinding> criticalFindings = new ArrayList<>();
        criticalFindings.addAll(result.secretFindings.stream()
            .filter(f -> f.severity == SecurityLevel.CRITICAL)
            .collect(Collectors.toList()));
        criticalFindings.addAll(result.dependencyFindings.stream()
            .filter(f -> f.severity == SecurityLevel.CRITICAL)
            .collect(Collectors.toList()));
        criticalFindings.addAll(result.codeFindings.stream()
            .filter(f -> f.severity == SecurityLevel.CRITICAL)
            .collect(Collectors.toList()));
        criticalFindings.addAll(result.configFindings.stream()
            .filter(f -> f.severity == SecurityLevel.CRITICAL)
            .collect(Collectors.toList()));
        
        for (SecurityFinding finding : criticalFindings) {
            auditLogger.error("CRITICAL security finding in {}: {} at {}", 
                            result.repositoryId, finding.title, finding.filePath);
        }
    }
    
    private String getFileContentForScanning(GitRepositoryService.Repository repository, String filePath) {
        // In a real implementation, this would fetch actual file content
        // For now, return null to indicate content not available
        return null;
    }
    
    private boolean shouldSkipFile(String filePath) {
        String[] skipExtensions = {".jpg", ".jpeg", ".png", ".gif", ".pdf", ".zip", ".tar", ".gz", 
                                  ".exe", ".dll", ".so", ".dylib", ".bin"};
        String lowerPath = filePath.toLowerCase();
        
        for (String ext : skipExtensions) {
            if (lowerPath.endsWith(ext)) {
                return true;
            }
        }
        
        return false;
    }
    
    private boolean isDependencyFile(String fileName) {
        String[] depFiles = {"package.json", "requirements.txt", "pom.xml", "build.gradle", 
                           "Gemfile", "composer.json", "go.mod", "Cargo.toml"};
        
        for (String depFile : depFiles) {
            if (fileName.equals(depFile)) {
                return true;
            }
        }
        
        return false;
    }
    
    private boolean isCodeFile(String filePath) {
        String[] codeExtensions = {".java", ".js", ".ts", ".py", ".rb", ".php", ".go", ".rs", 
                                  ".c", ".cpp", ".cs", ".swift", ".kt"};
        String lowerPath = filePath.toLowerCase();
        
        for (String ext : codeExtensions) {
            if (lowerPath.endsWith(ext)) {
                return true;
            }
        }
        
        return false;
    }
    
    private boolean isCiCdFile(String filePath) {
        String lowerPath = filePath.toLowerCase();
        return lowerPath.contains(".github/workflows") || 
               lowerPath.contains(".gitlab-ci") ||
               lowerPath.contains("jenkinsfile") ||
               lowerPath.contains("azure-pipelines");
    }
    
    private List<SecurityFinding> analyzeDependencyFile(String filePath, String content) {
        List<SecurityFinding> findings = new ArrayList<>();
        
        // Simple example - in reality this would use specialized dependency scanners
        if (content.contains("\"lodash\": \"4.17.0\"") || content.contains("lodash==4.17.0")) {
            SecurityFinding finding = new SecurityFinding();
            finding.type = VulnerabilityType.INSECURE_DEPENDENCY;
            finding.severity = SecurityLevel.HIGH;
            finding.title = "Vulnerable lodash version";
            finding.description = "Using lodash version with known vulnerabilities";
            finding.filePath = filePath;
            finding.recommendation = "Update lodash to version 4.17.21 or later";
            findings.add(finding);
        }
        
        return findings;
    }
    
    private List<String> checkDependencyCompliance(GitRepositoryService.FileContent file) {
        List<String> issues = new ArrayList<>();
        
        // Check for pinned versions
        if (file.content.contains("*") || file.content.contains("latest")) {
            issues.add("Unpinned dependency versions detected in " + file.name);
        }
        
        return issues;
    }
    
    private List<String> checkDockerCompliance(GitRepositoryService.FileContent file) {
        List<String> issues = new ArrayList<>();
        
        if (file.content.contains("FROM latest")) {
            issues.add("Docker image uses 'latest' tag");
        }
        
        if (file.content.contains("USER root")) {
            issues.add("Docker container runs as root user");
        }
        
        return issues;
    }
    
    private List<String> checkCiCdCompliance(GitRepositoryService.FileContent file) {
        List<String> issues = new ArrayList<>();
        
        if (file.content.toLowerCase().contains("password") && 
            !file.content.toLowerCase().contains("secret")) {
            issues.add("Potential hardcoded password in CI/CD configuration");
        }
        
        return issues;
    }
    
    // Data classes
    
    public static class SecurityScanResult {
        public String repositoryId;
        public Instant scanTimestamp;
        public String scannerVersion;
        public int securityScore;
        public boolean hasVulnerabilities;
        public boolean hasSecretsExposed;
        public boolean hasInsecureDependencies;
        public List<SecurityFinding> secretFindings = new ArrayList<>();
        public List<SecurityFinding> dependencyFindings = new ArrayList<>();
        public List<SecurityFinding> codeFindings = new ArrayList<>();
        public List<SecurityFinding> configFindings = new ArrayList<>();
        public String scanError;
    }
    
    public static class SecurityFinding {
        public VulnerabilityType type;
        public SecurityLevel severity;
        public String title;
        public String description;
        public String filePath;
        public String patternName;
        public String recommendation;
        public Map<String, String> metadata = new HashMap<>();
    }
    
    public static class SecurityPattern {
        public String name;
        public String regex;
        public SecurityLevel severity;
        public String description;
        
        public SecurityPattern(String name, String regex, SecurityLevel severity, String description) {
            this.name = name;
            this.regex = regex;
            this.severity = severity;
            this.description = description;
        }
    }
    
    public static class ComplianceRule {
        public String id;
        public ComplianceStandard standard;
        public String description;
        public List<String> requirements;
        public boolean isActive = true;
    }
    
    public static class VulnerabilityDefinition {
        public String id;
        public VulnerabilityType type;
        public SecurityLevel severity;
        public String description;
        public List<String> references;
    }
    
    public static class SecuritySummary {
        public int totalRepositories;
        public int scannedRepositories;
        public int repositoriesWithIssues;
        public double averageSecurityScore;
        public Map<SecurityLevel, Integer> findingsBySeverity;
    }
}