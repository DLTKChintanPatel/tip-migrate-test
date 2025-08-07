package com.tiptech.tipqa.urlpattern;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Stream;

/**
 * URL Pattern Extraction Specialist
 * Extracts and normalizes URL patterns from Spring @RequestMapping annotations in Java controllers
 */
public class UrlPatternExtractor {
    
    // Regex patterns for extracting @RequestMapping annotations
    private static final Pattern REQUEST_MAPPING_PATTERN = Pattern.compile(
        "@RequestMapping\\s*\\(\\s*([^)]+)\\s*\\)", 
        Pattern.MULTILINE | Pattern.DOTALL
    );
    
    private static final Pattern VALUE_PATTERN = Pattern.compile(
        "value\\s*=\\s*\"([^\"]+)\"", 
        Pattern.CASE_INSENSITIVE
    );
    
    private static final Pattern METHOD_PATTERN = Pattern.compile(
        "method\\s*=\\s*RequestMethod\\.([A-Z]+)", 
        Pattern.CASE_INSENSITIVE
    );
    
    private static final Pattern PATH_VARIABLE_PATTERN = Pattern.compile(
        "\\{([^}]+)\\}"
    );
    
    // Data structures to hold extracted information
    private Map<String, EndpointInfo> endpoints = new HashMap<>();
    private Set<String> pathVariables = new HashSet<>();
    private Map<String, Integer> endpointCounter = new HashMap<>();
    
    /**
     * Class to represent endpoint information
     */
    public static class EndpointInfo {
        private String uniqueId;
        private String originalPath;
        private String normalizedPath;
        private String httpMethod;
        private String controllerClass;
        private String methodName;
        private List<String> pathVariables;
        private int lineNumber;
        
        public EndpointInfo(String originalPath, String httpMethod, String controllerClass) {
            this.originalPath = originalPath;
            this.httpMethod = httpMethod != null ? httpMethod.toUpperCase() : "PUT"; // Default based on observed pattern
            this.controllerClass = controllerClass;
            this.pathVariables = new ArrayList<>();
            this.normalizedPath = normalizePath(originalPath);
            this.uniqueId = generateUniqueId();
        }
        
        private String normalizePath(String path) {
            if (path == null || path.trim().isEmpty()) {
                return "/";
            }
            
            // Remove leading/trailing whitespace and ensure starts with /
            String normalized = path.trim();
            if (!normalized.startsWith("/")) {
                normalized = "/" + normalized;
            }
            
            // Remove trailing slash except for root
            if (normalized.length() > 1 && normalized.endsWith("/")) {
                normalized = normalized.substring(0, normalized.length() - 1);
            }
            
            return normalized;
        }
        
        private String generateUniqueId() {
            // Create unique ID based on method + path pattern
            String baseId = httpMethod + "_" + normalizedPath.replaceAll("[^a-zA-Z0-9]", "_");
            return baseId.toLowerCase();
        }
        
        public void extractPathVariables() {
            Matcher matcher = PATH_VARIABLE_PATTERN.matcher(originalPath);
            while (matcher.find()) {
                pathVariables.add(matcher.group(1));
            }
        }
        
        // Getters
        public String getUniqueId() { return uniqueId; }
        public String getOriginalPath() { return originalPath; }
        public String getNormalizedPath() { return normalizedPath; }
        public String getHttpMethod() { return httpMethod; }
        public String getControllerClass() { return controllerClass; }
        public String getMethodName() { return methodName; }
        public List<String> getPathVariables() { return pathVariables; }
        public int getLineNumber() { return lineNumber; }
        
        // Setters
        public void setMethodName(String methodName) { this.methodName = methodName; }
        public void setLineNumber(int lineNumber) { this.lineNumber = lineNumber; }
        
        @Override
        public String toString() {
            return String.format("[%s] %s %s (Controller: %s, Method: %s, Line: %d, Variables: %s)",
                uniqueId, httpMethod, normalizedPath, controllerClass, methodName, lineNumber, pathVariables);
        }
    }
    
    /**
     * Extract URL patterns from all controller files in the given directory
     */
    public void extractFromDirectory(String directoryPath) throws IOException {
        Path startPath = Paths.get(directoryPath);
        
        try (Stream<Path> paths = Files.walk(startPath)) {
            paths.filter(path -> path.toString().endsWith("Controller.java"))
                 .forEach(this::processControllerFile);
        }
    }
    
