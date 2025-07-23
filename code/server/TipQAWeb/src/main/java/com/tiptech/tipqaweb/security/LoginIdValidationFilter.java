package com.tiptech.tipqaweb.security;

import java.io.IOException;
import java.util.Arrays;
import java.util.List;

import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.ServletRequest;
import jakarta.servlet.ServletResponse;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import jakarta.servlet.Filter;
import org.apache.logging.log4j.LogManager;
import org.springframework.stereotype.Component;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import com.tiptech.tipqaweb.security.MyRequestWrapper;

/**
 * LoginId Usage Analysis Filter for TFS Bug #2407068
 * 
 * OBSERVATIONAL MODE: This filter collects data on loginId usage patterns 
 * across all endpoints to identify potentially vulnerable operations through
 * empirical analysis rather than blocking requests.
 * 
 * PURPOSE: Analyze which endpoints use loginId for:
 * - CURRENT_USER operations (potentially vulnerable if client-controlled)
 * - TARGET_USER operations (legitimate assignment/validation operations)
 * 
 * APPROACH: Log all loginId usage and classify based on real usage patterns:
 * - Endpoints with 100% loginId matches → Likely vulnerable
 * - Endpoints with mixed match/mismatch patterns → Likely legitimate target user operations
 * - High frequency + always matching → Critical vulnerabilities requiring immediate fix
 * 
 * DEPLOYMENT CONTEXT: Internal QE/DEV environment - no blocking, pure observation
 * 
 * DATA COLLECTION: All data logged to dedicated loginid-analysis.log for pattern analysis
 * 
 * IMPLEMENTATION VERSION: 3.0 (OBSERVATIONAL MODE)
 * 
 * @author Claude Code AI Assistant
 * @version 3.0 - Observational Data Collection Mode
 * @since 10.19.4
 * @updated 2025-01-26 (SWITCHED TO OBSERVATIONAL MODE)
 */
@Component("LoginIdValidationFilter")
public class LoginIdValidationFilter implements Filter {


    // Dedicated logger for LoginId usage analysis - will use LoginIdAnalysisRollingFile via log4j2.xml
    final static org.apache.logging.log4j.Logger analysisLogger = LogManager.getLogger(LoginIdValidationFilter.class);

    /*
     * ========================================
     * COMMENTED OUT - PRESERVED FOR REFERENCE
     * ========================================
     * The following exemption lists are preserved but commented out since we're now in 
     * observational mode. These can be re-enabled if we switch back to blocking mode.
     */
    
    /*
    // URLs that should be completely exempt from loginId validation
    private static final List<String> EXEMPT_PATTERNS = Arrays.asList(
        // Authentication endpoints (no session established yet)
        "/authorize", "/sm/login", "/sfs/login", "/sfs/callback", "/sqm/callback", "/iframe/login",
        "/sqm/getUser", "/sfs/getUser", "/sm/getUser",
        
        // SAML endpoints
        "/saml/login", "/saml/SSO", "/saml/metadata", "/saml/logout", "/saml/SingleLogout",
        
        // Unauthorized document viewer (specific paths)
        "unauthorizeddocumentviewer/unauthorizeddocumentviewerquery",
        "unauthorizeddocumentviewer/unauthorizeddocumentviewerlist",
        
        // Document viewer specific endpoints (non-DM)
        "/dv/dmDocumentList", "/getDmViewerBusinessUnitObjList", "/getDmViewerGridConfigFromGSetup",
        
        // System endpoints
        "/getBuildVersionDetails", "/getCurrentDBDate", "/getLanguagePreferance",
        "/iframe/getLangProps", "/getGridConfigList", "/getGridLayout",
        "/getAllBusinessUnitObjList", "/cm/getDepartmentListForCodeMaintenance",
        
        // Asset management (external access)
        "/handheldasset", "/HandHeldAssetManagement", "/AssetManagement",
        
        // Utility endpoints
        "/countdowntimer/getCountdownInfo", "/mchelp", "/migration",
        
        // API endpoints (exempted for now - can be reconsidered later)
        "/api"
    );
    */
    
    /*
    // URL patterns for assignment/validation operations where loginId represents target user
    private static final List<String> ASSIGNMENT_PATTERNS = Arrays.asList(
        // Reassignment operations - these modify records assigned to other users
        "/reassign", "/reassig",
        
        // User validation - these validate other users for assignments/operations  
        "/validateAssignTo", "/validateLoginId", "/validatePassword", "/validateUser",
        
        // Assignment operations - these assign work to other users
        "/assign", "/sendTaskPlanAssignEmails",
        
        // Approval operations - these involve approvals by other users
        "/approve", "/massApprove",
        
        // Transfer operations - these transfer between users
        "/transfer", "/saveSkillOverride",
        
        // Status assignment - these set who should be assigned next
        "/getNextStatusAssignTo",
        
        // Skill validation - these check other users' skills
        "/skillValidation",
        
        // ===== ENHANCED PATTERNS (Added 2025-01-26) =====
        // Admin operations on other users
        "/changeOtherUser",
        
        // Lookup operations for user information
        "/getLoginId", "/checkWhoResp"
    );
    */
    
    /*
    // Specific assignment/validation endpoints (loginId represents target user, not current user)
    private static final List<String> ASSIGNMENT_ENDPOINTS = Arrays.asList(
        // User Assignment and Validation Endpoints
        "/nc/validateLoginId", "/nc/validateAssignTo", "/validate/personnelId", "/validatePassword",
        
        // Reassignment Endpoints (Critical for workflow management)
        "/apq/reassignApqRecord", "/audit/reassign", "/cm/reassignCmRecord", "/dm/reassignDmDocument",
        "/fme/reassignFmeRecord", "/rsk/reassignRskRecord", "/ri/massReassign", "/sf/reassignSerialNumbersToWO",
        "/getMassDocsReassignmentQueryResult", "/updateMassDocReassignment", "/validateDmDocumentReassignmentUser",
        "/validateDocumentReassignmentUser",
        
        // Approval Workflow Endpoints
        "/approveDeviceApproval", "/ca/validateApprovedGrp",
        
        // Assignment Endpoints (Serial Numbers and Work Orders)
        "/serial/assignCustomerSerial", "/sf/assignSerialNumbersToWO", "/sf/unassignSerialNumbersFromWO",
        "/dashboard/assignChartToDashboard",
        
        // Validation Endpoints That May Contain LoginId for Assignment Context
        "/nc/validateNcRcvrWoPn", "/nc/validateNcWorkFlow", "/nc/validateSerialAllotment", 
        "/ch/validateSerialAllotment", "/ca/validateAndGetPart", "/ac/validatePermissionToDelete",
        "/validateUserSkillLevelForOperation",
        
        // Module-Specific Validation Endpoints
        "/sm/validatePart", "/sm/validateGVendors", "/sm/validateRelationWithDmAndSmUsingPn",
        "/SupplierPerformance/validateSupplier", "/SupplierPerformance/validatePartNumber", 
        "/SupplierPerformance/validateCommodity",
        
        // Technical/System Validation Endpoints
        "/ri/validateInitialization", "/ri/validateInspectionCompleteForInventoryList", "/ri/validateRiSpecCritList",
        "/ipMaintenance/validateIpSpecCritList", "/testInspectValidate/validateTestInspect", 
        "/sf/validateRecordAssetInput", "/sf/validateAllRecordAssetElementData", "/sf/validateMaterialCureForWorkOrder",
        "/sf/validateOperationCodeForGroupCreation", "/sn/dataCapture/validateAssetNumberOrFamily",
        
        // Tool and Equipment Validation
        "/tools/validateToolNumberEntered", "/tools/validateToolNumberWithStatus", "/gt/validateGtCritsFromCopyWiz",
        "/gt/validateGtMaster",
        
        // Traceable Configuration and Inventory
        "/validatePartNumber", "/traceableConfiguration/validateLowerLevel", "/traceableConfiguration/validateLowerLevelRowInputs",
        "/tc/validateLowerTcForSingleUseItemNumber", "/tcm/validatePoData", "/tcm/validateToolNum",
        "/tcm/validateMatAllocForSingleUseItemNumber", "/tcm/validateStockRoomLocation", 
        "/tcm/proc/woRelation/validateRelation",
        
        // Document and Quality Management
        "/dm/validateFiles", "/linkedDocument/validateCaLinkedDocument",
        
        // Serial Number Management
        "/validateSerialNumbers", "/validateSerialPattern", "/validatePn",
        
        // Work Order Management
        "/wo/validatePartNumAndPopulate",
        
        // ===== CRITICAL SUBSCRIPTION ASSIGNMENT ENDPOINTS (Added 2025-01-26) =====
        // These endpoints assign notifications to users and MUST be exempted as they use loginId for TARGET_USER
        "/subscription/updateNcSubscriptionRelation", "/subscription/saveNcSubscriptionRelation", "/subscription/deleteNcSubscriptionRelation",
        "/subscription/updateCaSubscriptionRelation", "/subscription/saveCaSubscriptionRelation", "/subscription/deleteCaSubscriptionRelation",
        "/subscription/updateChSubscriptionRelation", "/subscription/saveChSubscriptionRelation", "/subscription/deleteChSubscriptionRelation",
        "/subscription/updateSaveApqSubscriptionRelation", "/subscription/deleteApqSubscriptionRelation",
        "/subscription/updateSaveCmSubscriptionRelation", "/subscription/deleteCmSubscriptionRelation",
        "/subscription/updateSaveFmeSubscriptionRelation", "/subscription/deleteFmeSubscriptionRelation",
        "/subscription/updateSaveRskSubscriptionRelation", "/subscription/deleteRskSubscriptionRelation",
        
        // ===== FALSE POSITIVE CORRECTIONS (Added 2025-01-26) =====
        // Admin Password Management Operations
        "/changeOtherUserPassword",
        
        // User Lookup and Access Operations
        "/getLoginIdSupplierAccess", "/getLoginIdProjectAccess", "/getLoginIdSecurityGroupListData",
        "/getLoginIdSecurityGroupListAuditTrailData", "/getLoginIdSupplierAccessAuditTrail", "/getLoginIdProjectAccessAuditTrail",
        
        // Internal Responsibility Checks
        "/checkWhoRespInternal"
    );
    */
    