    /**
     * Process a single controller file
     */
    private void processControllerFile(Path filePath) {
        try {
            String content = Files.readString(filePath);
            String className = extractClassName(filePath);
            
            // Find all @RequestMapping annotations
            Matcher mappingMatcher = REQUEST_MAPPING_PATTERN.matcher(content);
            
            while (mappingMatcher.find()) {
                String mappingContent = mappingMatcher.group(1);
                int lineNumber = getLineNumber(content, mappingMatcher.start());
                
                // Extract value (URL path)
                Matcher valueMatcher = VALUE_PATTERN.matcher(mappingContent);
                if (valueMatcher.find()) {
                    String path = valueMatcher.group(1);
                    
                    // Extract HTTP method
                    String httpMethod = "PUT"; // Default observed from examples
                    Matcher methodMatcher = METHOD_PATTERN.matcher(mappingContent);
                    if (methodMatcher.find()) {
                        httpMethod = methodMatcher.group(1);
                    }
                    
                    // Create endpoint info
                    EndpointInfo endpoint = new EndpointInfo(path, httpMethod, className);
                    endpoint.setLineNumber(lineNumber);
                    endpoint.extractPathVariables();
                    
                    // Extract method name (look for the method that follows this annotation)
                    String methodName = extractMethodName(content, mappingMatcher.end());
                    endpoint.setMethodName(methodName);
                    
                    // Store endpoint with unique ID
                    String key = endpoint.getUniqueId();
                    if (endpoints.containsKey(key)) {
                        // Handle duplicates by adding counter
                        int counter = endpointCounter.getOrDefault(key, 1) + 1;
                        endpointCounter.put(key, counter);
                        key = key + "_" + counter;
                    }
                    
                    endpoints.put(key, endpoint);
                    pathVariables.addAll(endpoint.getPathVariables());
                }
            }
            
        } catch (IOException e) {
            System.err.println("Error processing file " + filePath + ": " + e.getMessage());
        }
    }
    
    /**
     * Extract class name from file path
     */
    private String extractClassName(Path filePath) {
        String fileName = filePath.getFileName().toString();
        return fileName.substring(0, fileName.lastIndexOf('.'));
    }
    
    /**
     * Get line number for a position in content
     */
    private int getLineNumber(String content, int position) {
        return (int) content.substring(0, position).chars().filter(ch -> ch == '\n').count() + 1;
    }
    
    /**
     * Extract method name that follows the @RequestMapping annotation
     */
    private String extractMethodName(String content, int startPos) {
        // Look for method declaration after the annotation
        Pattern methodPattern = Pattern.compile(
            "\\s+(?:public|private|protected)?\\s+(?:@\\w+\\s+)*\\s*\\w+\\s+(\\w+)\\s*\\([^)]*\\)", 
            Pattern.MULTILINE
        );
        
        Matcher matcher = methodPattern.matcher(content.substring(startPos, Math.min(startPos + 500, content.length())));
        if (matcher.find()) {
            return matcher.group(1);
        }
        return "unknown";
    }
    
    /**
     * Generate normalized URL pattern mapping report
     */
    public String generateReport() {
        StringBuilder report = new StringBuilder();
        
        report.append("=".repeat(80)).append("\n");
        report.append("URL PATTERN EXTRACTION REPORT\n");
        report.append("Generated: ").append(new Date()).append("\n");
        report.append("=".repeat(80)).append("\n\n");
        
        report.append("SUMMARY:\n");
        report.append("- Total Endpoints: ").append(endpoints.size()).append("\n");
        report.append("- Unique Path Variables: ").append(pathVariables.size()).append("\n");
        report.append("- Path Variables Found: ").append(pathVariables).append("\n\n");
        
        report.append("HTTP METHOD DISTRIBUTION:\n");
        Map<String, Long> methodCounts = endpoints.values().stream()
            .collect(java.util.stream.Collectors.groupingBy(
                EndpointInfo::getHttpMethod, 
                java.util.stream.Collectors.counting()
            ));
        methodCounts.forEach((method, count) -> 
            report.append("- ").append(method).append(": ").append(count).append("\n"));
        report.append("\n");
        
        report.append("CONTROLLER DISTRIBUTION:\n");
        Map<String, Long> controllerCounts = endpoints.values().stream()
            .collect(java.util.stream.Collectors.groupingBy(
                EndpointInfo::getControllerClass, 
                java.util.stream.Collectors.counting()
            ));
        controllerCounts.entrySet().stream()
            .sorted(Map.Entry.<String, Long>comparingByValue().reversed())
            .forEach(entry -> 
                report.append("- ").append(entry.getKey()).append(": ").append(entry.getValue()).append("\n"));
        report.append("\n");
        
        report.append("=".repeat(80)).append("\n");
        report.append("DETAILED ENDPOINT MAPPING\n");
        report.append("=".repeat(80)).append("\n");
        
        // Group by controller for organized output
        Map<String, List<EndpointInfo>> byController = new HashMap<>();
        endpoints.values().forEach(endpoint -> {
            byController.computeIfAbsent(endpoint.getControllerClass(), k -> new ArrayList<>())
                       .add(endpoint);
        });
        
        byController.entrySet().stream()
            .sorted(Map.Entry.comparingByKey())
            .forEach(entry -> {
                report.append("\nController: ").append(entry.getKey()).append("\n");
                report.append("-".repeat(40)).append("\n");
                
                entry.getValue().stream()
                     .sorted(Comparator.comparing(EndpointInfo::getNormalizedPath))
                     .forEach(endpoint -> report.append("  ").append(endpoint).append("\n"));
            });
        
        return report.toString();
    }
    