    /*
    // Document Management endpoints that require intelligent validation
    private static final List<String> DM_ENDPOINTS_WITH_INTELLIGENT_VALIDATION = Arrays.asList(
        "/dm/dmType", "/dm/dmTypeList", "/dm/printReportHeader", 
        "/dm/getDocumentFamilyView", "/downloadDMDocument"
    );
    */
    
    @Override
    public void init(jakarta.servlet.FilterConfig filterConfig) throws ServletException {
        analysisLogger.debug("LoginIdValidationFilter initialized in OBSERVATIONAL MODE - no blocking, data collection only");
        System.out.println("LoginIdValidationFilter initialized in OBSERVATIONAL MODE - no blocking, data collection only");
        
        // Test the analysis logger
        try {
            analysisLogger.debug("=== LoginId Usage Analysis Started ===");
            analysisLogger.debug("TEST_LOG_ENTRY | This is a test to verify logging is working");
            System.out.println("LoginIdValidationFilter: Test log entry written to analysis logger using class-based configuration");
        } catch (Exception e) {
            System.out.println("LoginIdValidationFilter: Error using analysis logger: " + e.getMessage());
        }
    }
    
    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
            throws IOException, ServletException {
        
        HttpServletRequest httpRequest = (HttpServletRequest) request;
        HttpServletResponse httpResponse = (HttpServletResponse) response;
        String requestURI = httpRequest.getRequestURI();
        
        // Create a cached request wrapper for POST/PUT requests to preserve body
        HttpServletRequest requestToUse = httpRequest;
        if ("POST".equalsIgnoreCase(httpRequest.getMethod()) || "PUT".equalsIgnoreCase(httpRequest.getMethod())) {
            String contentType = httpRequest.getContentType();
            if (contentType != null && contentType.contains("application/json")) {
                try {
                    requestToUse = new CachedBodyHttpServletRequest(httpRequest);
                } catch (Exception e) {
                    System.out.println("LoginIdValidationFilter: Could not create cached request wrapper: " + e.getMessage());
                    // Continue with original request
                }
            }
        }
        
        try {
            
            // Extract loginId from request payload (if present)
            String requestLoginId = null;
            try {
                requestLoginId = extractLoginIdFromRequest(requestToUse);
            } catch (Exception e) {
                analysisLogger.debug("Error extracting loginId from request to {}: {}", requestURI, e.getMessage());
                // Continue with analysis even if extraction fails
            }
            
            // Get current session user loginId
            String sessionLoginId = getSessionLoginId(requestToUse);
            
            // Log the usage data point for analysis
            logLoginIdUsageData(requestLoginId, sessionLoginId, requestURI, requestToUse);
            
            // ALWAYS allow request to proceed - we're in observational mode only
            chain.doFilter(requestToUse, response);
            
        } catch (Exception e) {
            analysisLogger.debug("Error in LoginIdValidationFilter for request to {}: {}", requestURI, e.getMessage(), e);
            System.out.println("LoginIdValidationFilter: Error in filter for " + requestURI + ": " + e.getMessage());
            // In case of any error, allow request to proceed but log the incident
            chain.doFilter(requestToUse, response);
        }
    }
    
    /**
     * Log loginId usage data for pattern analysis
     */
    private void logLoginIdUsageData(String requestLoginId, String sessionLoginId, 
                                   String requestURI, HttpServletRequest request) {
        
        try {
            // Extract the @RequestMapping value (the actual endpoint path)
            String endpointMapping = extractEndpointMapping(requestURI);
            long timestamp = System.currentTimeMillis();
            String clientIP = getClientIpAddress(request);
            String userAgent = request.getHeader("User-Agent");
            String sessionId = request.getSession(false) != null ? request.getSession(false).getId() : "NO_SESSION";
            
            // Debug output to console first
            System.out.println("LoginIdValidationFilter: About to log analysis data for " + endpointMapping);
            
            try {
                // Use the static class-based analysisLogger configured in log4j2.xml
                System.out.println("LoginIdValidationFilter: Using class-based analysis logger: " + analysisLogger.getClass().getName());
                
                // Test if logger is enabled
                if (analysisLogger.isInfoEnabled()) {
                    System.out.println("LoginIdValidationFilter: Class-based analysis logger INFO level is ENABLED");
                } else {
                    System.out.println("LoginIdValidationFilter: Class-based analysis logger INFO level is DISABLED");
                }

                // Log structured data for easy parsing and analysis
                String logMessage = String.format("ENDPOINT=%s | REQUEST_LOGINID=%s | SESSION_LOGINID=%s | HAS_LOGINID=%s | MATCH=%s | METHOD=%s | TIMESTAMP=%s | CLIENT_IP=%s | SESSION_ID=%s | USER_AGENT=%s",
                    endpointMapping,
                    (requestLoginId != null ? requestLoginId : "NULL"),
                    (sessionLoginId != null ? sessionLoginId : "NULL"),
                    (requestLoginId != null),
                    (requestLoginId != null && sessionLoginId != null && requestLoginId.equals(sessionLoginId)),
                    request.getMethod(),
                    timestamp,
                    clientIP,
                    sessionId,
                    (userAgent != null ? userAgent.replace("|", "_") : "NULL"));
                
                // Use the static analysisLogger which should now properly route to LoginIdAnalysisRollingFile
                analysisLogger.debug(logMessage);
                
                System.out.println("LoginIdValidationFilter: Analysis data logged using class-based logger");
                
            } catch (Exception logException) {
                System.out.println("LoginIdValidationFilter: ERROR in analysis logging: " + logException.getMessage());
                logException.printStackTrace();
            }
            
            
            System.out.println("LoginIdValidationFilter: Completed logging analysis data for " + endpointMapping);
            
        } catch (Exception e) {
            System.out.println("LoginIdValidationFilter: ERROR in logLoginIdUsageData: " + e.getMessage());
            e.printStackTrace();
        }
    }
    
    /**
     * Extract the @RequestMapping endpoint path from full URI
     */
    private String extractEndpointMapping(String requestURI) {
        // Strip context path to get the actual @RequestMapping value
        String mapping = requestURI;
        if (requestURI.startsWith("/TipQAWeb")) {
            mapping = requestURI.substring("/TipQAWeb".length());
        }
        return mapping;
    }
    