    /**
     * Generate JSON format output for programmatic use
     */
    public String generateJsonReport() {
        StringBuilder json = new StringBuilder();
        json.append("{\n");
        json.append("  \"summary\": {\n");
        json.append("    \"totalEndpoints\": ").append(endpoints.size()).append(",\n");
        json.append("    \"uniquePathVariables\": ").append(pathVariables.size()).append(",\n");
        json.append("    \"pathVariables\": ").append(pathVariables).append(",\n");
        json.append("    \"generatedOn\": \"").append(new Date()).append("\"\n");
        json.append("  },\n");
        
        json.append("  \"endpoints\": [\n");
        List<EndpointInfo> endpointList = new ArrayList<>(endpoints.values());
        for (int i = 0; i < endpointList.size(); i++) {
            EndpointInfo endpoint = endpointList.get(i);
            json.append("    {\n");
            json.append("      \"uniqueId\": \"").append(endpoint.getUniqueId()).append("\",\n");
            json.append("      \"httpMethod\": \"").append(endpoint.getHttpMethod()).append("\",\n");
            json.append("      \"originalPath\": \"").append(endpoint.getOriginalPath()).append("\",\n");
            json.append("      \"normalizedPath\": \"").append(endpoint.getNormalizedPath()).append("\",\n");
            json.append("      \"controllerClass\": \"").append(endpoint.getControllerClass()).append("\",\n");
            json.append("      \"methodName\": \"").append(endpoint.getMethodName()).append("\",\n");
            json.append("      \"lineNumber\": ").append(endpoint.getLineNumber()).append(",\n");
            json.append("      \"pathVariables\": ").append(endpoint.getPathVariables()).append("\n");
            json.append("    }").append(i < endpointList.size() - 1 ? "," : "").append("\n");
        }
        json.append("  ]\n");
        json.append("}\n");
        
        return json.toString();
    }
    
    /**
     * Get all extracted endpoints
     */
    public Map<String, EndpointInfo> getEndpoints() {
        return new HashMap<>(endpoints);
    }
    
    /**
     * Get all found path variables
     */
    public Set<String> getPathVariables() {
        return new HashSet<>(pathVariables);
    }
    
    /**
     * Main method for command-line usage
     */
    public static void main(String[] args) {
        if (args.length < 1) {
            System.out.println("Usage: java UrlPatternExtractor <controller-directory> [output-file]");
            System.exit(1);
        }
        
        String controllerDir = args[0];
        String outputFile = args.length > 1 ? args[1] : null;
        
        try {
            UrlPatternExtractor extractor = new UrlPatternExtractor();
            System.out.println("Extracting URL patterns from: " + controllerDir);
            
            extractor.extractFromDirectory(controllerDir);
            
            String report = extractor.generateReport();
            
            if (outputFile != null) {
                Files.write(Paths.get(outputFile), report.getBytes());
                System.out.println("Report written to: " + outputFile);
            } else {
                System.out.println(report);
            }
            
            // Also generate JSON report
            String jsonOutputFile = outputFile != null ? 
                outputFile.replace(".txt", ".json") : 
                "url_patterns_" + System.currentTimeMillis() + ".json";
            Files.write(Paths.get(jsonOutputFile), extractor.generateJsonReport().getBytes());
            System.out.println("JSON report written to: " + jsonOutputFile);
            
        } catch (IOException e) {
            System.err.println("Error: " + e.getMessage());
            e.printStackTrace();
            System.exit(1);
        }
    }
}