    /*
     * ========================================
     * COMMENTED OUT - PRESERVED FOR REFERENCE
     * ========================================
     * The following validation methods are preserved but commented out since we're now in 
     * observational mode. These can be re-enabled if we switch back to blocking mode.
     */
    
    /*
     * Check if the URL should be completely exempt from loginId validation
     *
    private boolean isExemptUrl(String requestURI) {
        // Strip context path to get just the servlet path
        String servletPath = requestURI;
        if (requestURI.startsWith("/TipQAWeb")) {
            servletPath = requestURI.substring("/TipQAWeb".length());
        }
        
        final String pathToCheck = servletPath;
        return EXEMPT_PATTERNS.stream().anyMatch(pattern -> {
            if (pattern.endsWith("/")) {
                // Handle patterns ending with slash
                return pathToCheck.startsWith(pattern) || 
                       pathToCheck.startsWith(pattern.substring(0, pattern.length() - 1)) ||
                       pathToCheck.endsWith(pattern) || 
                       pathToCheck.endsWith(pattern.substring(0, pattern.length() - 1));
            } else {
                // Handle exact patterns
                return pathToCheck.equals(pattern) || 
                       pathToCheck.endsWith(pattern) ||
                       pathToCheck.startsWith(pattern + "/") ||
                       pathToCheck.endsWith(pattern + "/");
            }
        });
    }
    */
    
    /*
     * Check if this is an assignment/validation endpoint where loginId represents target user
     *
    private boolean isAssignmentEndpoint(String requestURI) {
        // Strip context path to get just the servlet path
        String servletPath = requestURI;
        if (requestURI.startsWith("/TipQAWeb")) {
            servletPath = requestURI.substring("/TipQAWeb".length());
        }
        
        final String pathToCheck = servletPath;
        
        // Check specific assignment endpoints first
        boolean isSpecificEndpoint = ASSIGNMENT_ENDPOINTS.stream()
            .anyMatch(endpoint -> pathToCheck.endsWith(endpoint));
        
        if (isSpecificEndpoint) {
            return true;
        }
        
        // Check assignment patterns
        boolean isPatternMatch = ASSIGNMENT_PATTERNS.stream()
            .anyMatch(pattern -> pathToCheck.contains(pattern));
        
        return isPatternMatch;
    }
    */
    
    /*
     * Check if this is a DM endpoint that requires intelligent validation
     *
    private boolean isDmEndpointWithIntelligentValidation(String requestURI) {
        return DM_ENDPOINTS_WITH_INTELLIGENT_VALIDATION.stream()
            .anyMatch(endpoint -> requestURI.equals(endpoint));
    }
    */
    
    /*
     * Check if this endpoint was added as a false positive correction
     *
    private boolean isFalsePositiveCorrection(String requestURI) {
        // Strip context path - make final for lambda usage
        final String servletPath = requestURI.startsWith("/TipQAWeb") 
            ? requestURI.substring("/TipQAWeb".length()) 
            : requestURI;
        
        // List of endpoints that were added as false positive corrections
        List<String> falsePositiveCorrections = Arrays.asList(
            "/changeOtherUserPassword",
            "/getLoginIdSupplierAccess", "/getLoginIdProjectAccess", "/getLoginIdSecurityGroupListData",
            "/getLoginIdSecurityGroupListAuditTrailData", "/getLoginIdSupplierAccessAuditTrail", 
            "/getLoginIdProjectAccessAuditTrail", "/checkWhoRespInternal"
        );
        
        return falsePositiveCorrections.stream()
            .anyMatch(correction -> servletPath.endsWith(correction));
    }
    */
    
    /**
     * Extract loginId from request payload (JSON body, form data, or query params)
     */
    private String extractLoginIdFromRequest(HttpServletRequest request) {
        try {
            // First check query parameters
            String loginIdParam = request.getParameter("loginId");
            if (loginIdParam != null && !loginIdParam.trim().isEmpty()) {
                return loginIdParam.trim();
            }
            
            // Then check JSON body for POST/PUT requests
            if ("POST".equalsIgnoreCase(request.getMethod()) || "PUT".equalsIgnoreCase(request.getMethod())) {
                String contentType = request.getContentType();
                if (contentType != null && contentType.contains("application/json")) {
                    return extractLoginIdFromJsonBody(request);
                }
            }
            
            return null;
        } catch (Exception e) {
            analysisLogger.warn("Error extracting loginId from request: {}", e.getMessage());
            return null;
        }
    }
    
    /**
     * Extract loginId from JSON request body
     */
    private String extractLoginIdFromJsonBody(HttpServletRequest request) {
        try {
            // Use MyRequestWrapper if available (handles decryption)
            if (request instanceof MyRequestWrapper) {
                MyRequestWrapper wrapper = (MyRequestWrapper) request;
                String body = wrapper.getBody();
                if (body != null && !body.trim().isEmpty()) {
                    return parseLoginIdFromJson(body);
                }
            } else {
                // Since RequestFilter is disabled, we need to read the body directly
                // We'll use a cached request wrapper to avoid consuming the input stream
                return readJsonBodySafely(request);
            }
            
            return null;
            
        } catch (Exception e) {
            analysisLogger.warn("Error extracting loginId from JSON body: {}", e.getMessage());
            System.out.println("LoginIdValidationFilter: Error extracting loginId from JSON body: " + e.getMessage());
            return null;
        }
    }
    
    /**
     * Safely read JSON body without consuming the input stream for later use
     */
    private String readJsonBodySafely(HttpServletRequest request) {
        try {
            // Create our own cached request wrapper to preserve the body
            CachedBodyHttpServletRequest cachedRequest = new CachedBodyHttpServletRequest(request);
            String body = cachedRequest.getCachedBody();
            System.out.println("LoginIdValidationFilter: Read JSON body: " + body);
            
            if (body != null && !body.trim().isEmpty()) {
                return parseLoginIdFromJson(body);
            }
            
            return null;
            
        } catch (Exception e) {
            System.out.println("LoginIdValidationFilter: Error reading JSON body safely: " + e.getMessage());
            return null;
        }
    }
    
    /**
     * Wrapper to cache request body for multiple reads
     */
    private static class CachedBodyHttpServletRequest extends jakarta.servlet.http.HttpServletRequestWrapper {
        private String cachedBody;
        
        public CachedBodyHttpServletRequest(HttpServletRequest request) throws java.io.IOException {
            super(request);
            
            StringBuilder stringBuilder = new StringBuilder();
            java.io.BufferedReader bufferedReader = null;
            
            try {
                jakarta.servlet.ServletInputStream inputStream = request.getInputStream();
                if (inputStream != null) {
                    bufferedReader = new java.io.BufferedReader(new java.io.InputStreamReader(inputStream, "UTF-8"));
                    char[] charBuffer = new char[128];
                    int bytesRead;
                    while ((bytesRead = bufferedReader.read(charBuffer)) > 0) {
                        stringBuilder.append(charBuffer, 0, bytesRead);
                    }
                }
            } finally {
                if (bufferedReader != null) {
                    bufferedReader.close();
                }
            }
            
            cachedBody = stringBuilder.toString();
        }
        
        public String getCachedBody() {
            return cachedBody;
        }
        
        @Override
        public jakarta.servlet.ServletInputStream getInputStream() throws java.io.IOException {
            final java.io.ByteArrayInputStream byteArrayInputStream = new java.io.ByteArrayInputStream(cachedBody.getBytes("UTF-8"));
            return new jakarta.servlet.ServletInputStream() {
                @Override
                public boolean isFinished() {
                    return byteArrayInputStream.available() == 0;
                }
                
                @Override
                public boolean isReady() {
                    return true;
                }
                
                @Override
                public void setReadListener(jakarta.servlet.ReadListener readListener) {
                    // Not implemented
                }
                
                @Override
                public int read() throws java.io.IOException {
                    return byteArrayInputStream.read();
                }
            };
        }
        
        @Override
        public java.io.BufferedReader getReader() throws java.io.IOException {
            return new java.io.BufferedReader(new java.io.InputStreamReader(this.getInputStream(), "UTF-8"));
        }
    }
    
    /**
     * Parse loginId from JSON string
     */
    private String parseLoginIdFromJson(String jsonBody) {
        try {
            ObjectMapper mapper = new ObjectMapper();
            JsonNode rootNode = mapper.readTree(jsonBody);
            JsonNode loginIdNode = rootNode.get("loginId");
            if (loginIdNode != null && !loginIdNode.isNull()) {
                return loginIdNode.asText();
            }
            return null;
        } catch (Exception e) {
            analysisLogger.warn("Error parsing loginId from JSON: {}", e.getMessage());
            return null;
        }
    }
    
    /**
     * Get loginId from current session
     */
    private String getSessionLoginId(HttpServletRequest request) {
        try {
            // Get directly from session attributes (avoid UserInfo autowiring issues)
            HttpSession session = request.getSession(false);
            if (session != null) {
                String userLogin = (String) session.getAttribute("userLogin");
                if (userLogin != null && !userLogin.trim().isEmpty()) {
                    return userLogin.trim();
                }
            }
            
            return null;
        } catch (Exception e) {
            analysisLogger.warn("Error getting session loginId: {}", e.getMessage());
            return null;
        }
    }
    
    /*
     * Validate loginId match for standard endpoints
     *
    private boolean validateLoginIdMatch(String requestLoginId, String sessionLoginId) {
        if (sessionLoginId == null) {
            // No session loginId means user is not authenticated
            // If request contains loginId, this is suspicious
            return false;
        }
        
        return sessionLoginId.equals(requestLoginId);
    }
    */
    
    /*
     * Intelligent validation for DM endpoints that support both authenticated and unauthenticated access
     *
    private boolean validateDmEndpointAccess(String requestLoginId, String sessionLoginId, HttpServletRequest request) {
        // Case 1: User has session AND request has loginId -> must match
        if (sessionLoginId != null && requestLoginId != null) {
            return sessionLoginId.equals(requestLoginId);
        }
        
        // Case 2: User has session but request has no loginId -> allow (authenticated access)
        if (sessionLoginId != null && requestLoginId == null) {
            return true;
        }
        
        // Case 3: No session but request has loginId -> REJECT (likely impersonation attempt)
        if (sessionLoginId == null && requestLoginId != null) {
            return false;
        }
        
        // Case 4: No session and no loginId in request -> allow (legitimate unauthenticated viewer access)
        return true;
    }
    */
    
    /*
     * Log security violation with comprehensive details
     *
    private void logSecurityViolation(String requestLoginId, String sessionLoginId, String requestURI, 
                                    HttpServletRequest request, String violationType) {
        String clientIP = getClientIpAddress(request);
        String userAgent = request.getHeader("User-Agent");
        String sessionId = request.getSession(false) != null ? request.getSession(false).getId() : "NO_SESSION";
        
        String securityMessage = "SECURITY VIOLATION [" + violationType + "]: Potential session hijacking attempt detected. " +
                   "RequestURI: " + requestURI + ", RequestLoginId: " + requestLoginId + ", SessionLoginId: " + sessionLoginId + 
                   ", ClientIP: " + clientIP + ", UserAgent: " + userAgent + ", SessionId: " + sessionId;
        
        logger.warn(securityMessage);
        System.out.println("=== SECURITY ALERT ===");
        System.out.println(securityMessage);
        System.out.println("======================");
        
        // Additional audit logging could be added here (e.g., to database, SIEM, etc.)
    }
    */
    
    /*
     * Send security error response
     *
    private void sendSecurityError(HttpServletResponse response, String message) throws IOException {
        response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
        response.setContentType("application/json");
        response.getWriter().write("{\"error\": \"" + message + "\", \"code\": \"SECURITY_VIOLATION\"}");
    }
    */
    
    /**
     * Get client IP address, handling proxies and load balancers
     */
    private String getClientIpAddress(HttpServletRequest request) {
        String xForwardedFor = request.getHeader("X-Forwarded-For");
        if (xForwardedFor != null && !xForwardedFor.isEmpty()) {
            return xForwardedFor.split(",")[0].trim();
        }
        
        String xRealIP = request.getHeader("X-Real-IP");
        if (xRealIP != null && !xRealIP.isEmpty()) {
            return xRealIP;
        }
        
        return request.getRemoteAddr();
    }
    
    @Override
    public void destroy() {
        // Cleanup resources if needed
    }
}