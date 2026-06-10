package com.tiptech.tipqaweb.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqaservices.service.UserInfo;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;

import java.io.ByteArrayInputStream;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import org.apache.tika.Tika;
import org.apache.poi.openxml4j.opc.OPCPackage;
import org.apache.poi.openxml4j.exceptions.InvalidFormatException;
import org.apache.poi.xwpf.usermodel.XWPFDocument;
import org.apache.poi.xwpf.extractor.XWPFWordExtractor;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.apache.poi.xslf.usermodel.XMLSlideShow;
import org.apache.poi.xslf.usermodel.XSLFSlide;
import org.apache.poi.xslf.usermodel.XSLFShape;
import org.apache.poi.xslf.usermodel.XSLFTextShape;
import org.apache.poi.hwpf.HWPFDocument;
import org.apache.poi.hwpf.extractor.WordExtractor;
import org.apache.poi.hssf.usermodel.HSSFWorkbook;
import org.apache.poi.hslf.usermodel.HSLFSlideShow;
import org.apache.poi.hslf.usermodel.HSLFSlide;
import org.apache.poi.hslf.usermodel.HSLFShape;
import org.apache.poi.hslf.usermodel.HSLFTextShape;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.DateUtil;

import java.util.zip.ZipInputStream;
import java.util.zip.ZipEntry;
import java.io.ByteArrayOutputStream;
import java.util.regex.Pattern;
import java.util.regex.Matcher;

/**
 * DelaController
 *
 * Controller for handling Dela AI Assistant API requests.
 * This controller implements the Agent-to-Agent (A2A) protocol using JSON-RPC 2.0.
 *
 * The frontend Dela web component makes JSON-RPC 2.0 requests to this controller,
 * which then proxies them to the actual Dela AI service.
 *
 * Endpoints:
 * - GET /sm/dela/.well-known/agent.json - Returns the Agent Card configuration
 * - POST /sm/dela - Handles JSON-RPC 2.0 requests (message/send, message/stream, etc.)
 *
 * @author Ramesh
 * @version 1.0.0
 */
@RestController
public class DelaController {

    private static final Logger logger = LogManager.getLogger(DelaController.class);

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private com.tiptech.dela.service.DelaDocumentIndexingService documentIndexingService;

    @Autowired
    private com.tiptech.dela.repository.DelaSQLiteRepository sqliteRepository;

    @Autowired
    private com.tiptech.dela.service.DelaVectorSearchService vectorSearchService;

    @Autowired
    private com.tiptech.dela.service.DelaPermissionFilterService permissionFilterService;

    // Using AIProviderFactory for multi-provider support (OpenAI/Azure/Bedrock/Anthropic)

    @Autowired
    private com.tiptech.dela.provider.AIProviderFactory aiProviderFactory;

    @Autowired
    private com.tiptech.dela.service.DelaConversationService conversationService;

    @Autowired
    private com.tiptech.dela.parser.ParserRegistry parserRegistry;

    @Autowired
    private com.tiptech.dela.config.DelaConfiguration delaConfiguration;

    @Autowired
    private Tika tika;

    @Autowired
    private com.tiptech.tipqaservices.service.AttachmentsService attachmentsService;

    @Autowired
    private com.tiptech.tipqaservices.service.BusinessUnitService businessUnitService;

    @Autowired
    private com.tiptech.tipqadatamodel.dao.BusinessUnitDAO businessUnitDAO;

    @Autowired
    private com.tiptech.tipqadatamodel.dao.AccessControlDAO accessControlDAO;

    @Autowired
    private com.tiptech.tipqadatamodel.util.ProgramAccess programAccess;

    @Autowired
    private com.tiptech.tipqadatamodel.dao.ProgramDAO programDAO;

    /**
     * Serves the Agent Card at /.well-known/agent.json
     * This is required by the A2A protocol for service discovery.
     *
     * The Agent Card tells the client where to send JSON-RPC requests
     * and what capabilities the agent supports.
     *
     * @return Agent Card JSON object
     */
    @RequestMapping(value = "/sm/dela/.well-known/agent.json", method = RequestMethod.GET, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getAgentCard(HttpServletRequest request) {
        try {
            logger.debug("Agent Card requested by user: {}", userInfo.getLoginId());

            // Build the service endpoint URL dynamically based on the request
            String scheme = request.getScheme();
            String serverName = request.getServerName();
            int serverPort = request.getServerPort();
            String contextPath = request.getContextPath();

            String serviceUrl;
            if ((scheme.equals("http") && serverPort == 80) || (scheme.equals("https") && serverPort == 443)) {
                serviceUrl = String.format("%s://%s%s/sm/dela", scheme, serverName, contextPath);
            } else {
                serviceUrl = String.format("%s://%s:%d%s/sm/dela", scheme, serverName, serverPort, contextPath);
            }

            // Create the Agent Card
            Map<String, Object> agentCard = new HashMap<>();
            agentCard.put("name", "Dela AI Assistant for TIP");
            agentCard.put("description", "Intelligent AI assistant integrated with TIP Quality Assurance system");
            agentCard.put("url", serviceUrl);
            agentCard.put("version", "1.0.0");

            // Capabilities
            Map<String, Object> capabilities = new HashMap<>();
            capabilities.put("streaming", true);
            capabilities.put("pushNotifications", false);
            agentCard.put("capabilities", capabilities);

            logger.debug("Returning Agent Card with service URL: {}", serviceUrl);

            return ResponseEntity.ok(agentCard);

        } catch (Exception e) {
            logger.error("Error generating Agent Card", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse(-32603, "Internal error generating Agent Card", null));
        }
    }

    /**
     * Main endpoint for handling JSON-RPC 2.0 requests from the Dela web component.
     *
     * Supported methods:
     * - message/send: Send a message to the AI assistant
     * - message/stream: Send a message and stream responses back
     * - tasks/get: Get task status
     * - tasks/cancel: Cancel a running task
     * - tasks/resubscribe: Resubscribe to a task's event stream
     *
     * @param requestBody JSON-RPC 2.0 request body
     * @param request HTTP servlet request
     * @param response HTTP servlet response
     * @return JSON-RPC 2.0 response
     */
    @RequestMapping(value = {"/sm/dela", "/sm/dela/**"}, method = RequestMethod.POST, produces = {MediaType.APPLICATION_JSON_VALUE, "text/event-stream"})
    public ResponseEntity<?> handleDelaRequest(
            @RequestBody Map<String, Object> requestBody,
            HttpServletRequest request,
            HttpServletResponse response) {

        // ========================================================================
        // PERFORMANCE TRACKING: Start time for end-to-end request timing
        // ========================================================================
        long requestStartTime = System.currentTimeMillis();
        String requestId = UUID.randomUUID().toString().substring(0, 8);

        try {
            // Validate JSON-RPC request structure
            if (!requestBody.containsKey("jsonrpc") || !requestBody.containsKey("method") || !requestBody.containsKey("id")) {
                return ResponseEntity.badRequest()
                        .body(createErrorResponse(-32600, "Invalid Request: missing required fields", requestBody.get("id")));
            }

            String jsonrpc = (String) requestBody.get("jsonrpc");
            if (!"2.0".equals(jsonrpc)) {
                return ResponseEntity.badRequest()
                        .body(createErrorResponse(-32600, "Invalid Request: jsonrpc must be '2.0'", requestBody.get("id")));
            }

            String method = (String) requestBody.get("method");
            Object params = requestBody.get("params");
            Object id = requestBody.get("id");

            logger.debug("PERF [{}] START - Method: {}, User: {}", requestId, method, userInfo.getLoginId());

            // Route to appropriate handler based on method
            ResponseEntity<?> result;
            switch (method) {
                case "message/send":
                    result = handleMessageSend(params, id, request);
                    logPerformance(requestId, method, requestStartTime);
                    return result;

                case "message/stream":
                    // Special handling for SSE streaming - returns void
                    handleMessageStream(params, id, request, response);
                    logPerformance(requestId, method, requestStartTime);
                    return null; // Response already written

                case "tasks/get":
                    result = handleTaskGet(params, id, request);
                    logPerformance(requestId, method, requestStartTime);
                    return result;

                case "tasks/cancel":
                    result = handleTaskCancel(params, id, request);
                    logPerformance(requestId, method, requestStartTime);
                    return result;

                case "tasks/resubscribe":
                    handleTaskResubscribe(params, id, request, response);
                    logPerformance(requestId, method, requestStartTime);
                    return null;

                case "tasks/pushNotificationConfig/set":
                    result = handleSetPushNotificationConfig(params, id, request);
                    logPerformance(requestId, method, requestStartTime);
                    return result;

                case "tasks/pushNotificationConfig/get":
                    result = handleGetPushNotificationConfig(params, id, request);
                    logPerformance(requestId, method, requestStartTime);
                    return result;

                default:
                    logger.warn("PERF [{}] Unsupported JSON-RPC method: {}", requestId, method);
                    logPerformance(requestId, method, requestStartTime);
                    return ResponseEntity.ok(createErrorResponse(-32601, "Method not found: " + method, id));
            }

        } catch (Exception e) {
            logger.error("PERF [{}] ERROR - Request failed after {}ms: {}",
                    requestId, (System.currentTimeMillis() - requestStartTime), e.getMessage(), e);
            Object id = requestBody != null ? requestBody.get("id") : null;
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse(-32603, "Internal error: " + e.getMessage(), id));
        }
    }

    /**
     * Helper method to log performance metrics for each request
     */
    private void logPerformance(String requestId, String method, long startTime) {
        long duration = System.currentTimeMillis() - startTime;
        logger.debug("PERF [{}] END - Method: {}, Duration: {}ms", requestId, method, duration);
    }

    /**
     * JMW-0001.01/0001.02: Returns true if the logged-in user is supplier or customer restricted
     * and must be denied access to the Dela assistant.
     */
    private boolean isDelaRestrictedUser() {
        return (userInfo.getRestrictSupplier() != null && !userInfo.getRestrictSupplier().trim().isEmpty())
                || (userInfo.getRestrictCustomer() != null && !userInfo.getRestrictCustomer().trim().isEmpty());
    }

    /**
     * Handle message/send JSON-RPC method
     * Sends a message to the AI assistant and returns a response
     */
    private ResponseEntity<?> handleMessageSend(Object params, Object id, HttpServletRequest request) {
        try {
            // JMW-0001.01/0001.02: Block supplier and customer restricted users
            if (isDelaRestrictedUser()) {
                logger.warn("DELA access denied for restricted user: {}", userInfo.getLoginId());
                return ResponseEntity.ok(createErrorResponse(-32603,
                        "Access denied: Dela is not available for this account type.", id));
            }

            // JMW-0001.03/0001.04: Block users with Menu Item Access = 'N' for DELA
            com.tiptech.dela.model.DelaUserContext accessCheckContext = com.tiptech.dela.model.DelaUserContext.builder()
                    .loginId(userInfo.getLoginId())
                    .menuAccessMap(userInfo.getMenuAccessMap())
                    .build();
            if (!permissionFilterService.hasDelaAccess(accessCheckContext)) {
                logger.warn("DELA access denied for user without menu access: {}", userInfo.getLoginId());
                return ResponseEntity.ok(createErrorResponse(-32603,
                        "Access denied: You do not have permission to use the Dela assistant.", id));
            }

            // Extract conversation ID (or create new conversation)
            String conversationIdFromClient = extractConversationId(params);
            String conversationId = conversationService.getOrCreateConversation(
                    userInfo.getLoginId(), conversationIdFromClient);
            logger.debug("Using conversation: {} for user: {}", conversationId, userInfo.getLoginId());

            String userMessage = extractUserMessage(params);

            // Save user message to conversation history
            if (userMessage != null && !userMessage.trim().isEmpty()) {
                conversationService.saveUserMessage(conversationId, userInfo.getLoginId(), userMessage);
            }

            // Auto-generate conversation title from first message if not set
            if (conversationIdFromClient == null && userMessage != null && !userMessage.trim().isEmpty()) {
                conversationService.generateConversationTitle(conversationId, userInfo.getLoginId(), userMessage);
            }

            // Absolute backend base URL so source download links resolve to the backend server
            // regardless of what origin the browser is on (dev vs production).
            String delaBaseUrl = request.getScheme() + "://" + request.getServerName()
                    + (request.getServerPort() != 80 && request.getServerPort() != 443
                        ? ":" + request.getServerPort() : "")
                    + request.getContextPath();

            List<Map<String, Object>> processedDocs = new ArrayList<>();
            StringBuilder responseText = new StringBuilder();
            MessageIntent intent = classifyMessageIntent(userMessage, false);
            logger.debug("User message intent classified as: {}", intent);
            if (userMessage != null && !userMessage.trim().isEmpty()) {

                if (intent == MessageIntent.GENERAL_CHAT || intent == MessageIntent.SYSTEM_HELP) {
                    // General conversation or system help - no document search needed
                    responseText.append(handleChatWithoutDocuments(userMessage, conversationId, intent));

                } else {
                    // DOCUMENT_SEARCH intent - try to answer using documents
                    try {
                        // JMW-0001.08/0001.09: Resolve MBU/CBU allowed BU list.
                        // getListOfCBUAndMBU() returns [currentBU] for standalone, [mbuBU + allowed CBUs]
                        // for MBU users with allowQueryLbuCodeMaint="T", or [cbuBU, mbuBU] for CBU users.
                        // Null guard: getListOfCBUAndMBU() calls consolidatedSecurityGroup.getAllowQueryLbuCodeMaint()
                        // internally — if consolidatedSecurityGroup is null (no SG assigned) it throws NPE.
                        // Fall back to single-BU so the query still works rather than crashing.
                        java.util.List<String> allowedBUs;
                        try {
                            allowedBUs = businessUnitService.getListOfCBUAndMBU();
                        } catch (NullPointerException e) {
                            logger.warn("getListOfCBUAndMBU failed for user {} — null consolidatedSecurityGroup, falling back to single BU",
                                    userInfo.getLoginId());
                            allowedBUs = java.util.Collections.singletonList(userInfo.getBusinessUnit());
                        }
                        boolean multibu = allowedBUs != null && allowedBUs.size() > 1;
                        // Bug 2630314 Failed No 1: capture allowQueryLbuCodeMaint flag so the permission filter
                        // can enforce single-BU when it is 'F', even if allowedBUs was over-populated upstream.
                        boolean allowLocalBuQueryFromMbu = false;
                        try {
                            com.tiptech.tipqadatamodel.dto.AcSecurityGroupDTO csg = userInfo.getConsolidatedSecurityGroup();
                            allowLocalBuQueryFromMbu = csg != null && "T".equals(csg.getAllowQueryLbuCodeMaint());
                        } catch (Exception e) {
                            logger.warn("Failed to read allowQueryLbuCodeMaint for user {} — defaulting to false (single-BU): {}",
                                    userInfo.getLoginId(), e.getMessage());
                        }
                        // When the user has access to more than one BU, pass null to the vector search
                        // so it returns results from all BUs; filterSearchResults() then enforces the list.
                        // Also boost topK to 100 for multi-BU: the DelaVectorSearchService x10 multiplier
                        // only fires when businessUnit != null, so we compensate manually here (DEF-2 fix).
                        String searchBU = multibu ? null : userInfo.getBusinessUnit();
                        int topK = multibu ? 100 : 10;

                        // Step 1: Search for relevant document chunks using ENHANCED search
                        // (includes query preprocessing and question-to-statement rewriting)
                        List<com.tiptech.dela.dto.SearchResult> searchResults = vectorSearchService.searchDocumentsEnhanced(
                                userInfo.getLoginId(),
                                userMessage,
                                topK,
                                searchBU
                        );

                        // JMW-0001.05/0001.06/0001.07: Load project access data for filter
                        com.tiptech.tipqadatamodel.domain.GBusinessUnit buInfo =
                                businessUnitDAO.getGBusinessUnit(userInfo.getBusinessUnit());
                        boolean activateProjAccs = buInfo != null && "T".equals(buInfo.getActivateProjAccs());
                        boolean inclNullProjects  = buInfo != null && "T".equals(buInfo.getInclNullProjects());
                        String projectAccessType = "";
                        java.util.List<String> userProjects = new java.util.ArrayList<>();
                        if (activateProjAccs) {
                            com.tiptech.tipqadatamodel.domain.AcIdsBum userBuInfo =
                                    businessUnitDAO.getAcIdsBum(userInfo.getLoginId(), userInfo.getBusinessUnit());
                            if (userBuInfo != null && userBuInfo.getProjectAccess() != null) {
                                projectAccessType = userBuInfo.getProjectAccess();
                            }
                            // Only load project list when access type is set (0001.06: blank = no enforcement)
                            if (!projectAccessType.isEmpty()) {
                                java.util.List<com.tiptech.tipqadatamodel.dto.ProjectAccessLoginIdDTO> projList =
                                        accessControlDAO.getLoginIdProjectAccess(
                                                userInfo.getLoginId(), userInfo.getBusinessUnit(), allowedBUs);
                                userProjects = projList.stream()
                                        .map(com.tiptech.tipqadatamodel.dto.ProjectAccessLoginIdDTO::getProject)
                                        .collect(java.util.stream.Collectors.toList());
                            }
                        }

                        // JMW-0004: Load program code access control data
                        com.tiptech.tipqadatamodel.domain.GBusinessUnitExt buExt =
                                buInfo != null ? buInfo.getgBusinessUnitExt() : null;
                        boolean programCodeControlEnabled = buExt != null && "T".equals(buExt.getActivateAcByProgCode());
                        String programCodeAccessType = "";
                        java.util.List<String> programCodeList = new java.util.ArrayList<>();
                        if (programCodeControlEnabled) {
                            try {
                                programCodeAccessType = programAccess.getProgramCodeAccess(buInfo, userInfo.getLoginId());
                            } catch (Exception e) {
                                logger.warn("JMW-0004: getProgramCodeAccess failed for user {} — defaulting to no restriction: {}", userInfo.getLoginId(), e.getMessage());
                            }
                            if (!programCodeAccessType.isEmpty()) {
                                programCodeList = programDAO.getProgramCodesByLoginIdAndBU(userInfo.getLoginId(), userInfo.getBusinessUnit());
                            }
                        }

                        // Apply permission filter (BU + dept + dm_status + project + program code rules)
                        if (searchResults != null && !searchResults.isEmpty()) {
                            com.tiptech.dela.model.DelaUserContext userContext = com.tiptech.dela.model.DelaUserContext.builder()
                                    .loginId(userInfo.getLoginId())
                                    .businessUnit(userInfo.getBusinessUnit())
                                    .deptResp(userInfo.getDeptResp())
                                    .allowedBusinessUnits(allowedBUs)
                                    .allowLocalBuQueryFromMbu(allowLocalBuQueryFromMbu)
                                    .menuAccessMap(userInfo.getMenuAccessMap())
                                    .activateProjAccs(activateProjAccs)
                                    .projectAccessType(projectAccessType)
                                    .allowedProjects(userProjects)
                                    .inclNullProjects(inclNullProjects)
                                    .securityGroups(userInfo.getSecurityGroups())
                                    .programCodeControlEnabled(programCodeControlEnabled)
                                    .programCodeAccessType(programCodeAccessType)
                                    .programCodeList(programCodeList)
                                    .build();
                            searchResults = permissionFilterService.filterSearchResults(searchResults, userContext);
                        }

                        if (searchResults != null && !searchResults.isEmpty()) {
                            // Step 2: Build context from search results
                            String context = vectorSearchService.buildContextFromResults(searchResults, 4000);

                            // Step 3: Create RAG prompt with context
                            String systemPrompt = "You are Dela, an AI assistant integrated with TIP Quality Assurance system. " +
                                    "Answer the user's question ONLY using information explicitly present in the provided document context. " +
                                    "If the context contains a relevant answer, cite the document names. " +
                                    "If the context does NOT contain relevant information to answer the question, " +
                                    "respond only with: 'I don't have any relevant information about this topic in the available documents.' " +
                                    "Do NOT list, enumerate, or mention any document names if you cannot answer the question.";

                            String userPrompt = "Context from documents:\n\n" + context + "\n\n" +
                                    "User Question: " + userMessage + "\n\n" +
                                    "Answer strictly from the context above. If unrelated, use only the exact fallback phrase specified.";

                            List<com.tiptech.dela.model.ai.AICompletionRequest.Message> messages = new ArrayList<>();
                            messages.add(new com.tiptech.dela.model.ai.AICompletionRequest.Message("system", systemPrompt));

                            List<com.tiptech.dela.service.DelaConversationService.ConversationMessage> history =
                                    conversationService.getConversationHistory(conversationId, userInfo.getLoginId(), 10);

                            for (com.tiptech.dela.service.DelaConversationService.ConversationMessage msg : history) {
                                if (!"system".equals(msg.getRole())) {
                                    messages.add(new com.tiptech.dela.model.ai.AICompletionRequest.Message(
                                            msg.getRole(), msg.getContent()));
                                }
                            }

                            messages.add(new com.tiptech.dela.model.ai.AICompletionRequest.Message("user", userPrompt));

                            com.tiptech.dela.model.ai.AICompletionRequest aiRequest =
                                    new com.tiptech.dela.model.ai.AICompletionRequest();
                            aiRequest.setUserEmail(userInfo.getLoginId());
                            aiRequest.setMessages(messages);
                            aiRequest.setSessionUuid(conversationId);
                            aiRequest.setCompletionIndex(1);
                            aiRequest.setFeatureTag("dela-rag-chat");
                            aiRequest.setMaxTokens(delaConfiguration.getBedrockMaxTokens());

                            com.tiptech.dela.provider.AIProviderService completionProvider =
                                    aiProviderFactory.getCompletionProvider();
                            com.tiptech.dela.model.ai.AICompletionResponse completionResponse =
                                    completionProvider.getCompletion(aiRequest);

                            if (completionResponse != null && completionResponse.getContent() != null) {

                                String llmContent = completionResponse.getContent();
                                responseText.append(llmContent);

                                if (!isNoAnswerResponse(llmContent)) {
                                    String sources = searchResults.stream()
                                        .filter(r -> r.getDmsn() != null && !r.getDmsn().isEmpty() && !"null".equals(r.getDmsn()))
                                        .collect(java.util.stream.Collectors.toMap(
                                            r -> r.getDmsn(),
                                            r -> r,
                                            (existing, replacement) -> existing,
                                            java.util.LinkedHashMap::new
                                        ))
                                        .values().stream()
                                        .limit(3)
                                        .map(r -> {
                                            String bu = (r.getBusinessUnit() != null && !r.getBusinessUnit().isEmpty())
                                                ? r.getBusinessUnit() : userInfo.getBusinessUnit();
                                            String dmPrefix = "DM" + r.getDmsn() + ": ";
                                            String title = dmPrefix + (r.getDocumentTitle() != null ? r.getDocumentTitle()
                                                : r.getFileName() != null ? r.getFileName()
                                                : r.getDmsn());
                                            return "[" + title + "](" + delaBaseUrl + "/sm/dela/document/download?dmsn="
                                                + r.getDmsn() + "&businessUnit=" + bu + ")";
                                        })
                                        .collect(java.util.stream.Collectors.joining("  \n"));
                                    if (!sources.isEmpty()) {
                                        responseText.append("\n\n---\n**Sources:**  \n").append(sources);
                                    }
                                }
                            } else {
                                responseText.append("I found relevant documents but couldn't generate a response. Please try again.");
                            }

                        } else {
                            responseText.append("I couldn't find any documents in my knowledge base related to your question.\n\n");
                            responseText.append("**Your question:** ").append(userMessage).append("\n\n");
                            responseText.append("Please ensure relevant documents are indexed via DMS batch processing. Contact your administrator for document indexing.");
                        }

                    } catch (Exception e) {
                        logger.error("Error in RAG pipeline", e);
                        responseText.append("I encountered an error while searching my knowledge base: ").append(e.getMessage()).append("\n\n");
                        responseText.append("Please try again. Contact your administrator if documents need to be indexed.");
                    }
                }
            } else {
                if (processedDocs.isEmpty()) {
                    responseText.append("Hello! I'm Dela, your AI assistant integrated with TIP. " +
                            "I can answer questions about your uploaded documents. " +
                            "How can I help you with your quality assurance tasks today?");
                }
            }

            // Save assistant response to conversation history
            String assistantResponse = responseText.toString();
            conversationService.saveAssistantMessage(conversationId, userInfo.getLoginId(), assistantResponse, null);

            Map<String, Object> content = new HashMap<>();
            content.put("type", "text");
            content.put("text", assistantResponse);

            Map<String, Object> result = new HashMap<>();
            result.put("role", "assistant");
            result.put("content", content);
            result.put("conversationId", conversationId);

            logger.debug("Returning response for message/send to user: {} (conversation: {})",
                    userInfo.getLoginId(), conversationId);

            return ResponseEntity.ok(createSuccessResponse(result, id));

        } catch (Exception e) {
            logger.error("Error in handleMessageSend", e);
            return ResponseEntity.ok(createErrorResponse(-32603, "Error processing message: " + e.getMessage(), id));
        }
    }

    /**
     * Handle message/stream JSON-RPC method
     * Streams responses back using Server-Sent Events (SSE)
     * Note: This method writes directly to the response and returns void
     */
    private void handleMessageStream(Object params, Object id, HttpServletRequest request, HttpServletResponse response) {
        String conversationId = null;
        try {
            // JMW-0001.01/0001.02: Block supplier and customer restricted users
            if (isDelaRestrictedUser()) {
                logger.warn("DELA access denied for restricted user (stream): {}", userInfo.getLoginId());
                response.setContentType("application/json");
                response.setCharacterEncoding("UTF-8");
                response.setStatus(HttpServletResponse.SC_OK);
                PrintWriter errorWriter = response.getWriter();
                ObjectMapper mapper = new ObjectMapper();
                errorWriter.write(mapper.writeValueAsString(createErrorResponse(-32603,
                        "Access denied: Dela is not available for this account type.", id)));
                errorWriter.flush();
                return;
            }

            // JMW-0001.03/0001.04: Block users with Menu Item Access = 'N' for DELA
            com.tiptech.dela.model.DelaUserContext accessCheckContext = com.tiptech.dela.model.DelaUserContext.builder()
                    .loginId(userInfo.getLoginId())
                    .menuAccessMap(userInfo.getMenuAccessMap())
                    .build();
            if (!permissionFilterService.hasDelaAccess(accessCheckContext)) {
                logger.warn("DELA access denied for user without menu access (stream): {}", userInfo.getLoginId());
                response.setContentType("application/json");
                response.setCharacterEncoding("UTF-8");
                response.setStatus(HttpServletResponse.SC_OK);
                PrintWriter accessWriter = response.getWriter();
                ObjectMapper accessMapper = new ObjectMapper();
                accessWriter.write(accessMapper.writeValueAsString(createErrorResponse(-32603,
                        "Access denied: You do not have permission to use the Dela assistant.", id)));
                accessWriter.flush();
                return;
            }

            logger.debug("message/stream called for user: {}", userInfo.getLoginId());

            String conversationIdFromClient = extractConversationId(params);
            conversationId = conversationService.getOrCreateConversation(
                    userInfo.getLoginId(), conversationIdFromClient);
            logger.debug("Using conversation: {} for user: {}", conversationId, userInfo.getLoginId());

            // Set SSE headers
            response.setContentType("text/event-stream");
            response.setCharacterEncoding("UTF-8");
            response.setHeader("Cache-Control", "no-cache");
            response.setHeader("Connection", "keep-alive");
            response.setHeader("X-Accel-Buffering", "no"); // Disable nginx buffering if applicable
            response.setStatus(HttpServletResponse.SC_OK);

            PrintWriter writer = response.getWriter();

            String userMessage = extractUserMessage(params);

            // Save user message to conversation history
            if (userMessage != null && !userMessage.trim().isEmpty()) {
                conversationService.saveUserMessage(conversationId, userInfo.getLoginId(), userMessage);
            }

            // Auto-generate conversation title from first message if not set
            if (conversationIdFromClient == null && userMessage != null && !userMessage.trim().isEmpty()) {
                conversationService.generateConversationTitle(conversationId, userInfo.getLoginId(), userMessage);
            }

            // Absolute backend base URL so source download links resolve to the backend server
            // regardless of what origin the browser is on (dev vs production).
            String delaBaseUrl = request.getScheme() + "://" + request.getServerName()
                    + (request.getServerPort() != 80 && request.getServerPort() != 443
                        ? ":" + request.getServerPort() : "")
                    + request.getContextPath();

            List<Map<String, Object>> processedDocs = new ArrayList<>();
            StringBuilder responseText = new StringBuilder();
            MessageIntent intent = classifyMessageIntent(userMessage, false);
            logger.debug("User message intent classified as: {}", intent);
            if (userMessage != null && !userMessage.trim().isEmpty()) {

                if (intent == MessageIntent.GENERAL_CHAT || intent == MessageIntent.SYSTEM_HELP) {
                    // General conversation or system help - no document search needed
                    responseText.append(handleChatWithoutDocuments(userMessage, conversationId, intent));

                } else {
                    // DOCUMENT_SEARCH intent - try to answer using documents
                    try {
                        // JMW-0001.08/0001.09: Resolve MBU/CBU allowed BU list.
                        // getListOfCBUAndMBU() returns [currentBU] for standalone, [mbuBU + allowed CBUs]
                        // for MBU users with allowQueryLbuCodeMaint="T", or [cbuBU, mbuBU] for CBU users.
                        // Null guard: getListOfCBUAndMBU() calls consolidatedSecurityGroup.getAllowQueryLbuCodeMaint()
                        // internally — if consolidatedSecurityGroup is null (no SG assigned) it throws NPE.
                        // Fall back to single-BU so the query still works rather than crashing.
                        java.util.List<String> allowedBUs;
                        try {
                            allowedBUs = businessUnitService.getListOfCBUAndMBU();
                        } catch (NullPointerException e) {
                            logger.warn("getListOfCBUAndMBU failed for user {} — null consolidatedSecurityGroup, falling back to single BU",
                                    userInfo.getLoginId());
                            allowedBUs = java.util.Collections.singletonList(userInfo.getBusinessUnit());
                        }
                        boolean multibu = allowedBUs != null && allowedBUs.size() > 1;
                        // Bug 2630314 Failed No 1: capture allowQueryLbuCodeMaint flag so the permission filter
                        // can enforce single-BU when it is 'F', even if allowedBUs was over-populated upstream.
                        boolean allowLocalBuQueryFromMbu = false;
                        try {
                            com.tiptech.tipqadatamodel.dto.AcSecurityGroupDTO csg = userInfo.getConsolidatedSecurityGroup();
                            allowLocalBuQueryFromMbu = csg != null && "T".equals(csg.getAllowQueryLbuCodeMaint());
                        } catch (Exception e) {
                            logger.warn("Failed to read allowQueryLbuCodeMaint for user {} — defaulting to false (single-BU): {}",
                                    userInfo.getLoginId(), e.getMessage());
                        }
                        // When the user has access to more than one BU, pass null to the vector search
                        // so it returns results from all BUs; filterSearchResults() then enforces the list.
                        // Also boost topK to 100 for multi-BU: the DelaVectorSearchService x10 multiplier
                        // only fires when businessUnit != null, so we compensate manually here (DEF-2 fix).
                        String searchBU = multibu ? null : userInfo.getBusinessUnit();
                        int topK = multibu ? 100 : 10;

                        // Step 1: Search for relevant document chunks using ENHANCED search
                        // (includes query preprocessing and question-to-statement rewriting)
                        List<com.tiptech.dela.dto.SearchResult> searchResults = vectorSearchService.searchDocumentsEnhanced(
                                userInfo.getLoginId(),
                                userMessage,
                                topK,
                                searchBU
                        );

                        // JMW-0001.05/0001.06/0001.07: Load project access data for filter
                        com.tiptech.tipqadatamodel.domain.GBusinessUnit buInfo =
                                businessUnitDAO.getGBusinessUnit(userInfo.getBusinessUnit());
                        boolean activateProjAccs = buInfo != null && "T".equals(buInfo.getActivateProjAccs());
                        boolean inclNullProjects  = buInfo != null && "T".equals(buInfo.getInclNullProjects());
                        String projectAccessType = "";
                        java.util.List<String> userProjects = new java.util.ArrayList<>();
                        if (activateProjAccs) {
                            com.tiptech.tipqadatamodel.domain.AcIdsBum userBuInfo =
                                    businessUnitDAO.getAcIdsBum(userInfo.getLoginId(), userInfo.getBusinessUnit());
                            if (userBuInfo != null && userBuInfo.getProjectAccess() != null) {
                                projectAccessType = userBuInfo.getProjectAccess();
                            }
                            // Only load project list when access type is set (0001.06: blank = no enforcement)
                            if (!projectAccessType.isEmpty()) {
                                java.util.List<com.tiptech.tipqadatamodel.dto.ProjectAccessLoginIdDTO> projList =
                                        accessControlDAO.getLoginIdProjectAccess(
                                                userInfo.getLoginId(), userInfo.getBusinessUnit(), allowedBUs);
                                userProjects = projList.stream()
                                        .map(com.tiptech.tipqadatamodel.dto.ProjectAccessLoginIdDTO::getProject)
                                        .collect(java.util.stream.Collectors.toList());
                            }
                        }

                        // JMW-0004: Load program code access control data
                        com.tiptech.tipqadatamodel.domain.GBusinessUnitExt buExt =
                                buInfo != null ? buInfo.getgBusinessUnitExt() : null;
                        boolean programCodeControlEnabled = buExt != null && "T".equals(buExt.getActivateAcByProgCode());
                        String programCodeAccessType = "";
                        java.util.List<String> programCodeList = new java.util.ArrayList<>();
                        if (programCodeControlEnabled) {
                            try {
                                programCodeAccessType = programAccess.getProgramCodeAccess(buInfo, userInfo.getLoginId());
                            } catch (Exception e) {
                                logger.warn("JMW-0004: getProgramCodeAccess failed for user {} — defaulting to no restriction: {}", userInfo.getLoginId(), e.getMessage());
                            }
                            if (!programCodeAccessType.isEmpty()) {
                                programCodeList = programDAO.getProgramCodesByLoginIdAndBU(userInfo.getLoginId(), userInfo.getBusinessUnit());
                            }
                        }

                        // Apply permission filter (BU + dept + dm_status + project + program code rules)
                        if (searchResults != null && !searchResults.isEmpty()) {
                            com.tiptech.dela.model.DelaUserContext userContext = com.tiptech.dela.model.DelaUserContext.builder()
                                    .loginId(userInfo.getLoginId())
                                    .businessUnit(userInfo.getBusinessUnit())
                                    .deptResp(userInfo.getDeptResp())
                                    .allowedBusinessUnits(allowedBUs)
                                    .allowLocalBuQueryFromMbu(allowLocalBuQueryFromMbu)
                                    .menuAccessMap(userInfo.getMenuAccessMap())
                                    .activateProjAccs(activateProjAccs)
                                    .projectAccessType(projectAccessType)
                                    .allowedProjects(userProjects)
                                    .inclNullProjects(inclNullProjects)
                                    .securityGroups(userInfo.getSecurityGroups())
                                    .programCodeControlEnabled(programCodeControlEnabled)
                                    .programCodeAccessType(programCodeAccessType)
                                    .programCodeList(programCodeList)
                                    .build();
                            searchResults = permissionFilterService.filterSearchResults(searchResults, userContext);
                        }

                        if (searchResults != null && !searchResults.isEmpty()) {
                            // Step 2: Build context from search results
                            String context = vectorSearchService.buildContextFromResults(searchResults, 4000);

                            // Step 3: Create RAG prompt with context
                            String systemPrompt = "You are Dela, an AI assistant integrated with TIP Quality Assurance system. " +
                                    "Answer the user's question ONLY using information explicitly present in the provided document context. " +
                                    "If the context contains a relevant answer, cite the document names. " +
                                    "If the context does NOT contain relevant information to answer the question, " +
                                    "respond only with: 'I don't have any relevant information about this topic in the available documents.' " +
                                    "Do NOT list, enumerate, or mention any document names if you cannot answer the question.";

                            String userPrompt = "Context from documents:\n\n" + context + "\n\n" +
                                    "User Question: " + userMessage + "\n\n" +
                                    "Answer strictly from the context above. If unrelated, use only the exact fallback phrase specified.";

                            List<com.tiptech.dela.model.ai.AICompletionRequest.Message> messages = new ArrayList<>();
                            messages.add(new com.tiptech.dela.model.ai.AICompletionRequest.Message("system", systemPrompt));

                            List<com.tiptech.dela.service.DelaConversationService.ConversationMessage> history =
                                    conversationService.getConversationHistory(conversationId, userInfo.getLoginId(), 10);

                            for (com.tiptech.dela.service.DelaConversationService.ConversationMessage msg : history) {
                                if (!"system".equals(msg.getRole())) {
                                    messages.add(new com.tiptech.dela.model.ai.AICompletionRequest.Message(
                                            msg.getRole(), msg.getContent()));
                                }
                            }

                            messages.add(new com.tiptech.dela.model.ai.AICompletionRequest.Message("user", userPrompt));

                            com.tiptech.dela.model.ai.AICompletionRequest aiRequest =
                                    new com.tiptech.dela.model.ai.AICompletionRequest();
                            aiRequest.setUserEmail(userInfo.getLoginId());
                            aiRequest.setMessages(messages);
                            aiRequest.setSessionUuid(conversationId);
                            aiRequest.setCompletionIndex(1);
                            aiRequest.setFeatureTag("dela-rag-chat");
                            aiRequest.setMaxTokens(delaConfiguration.getBedrockMaxTokens());

                            com.tiptech.dela.provider.AIProviderService completionProvider =
                                    aiProviderFactory.getCompletionProvider();
                            com.tiptech.dela.model.ai.AICompletionResponse completionResponse =
                                    completionProvider.getCompletion(aiRequest);

                            if (completionResponse != null && completionResponse.getContent() != null) {

                                String llmContent = completionResponse.getContent();
                                responseText.append(llmContent);

                                if (!isNoAnswerResponse(llmContent)) {
                                    String sources = searchResults.stream()
                                        .filter(r -> r.getDmsn() != null && !r.getDmsn().isEmpty() && !"null".equals(r.getDmsn()))
                                        .collect(java.util.stream.Collectors.toMap(
                                            r -> r.getDmsn(),
                                            r -> r,
                                            (existing, replacement) -> existing,
                                            java.util.LinkedHashMap::new
                                        ))
                                        .values().stream()
                                        .limit(3)
                                        .map(r -> {
                                            String bu = (r.getBusinessUnit() != null && !r.getBusinessUnit().isEmpty())
                                                ? r.getBusinessUnit() : userInfo.getBusinessUnit();
                                            String dmPrefix = "DM" + r.getDmsn() + ": ";
                                            String title = dmPrefix + (r.getDocumentTitle() != null ? r.getDocumentTitle()
                                                : r.getFileName() != null ? r.getFileName()
                                                : r.getDmsn());
                                            return "[" + title + "](" + delaBaseUrl + "/sm/dela/document/download?dmsn="
                                                + r.getDmsn() + "&businessUnit=" + bu + ")";
                                        })
                                        .collect(java.util.stream.Collectors.joining("  \n"));
                                    if (!sources.isEmpty()) {
                                        responseText.append("\n\n---\n**Sources:**  \n").append(sources);
                                    }
                                }
                            } else {
                                responseText.append("I found relevant documents but couldn't generate a response. Please try again.");
                            }

                        } else {
                            // No relevant documents found
                            responseText.append("I couldn't find any documents in my knowledge base related to your question.\n\n");
                            responseText.append("**Your question:** ").append(userMessage).append("\n\n");
                            // CHANGED: Direct users to DMS indexing instead of upload (Feb 2026)
                            responseText.append("Please ensure relevant documents are indexed via DMS batch processing. Contact your administrator for document indexing.");
                        }

                    } catch (Exception e) {
                        logger.error("Error in RAG pipeline (stream)", e);
                        responseText.append("I encountered an error while searching my knowledge base: ").append(e.getMessage()).append("\n\n");
                        // CHANGED: Updated error message (Feb 2026)
                        responseText.append("Please try again. Contact your administrator if documents need to be indexed.");
                    }
                } // end DOCUMENT_SEARCH intent
            } else {
                // No user message provided (only document upload)
                if (processedDocs.isEmpty()) {
                    responseText.append("Hello! I'm Dela, your AI assistant integrated with TIP. " +
                            "I can answer questions about your uploaded documents. " +
                            "How can I help you with your quality assurance tasks today?");
                }
            }

            // Save assistant response to conversation history
            String assistantResponse = responseText.toString();
            conversationService.saveAssistantMessage(conversationId, userInfo.getLoginId(), assistantResponse, null);

            // Create message parts for A2A status-update protocol
            Map<String, Object> textPart = new HashMap<>();
            textPart.put("kind", "text");
            textPart.put("text", assistantResponse);

            java.util.List<Map<String, Object>> parts = new java.util.ArrayList<>();
            parts.add(textPart);

            // Create message object
            Map<String, Object> message = new HashMap<>();
            message.put("messageId", java.util.UUID.randomUUID().toString());
            message.put("role", "assistant");
            message.put("parts", parts);

            // Create status object
            Map<String, Object> status = new HashMap<>();
            status.put("state", "completed");
            status.put("message", message);

            // Create the result according to A2A protocol for status-update
            Map<String, Object> result = new HashMap<>();
            result.put("kind", "status-update");
            result.put("status", status);
            result.put("final", true);
            result.put("conversationId", conversationId);  // Include conversation ID in response

            // Create the full JSON-RPC response
            Map<String, Object> jsonRpcResponse = createSuccessResponse(result, id);

            // Convert to JSON and send as SSE event
            ObjectMapper mapper = new ObjectMapper();
            String jsonData = mapper.writeValueAsString(jsonRpcResponse);

            logger.debug("SSE Response JSON: {}", jsonData);

            // Write SSE formatted data
            // Format: "data: <json>\n\n" where \n\n signals end of event
            String sseData = "data: " + jsonData + "\n\n";
            writer.write(sseData);
            writer.flush();

            logger.info("SSE stream sent successfully to user: {} (processed {} documents, length: {} bytes)",
                    userInfo.getLoginId(), processedDocs.size(), sseData.length());

            // Close the writer to signal end of stream
            writer.close();

        } catch (Exception e) {
            logger.error("Error in handleMessageStream", e);
            try {
                // If we haven't written to response yet, send error
                if (!response.isCommitted()) {
                    response.setContentType("application/json");
                    response.setStatus(HttpServletResponse.SC_OK);
                    PrintWriter writer = response.getWriter();
                    ObjectMapper mapper = new ObjectMapper();
                    String errorJson = mapper.writeValueAsString(createErrorResponse(-32603, "Error setting up stream: " + e.getMessage(), id));
                    writer.write(errorJson);
                    writer.flush();
                    writer.close();
                }
            } catch (Exception ex) {
                logger.error("Error sending error response", ex);
            }
        }
    }

    /**
     * Handle tasks/get JSON-RPC method
     * Retrieves task status and history
     */
    private ResponseEntity<?> handleTaskGet(Object params, Object id, HttpServletRequest request) {
        try {
            // Pending A2A protocol integration: requires a persistent task store
            // keyed by task ID, populated when tasks/send creates an async task.
            logger.warn("tasks/get called but not yet implemented");
            return ResponseEntity.ok(createErrorResponse(-32601, "Task retrieval not yet implemented", id));

        } catch (Exception e) {
            logger.error("Error in handleTaskGet", e);
            return ResponseEntity.ok(createErrorResponse(-32603, "Error retrieving task: " + e.getMessage(), id));
        }
    }

    /**
     * Handle tasks/cancel JSON-RPC method
     * Cancels a running task
     */
    private ResponseEntity<?> handleTaskCancel(Object params, Object id, HttpServletRequest request) {
        try {
            // Pending A2A protocol integration: requires signalling the running task
            // thread/future identified by task ID from the persistent task store.
            logger.warn("tasks/cancel called but not yet implemented");
            return ResponseEntity.ok(createErrorResponse(-32601, "Task cancellation not yet implemented", id));

        } catch (Exception e) {
            logger.error("Error in handleTaskCancel", e);
            return ResponseEntity.ok(createErrorResponse(-32603, "Error cancelling task: " + e.getMessage(), id));
        }
    }

    /**
     * Handle tasks/resubscribe JSON-RPC method
     * Resubscribes to a task's event stream
     */
    private ResponseEntity<?> handleTaskResubscribe(Object params, Object id, HttpServletRequest request, HttpServletResponse response) {
        try {
            // Pending A2A protocol integration: requires reopening an SSE stream
            // for an existing task ID and replaying any missed events from the task store.
            logger.warn("tasks/resubscribe called but not yet implemented");
            return ResponseEntity.ok(createErrorResponse(-32601, "Task resubscription not yet implemented", id));

        } catch (Exception e) {
            logger.error("Error in handleTaskResubscribe", e);
            return ResponseEntity.ok(createErrorResponse(-32603, "Error resubscribing to task: " + e.getMessage(), id));
        }
    }

    // ============================================================
    // Configuration Endpoints - AI Agent Setup
    // ============================================================

    /**
     * Configuration endpoint to test AI Agent connection
     * POST /sm/dela/config/test-connection
     *
     * Supports two modes:
     * 1. Embedding test - provide endpoint, apiKey, embeddingModel
     * 2. Completion test - provide endpoint, apiKey, completionModel
     *
     * Request body for embedding test:
     * {
     *   "endpoint": "https://api.anthropic.com/v1",
     *   "apiKey": "sk-ant-...",
     *   "embeddingModel": "text-embedding-3-large",
     *   "rateLimit": 100
     * }
     *
     * Request body for completion test:
     * {
     *   "endpoint": "https://api.anthropic.com/v1",
     *   "apiKey": "sk-ant-...",
     *   "completionModel": "claude-3-5-sonnet-20241022",
     *   "temperature": 1.0,
     *   "maxTokens": 4096
     * }
     *
     * Response:
     * {
     *   "success": true,
     *   "message": "Connection successful. Endpoint is responding correctly.",
     *   "latencyMs": 234
     * }
     */
    @RequestMapping(value = "/sm/dela/config/test-connection", method = RequestMethod.POST, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> testConnection(@RequestBody Map<String, Object> requestBody, HttpServletRequest request) {
        long startTime = System.currentTimeMillis();

        try {
            // Get login ID from session directly to avoid session recreation issues with session-scoped beans
            String loginId = "unknown";
            try {
                jakarta.servlet.http.HttpSession session = request.getSession(false);
                if (session != null) {
                    Object userLogin = session.getAttribute("userLogin");
                    if (userLogin != null) {
                        loginId = userLogin.toString();
                    }
                }
            } catch (Exception e) {
                logger.warn("Could not retrieve login ID from session: {}", e.getMessage());
            }

            logger.info("Test connection requested by user: {}", loginId);

            // Extract configuration from request
            String endpoint = (String) requestBody.get("endpoint");
            String apiKey = (String) requestBody.get("apiKey");
            String embeddingModel = (String) requestBody.get("embeddingModel");
            String completionModel = (String) requestBody.get("completionModel");

            // Optional parameters
            Object maxTokensObj = requestBody.get("maxTokens");
            Object rateLimitObj = requestBody.get("rateLimit");

            // Validate required fields
            if (endpoint == null || endpoint.trim().isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(Map.of("success", false, "message", "Endpoint URL is required"));
            }
            if (apiKey == null || apiKey.trim().isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(Map.of("success", false, "message", "API Key is required"));
            }

            Map<String, Object> result = new HashMap<>();

            try {
                // Determine test type based on which model is provided
                boolean isEmbeddingTest = embeddingModel != null && !embeddingModel.trim().isEmpty();
                boolean isCompletionTest = completionModel != null && !completionModel.trim().isEmpty();

                if (!isEmbeddingTest && !isCompletionTest) {
                    return ResponseEntity.badRequest()
                            .body(Map.of("success", false, "message", "Either embeddingModel or completionModel must be provided"));
                }

                AIResponseValidator.ValidationResult testResult = null;
                String errorDetail = "";

                if (isEmbeddingTest) {
                    logger.info("Testing embedding endpoint: {} with model: {}", endpoint, embeddingModel);
                    try {
                        testResult = testEmbeddingEndpointWithActualCall(endpoint, apiKey, embeddingModel);
                    } catch (Exception e) {
                        errorDetail = e.getMessage();
                        logger.error("Embedding test failed: {}", errorDetail);
                    }
                } else if (isCompletionTest) {
                    logger.info("Testing completion endpoint: {} with model: {}", endpoint, completionModel);
                    Long maxTokens = maxTokensObj != null ? ((Number) maxTokensObj).longValue() : 100L;
                    try {
                        testResult = testCompletionEndpointWithActualCall(endpoint, apiKey, completionModel, maxTokens);
                    } catch (Exception e) {
                        errorDetail = e.getMessage();
                        logger.error("Completion test failed: {}", errorDetail);
                    }
                }

                long latencyMs = System.currentTimeMillis() - startTime;

                if (!errorDetail.isEmpty()) {
                    // Exception thrown: HTTP error, network failure, or Stage 1 error detected
                    result.put("success", false);
                    result.put("message", errorDetail);
                    result.put("latencyMs", latencyMs);
                } else if (testResult != null && testResult.getStatus() == AIResponseValidator.ValidationStatus.CONFIRMED_SUCCESS) {
                    // Stage 2 Tier 1: known provider schema matched — data verified
                    result.put("success", true);
                    result.put("message", testResult.getMessage());
                    result.put("latencyMs", latencyMs);
                } else if (testResult != null && testResult.getStatus() == AIResponseValidator.ValidationStatus.UNVERIFIED_SUCCESS) {
                    // Stage 2 Tier 2: no error detected but format unrecognized — warn user
                    result.put("success", true);
                    result.put("warning", true);
                    result.put("message", testResult.getMessage());
                    result.put("latencyMs", latencyMs);
                } else {
                    // Stage 2 Tier 3: response received but no usable data found
                    result.put("success", false);
                    result.put("message", testResult != null ? testResult.getMessage() :
                            "Connection failed. The endpoint is unreachable or the API key is invalid.");
                    result.put("latencyMs", latencyMs);
                }

                logger.info("Connection test completed for user {}: status={}, latency={}ms",
                        loginId, testResult != null ? testResult.getStatus() : "FAILED", latencyMs);

                return ResponseEntity.ok(result);

            } catch (Exception e) {
                logger.error("Error during connection test", e);
                long latencyMs = System.currentTimeMillis() - startTime;
                result.put("success", false);
                result.put("message", "Connection test failed: " + e.getMessage());
                result.put("latencyMs", latencyMs);
                return ResponseEntity.ok(result);
            }

        } catch (Exception e) {
            logger.error("Error in testConnection endpoint", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("success", false, "message", "Internal error: " + e.getMessage()));
        }
    }

    /**
     * Converts an HttpClientErrorException into a clean, user-readable message.
     * Strips the raw "HTTP 4xx:" prefix, parses the JSON body for the real reason,
     * and returns a sentence the user can act on directly.
     */
    private String buildHttpErrorMessage(org.springframework.web.client.HttpStatusCodeException e, String providerName) {
        int status = e.getStatusCode().value();
        String rawBody = e.getResponseBodyAsString();

        // Try to extract a human-readable message from the JSON response body
        String extractedMessage = null;
        try {
            // Handles both {"Message":"..."} (Bedrock) and {"message":"..."} (OpenAI / generic)
            com.fasterxml.jackson.databind.ObjectMapper mapper = new com.fasterxml.jackson.databind.ObjectMapper();
            @SuppressWarnings("unchecked")
            Map<String, Object> bodyMap = mapper.readValue(rawBody, Map.class);
            for (String key : new String[]{"Message", "message", "error_description", "error"}) {
                Object val = bodyMap.get(key);
                if (val instanceof String && !((String) val).isEmpty()) {
                    extractedMessage = (String) val;
                    break;
                }
                // OpenAI wraps error: { "error": { "message": "..." } }
                if (val instanceof Map) {
                    Object nested = ((Map<?, ?>) val).get("message");
                    if (nested instanceof String && !((String) nested).isEmpty()) {
                        extractedMessage = (String) nested;
                        break;
                    }
                }
            }
        } catch (Exception ignored) {
            // Body is not JSON — fall through to status-based message
        }

        // Build clean message based on HTTP status
        switch (status) {
            // ── 4xx Client Errors ──────────────────────────────────────────────────
            case 400:
                if (extractedMessage != null) {
                    return providerName + ": Bad request — " + extractedMessage;
                }
                return providerName + ": Bad request (400). Check your model name and request parameters.";
            case 401:
                return providerName + ": Authentication failed (401). Your API Key is invalid or not recognized. Please check your credentials.";
            case 402:
                return providerName + ": Payment required (402). Your account quota may be exhausted or billing is not active.";
            case 403:
                if (extractedMessage != null) {
                    return providerName + ": " + extractedMessage + " Please generate a new token from your provider console.";
                }
                return providerName + ": Access denied (403). Your API Key may be expired or lack the required permissions.";
            case 404:
                return providerName + ": Endpoint not found (404). Check that the URL and model name are correct.";
            case 408:
                return providerName + ": Request timed out (408). The provider took too long to respond — try again.";
            case 413:
                return providerName + ": Request too large (413). Reduce the input size or max tokens value.";
            case 422:
                if (extractedMessage != null) {
                    return providerName + ": Invalid request (422) — " + extractedMessage;
                }
                return providerName + ": Unprocessable request (422). Check your model name and configuration values.";
            case 429:
                return providerName + ": Rate limit exceeded (429). Too many requests — wait a moment and try again.";
            // ── 5xx Server Errors ──────────────────────────────────────────────────
            case 500:
                if (extractedMessage != null) {
                    return providerName + ": Internal server error (500) — " + extractedMessage;
                }
                return providerName + ": Internal server error (500). The AI provider encountered an unexpected error — try again.";
            case 502:
                return providerName + ": Bad gateway (502). A proxy or load balancer between the client and the provider returned an error — try again.";
            case 503:
                return providerName + ": Service unavailable (503). The AI provider is temporarily down — wait a moment and try again.";
            case 504:
                return providerName + ": Gateway timeout (504). The request took too long — check your network or try again.";
            case 529:
                return providerName + ": Service overloaded (529). The AI provider is under heavy load — wait a moment and try again.";
            default:
                if (extractedMessage != null) {
                    return providerName + ": " + extractedMessage + " (HTTP " + status + ")";
                }
                return providerName + ": Request failed with HTTP status " + status + ". Check your configuration and try again.";
        }
    }

    /**
     * Helper method to test embedding endpoint with actual API call
     * Supports multiple AI providers: OpenAI, Azure OpenAI, Anthropic (via Voyage AI for embeddings)
     */
    private AIResponseValidator.ValidationResult testEmbeddingEndpointWithActualCall(String endpoint, String apiKey, String embeddingModel) {
        // Detect provider type from endpoint URL
        boolean isAzure     = endpoint.contains("azure.com") || endpoint.contains("/openai/deployments/");
        boolean isOpenAI    = endpoint.contains("api.openai.com");
        boolean isAnthropic = endpoint.contains("api.anthropic.com");
        boolean isBedrock   = endpoint.contains("bedrock-runtime") || endpoint.contains("amazonaws.com");

        // Derive a human-readable provider name from the endpoint URL.
        // This is passed into the validator so error messages always name the right platform.
        String providerName;
        if      (isAzure)     providerName = "Azure OpenAI";
        else if (isOpenAI)    providerName = "OpenAI";
        else if (isAnthropic) providerName = "Anthropic";
        else if (isBedrock)   providerName = "AWS Bedrock";
        else                  providerName = "the AI provider";

        try {

            // Validate provider supports embeddings
            if (isAnthropic) {
                throw new RuntimeException("Anthropic does not support embedding operations. Anthropic only provides completion/chat models. Please use a different provider (OpenAI, Azure OpenAI, etc.) for embeddings.");
            }

            // Configure RestTemplate with timeouts
            org.springframework.http.client.SimpleClientHttpRequestFactory requestFactory =
                    new org.springframework.http.client.SimpleClientHttpRequestFactory();
            requestFactory.setConnectTimeout(10000); // 10 seconds
            requestFactory.setReadTimeout(30000);    // 30 seconds
            RestTemplate restTemplate = new RestTemplate(requestFactory);

            String embeddingUrl;
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            // Explicitly restrict Accept to application/json — required by AWS Bedrock invoke endpoint
            // (Spring RestTemplate defaults include */* which Bedrock rejects with 400)
            headers.setAccept(java.util.Collections.singletonList(MediaType.APPLICATION_JSON));

            // Build request based on provider type
            if (isAzure) {
                // Azure OpenAI format: {endpoint}/openai/deployments/{model}/embeddings?api-version=2024-02-15-preview
                if (!endpoint.endsWith("/")) {
                    endpoint = endpoint + "/";
                }
                embeddingUrl = endpoint + "openai/deployments/" + embeddingModel + "/embeddings?api-version=2024-02-15-preview";
                headers.set("api-key", apiKey);
                logger.info("Testing Azure OpenAI embedding endpoint: {}", embeddingUrl);
            } else if (isOpenAI) {
                // OpenAI format: {endpoint}/embeddings with Bearer auth
                // Check if endpoint already includes the full path
                if (endpoint.endsWith("/embeddings")) {
                    embeddingUrl = endpoint;
                } else if (endpoint.endsWith("/")) {
                    embeddingUrl = endpoint + "embeddings";
                } else {
                    embeddingUrl = endpoint + "/embeddings";
                }
                headers.set("Authorization", "Bearer " + apiKey);
                logger.info("Testing OpenAI embedding endpoint: {}", embeddingUrl);
            } else if (isBedrock) {
                // AWS Bedrock format: {endpoint}/model/{modelId}/invoke
                // Model ID may need :0 version suffix (e.g. amazon.titan-embed-text-v2 → amazon.titan-embed-text-v2:0)
                String baseUrl = endpoint.endsWith("/") ? endpoint.substring(0, endpoint.length() - 1) : endpoint;
                String bedrockModelId = embeddingModel;
                // Append :0 if no version suffix present and model is not already versioned
                if (!bedrockModelId.contains(":")) {
                    bedrockModelId = bedrockModelId + ":0";
                }
                embeddingUrl = baseUrl + "/model/" + bedrockModelId + "/invoke";
                headers.set("Authorization", "Bearer " + apiKey);
                logger.info("Testing AWS Bedrock embedding endpoint: {}", embeddingUrl);
            } else {
                // Generic format - try OpenAI style first
                // Check if endpoint already includes the full path
                if (endpoint.endsWith("/embeddings")) {
                    embeddingUrl = endpoint;
                } else if (endpoint.endsWith("/")) {
                    embeddingUrl = endpoint + "embeddings";
                } else {
                    embeddingUrl = endpoint + "/embeddings";
                }
                headers.set("Authorization", "Bearer " + apiKey);
                logger.info("Testing generic embedding endpoint: {}", embeddingUrl);
            }

            // Build request body — format differs per provider
            Map<String, Object> requestBody = new HashMap<>();
            if (isBedrock) {
                // Bedrock Titan format: {"inputText": "..."}
                // Bedrock Cohere format: {"texts": ["..."], "input_type": "search_query"}
                if (embeddingModel.toLowerCase().contains("cohere")) {
                    requestBody.put("texts", java.util.Collections.singletonList("test"));
                    requestBody.put("input_type", "search_query");
                } else {
                    // Titan (default for Bedrock)
                    requestBody.put("inputText", "test");
                }
            } else {
                // OpenAI / Azure / Generic format
                requestBody.put("input", "test");
                requestBody.put("model", embeddingModel);
            }

            HttpEntity<Map<String, Object>> request = new HttpEntity<>(requestBody, headers);

            // Make API call
            ResponseEntity<Map> response = restTemplate.postForEntity(embeddingUrl, request, Map.class);

            // Stage 1: Universal error detection — catches errors hidden inside HTTP 200 bodies
            // (e.g. AWS Bedrock Coral errors, expired tokens returned as 200).
            // providerName is passed so every error message names the correct platform.
            String detectedError = AIResponseValidator.detectError(response.getBody(), providerName);
            if (detectedError != null) {
                logger.error("Embedding test - error detected in response body: {}", detectedError);
                throw new RuntimeException(detectedError);
            }

            // Stage 2: Confirm the response actually contains embedding data
            AIResponseValidator.ValidationResult validationResult = AIResponseValidator.validateEmbedding(response.getBody());
            logger.info("Embedding endpoint test result: {} - {}", validationResult.getStatus(), validationResult.getMessage());
            return validationResult;

        } catch (org.springframework.web.client.HttpClientErrorException e) {
            logger.error("Embedding endpoint test failed with HTTP error: {} - {}", e.getStatusCode(), e.getResponseBodyAsString());
            throw new RuntimeException(buildHttpErrorMessage(e, providerName));
        } catch (org.springframework.web.client.HttpServerErrorException e) {
            logger.error("Embedding endpoint test failed with HTTP server error: {} - {}", e.getStatusCode(), e.getResponseBodyAsString());
            throw new RuntimeException(buildHttpErrorMessage(e, providerName));
        } catch (Exception e) {
            logger.error("Embedding endpoint test failed: {}", e.getMessage());
            throw new RuntimeException(e.getMessage());
        }
    }

    /**
     * Helper method to test completion endpoint with actual API call
     * Supports multiple AI providers: OpenAI, Azure OpenAI, Anthropic
     */
    private AIResponseValidator.ValidationResult testCompletionEndpointWithActualCall(String endpoint, String apiKey, String completionModel,
                                                                                      Long maxTokens) {
        // Detect provider type from endpoint URL
        boolean isAzure     = endpoint.contains("azure.com") || endpoint.contains("/openai/deployments/");
        boolean isOpenAI    = endpoint.contains("api.openai.com");
        boolean isAnthropic = endpoint.contains("api.anthropic.com");
        boolean isBedrock   = endpoint.contains("bedrock-runtime") || endpoint.contains("amazonaws.com");

        // Derive a human-readable provider name from the endpoint URL.
        // This is passed into the validator so error messages always name the right platform.
        String providerName;
        if      (isAzure)     providerName = "Azure OpenAI";
        else if (isOpenAI)    providerName = "OpenAI";
        else if (isAnthropic) providerName = "Anthropic";
        else if (isBedrock)   providerName = "AWS Bedrock";
        else                  providerName = "the AI provider";

        try {
            // Configure RestTemplate with timeouts
            org.springframework.http.client.SimpleClientHttpRequestFactory requestFactory =
                    new org.springframework.http.client.SimpleClientHttpRequestFactory();
            requestFactory.setConnectTimeout(10000); // 10 seconds
            requestFactory.setReadTimeout(30000);    // 30 seconds
            RestTemplate restTemplate = new RestTemplate(requestFactory);

            String completionUrl;
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            // Explicitly restrict Accept to application/json — required by AWS Bedrock invoke endpoint
            // (Spring RestTemplate defaults include */* which Bedrock rejects with 400)
            headers.setAccept(java.util.Collections.singletonList(MediaType.APPLICATION_JSON));
            Map<String, Object> requestBody = new HashMap<>();

            // Build request based on provider type
            if (isAzure) {
                // Azure OpenAI format: {endpoint}/openai/deployments/{model}/chat/completions?api-version=2024-02-15-preview
                if (!endpoint.endsWith("/")) {
                    endpoint = endpoint + "/";
                }
                completionUrl = endpoint + "openai/deployments/" + completionModel + "/chat/completions?api-version=2024-02-15-preview";
                headers.set("api-key", apiKey);

                // Azure uses OpenAI message format
                List<Map<String, String>> messages = new ArrayList<>();
                Map<String, String> message = new HashMap<>();
                message.put("role", "user");
                message.put("content", "test");
                messages.add(message);
                requestBody.put("messages", messages);
                requestBody.put("max_tokens", maxTokens != null ? maxTokens : 10);
                logger.info("Testing Azure OpenAI completion endpoint: {}", completionUrl);

            } else if (isOpenAI) {
                // OpenAI format: {endpoint}/chat/completions with Bearer auth
                // Check if endpoint already includes the full path
                if (endpoint.endsWith("/chat/completions")) {
                    completionUrl = endpoint;
                } else if (endpoint.endsWith("/")) {
                    completionUrl = endpoint + "chat/completions";
                } else {
                    completionUrl = endpoint + "/chat/completions";
                }
                headers.set("Authorization", "Bearer " + apiKey);

                List<Map<String, String>> messages = new ArrayList<>();
                Map<String, String> message = new HashMap<>();
                message.put("role", "user");
                message.put("content", "test");
                messages.add(message);
                requestBody.put("messages", messages);
                requestBody.put("model", completionModel);
                requestBody.put("max_tokens", maxTokens != null ? maxTokens : 10);
                logger.info("Testing OpenAI completion endpoint: {}", completionUrl);

            } else if (isAnthropic) {
                // Anthropic format: {endpoint}/messages
                // Check if endpoint already includes the full path
                if (endpoint.endsWith("/messages")) {
                    completionUrl = endpoint;
                } else if (endpoint.endsWith("/")) {
                    completionUrl = endpoint + "messages";
                } else {
                    completionUrl = endpoint + "/messages";
                }
                headers.set("x-api-key", apiKey);
                headers.set("anthropic-version", "2023-06-01");

                // Anthropic uses different message format
                List<Map<String, String>> messages = new ArrayList<>();
                Map<String, String> message = new HashMap<>();
                message.put("role", "user");
                message.put("content", "test");
                messages.add(message);
                requestBody.put("messages", messages);
                requestBody.put("model", completionModel);
                requestBody.put("max_tokens", maxTokens != null ? maxTokens : 10);
                logger.info("Testing Anthropic completion endpoint: {}", completionUrl);

            } else {
                // Generic format - try OpenAI style
                if (!endpoint.endsWith("/")) {
                    endpoint = endpoint + "/";
                }
                completionUrl = endpoint + "chat/completions";
                headers.set("Authorization", "Bearer " + apiKey);

                List<Map<String, String>> messages = new ArrayList<>();
                Map<String, String> message = new HashMap<>();
                message.put("role", "user");
                message.put("content", "test");
                messages.add(message);
                requestBody.put("messages", messages);
                requestBody.put("model", completionModel);
                requestBody.put("max_tokens", maxTokens != null ? maxTokens : 10);
                logger.info("Testing generic completion endpoint: {}", completionUrl);
            }

            HttpEntity<Map<String, Object>> request = new HttpEntity<>(requestBody, headers);

            // Make API call
            ResponseEntity<Map> response = restTemplate.postForEntity(completionUrl, request, Map.class);

            // Stage 1: Universal error detection — catches errors hidden inside HTTP 200 bodies
            // (e.g. AWS Bedrock Coral errors, expired tokens returned as 200).
            // providerName is passed so every error message names the correct platform.
            String detectedError = AIResponseValidator.detectError(response.getBody(), providerName);
            if (detectedError != null) {
                logger.error("Completion test - error detected in response body: {}", detectedError);
                throw new RuntimeException(detectedError);
            }

            // Stage 2: Confirm the response actually contains completion text
            AIResponseValidator.ValidationResult validationResult = AIResponseValidator.validateCompletion(response.getBody());
            logger.info("Completion endpoint test result: {} - {}", validationResult.getStatus(), validationResult.getMessage());
            return validationResult;

        } catch (org.springframework.web.client.HttpClientErrorException e) {
            logger.error("Completion endpoint test failed with HTTP error: {} - {}", e.getStatusCode(), e.getResponseBodyAsString());
            throw new RuntimeException(buildHttpErrorMessage(e, providerName));
        } catch (org.springframework.web.client.HttpServerErrorException e) {
            logger.error("Completion endpoint test failed with HTTP server error: {} - {}", e.getStatusCode(), e.getResponseBodyAsString());
            throw new RuntimeException(buildHttpErrorMessage(e, providerName));
        } catch (Exception e) {
            logger.error("Completion endpoint test failed: {}", e.getMessage());
            throw new RuntimeException(e.getMessage());
        }
    }


    /**
     * Configuration endpoint to start/initialize AI Agent service
     * POST /sm/dela/config/start-service
     *
     * Response:
     * {
     *   "success": true,
     *   "message": "AI Agent service initialized successfully",
     *   "databaseInitialized": true,
     *   "vectorExtensionLoaded": true
     * }
     */
    @RequestMapping(value = "/sm/dela/config/start-service", method = RequestMethod.POST, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> startService(HttpServletRequest request) {
        try {
            // Get login ID from session directly to avoid session recreation issues with session-scoped beans
            String loginId = "unknown";
            try {
                jakarta.servlet.http.HttpSession session = request.getSession(false);
                if (session != null) {
                    Object userLogin = session.getAttribute("userLogin");
                    if (userLogin != null) {
                        loginId = userLogin.toString();
                    }
                }
            } catch (Exception e) {
                logger.warn("Could not retrieve login ID from session: {}", e.getMessage());
            }

            logger.info("Start service requested by user: {}", loginId);

            Map<String, Object> result = new HashMap<>();
            boolean databaseInitialized = false;
            boolean vectorExtensionLoaded = false;

            try {
                // Check if vector extension is available
                vectorExtensionLoaded = documentIndexingService.isVectorExtensionAvailable();
                logger.info("Vector extension status: {}", vectorExtensionLoaded);

                // Check if database is initialized by querying indexing stats.
                // A non-null result confirms the dela_documents table exists and is accessible.
                try {
                    Map<String, Object> stats = documentIndexingService.getIndexingStats();
                    databaseInitialized = stats != null;
                    logger.info("Database initialized status: {}", databaseInitialized);
                } catch (Exception e) {
                    logger.warn("Database not fully initialized", e);
                    databaseInitialized = false;
                }

                boolean success = databaseInitialized && vectorExtensionLoaded;
                String message;

                if (success) {
                    message = "AI Agent service initialized successfully. Ready to process documents and answer questions.";
                } else {
                    message = "AI Agent service initialization incomplete. ";
                    if (!databaseInitialized) message += "Database not initialized. ";
                    if (!vectorExtensionLoaded) message += "Vector extension not loaded. ";
                }

                result.put("success", success);
                result.put("message", message);
                result.put("databaseInitialized", databaseInitialized);
                result.put("vectorExtensionLoaded", vectorExtensionLoaded);
                result.put("timestamp", java.time.LocalDateTime.now().toString());

                logger.info("Service initialization completed for user {}: success={}, db={}, vector={}",
                        loginId, success, databaseInitialized, vectorExtensionLoaded);

                return ResponseEntity.ok(result);

            } catch (Exception e) {
                logger.error("Error during service initialization", e);
                result.put("success", false);
                result.put("message", "Service initialization failed: " + e.getMessage());
                result.put("databaseInitialized", false);
                result.put("vectorExtensionLoaded", false);
                return ResponseEntity.ok(result);
            }

        } catch (Exception e) {
            logger.error("Error in startService endpoint", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("success", false, "message", "Internal error: " + e.getMessage()));
        }
    }

    // ============================================================
    // Admin Endpoints - Document Indexing
    // ============================================================

    /**
     * Admin endpoint to index documents in batch
     * POST /sm/dela/admin/index-documents
     *
     * Request body:
     * {
     *   "documents": [
     *     {
     *       "dmsn": "DOC-001",
     *       "content": "Document text content...",
     *       "metadata": {
     *         "businessUnit": "BU001",
     *         "fileName": "test.pdf",
     *         "documentTitle": "Test Document"
     *       }
     *     }
     *   ]
     * }
     */
    @RequestMapping(value = "/sm/dela/admin/index-documents", method = RequestMethod.POST, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> indexDocuments(@RequestBody Map<String, Object> requestBody) {
        try {
            logger.info("Admin indexing request from user: {}", userInfo.getLoginId());

            // Validate request
            if (!requestBody.containsKey("documents")) {
                return ResponseEntity.badRequest()
                        .body(Map.of("error", "Missing 'documents' field"));
            }

            @SuppressWarnings("unchecked")
            List<Map<String, Object>> documents = (List<Map<String, Object>>) requestBody.get("documents");

            if (documents == null || documents.isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(Map.of("error", "Documents list is empty"));
            }

            // Check if services are available
            if (!documentIndexingService.isEmbeddingProviderAvailable(userInfo.getLoginId())) {
                return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                        .body(Map.of("error", "Embedding service not available"));
            }

            if (!documentIndexingService.isVectorExtensionAvailable()) {
                return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                        .body(Map.of("error", "Vectorlite extension not loaded"));
            }

            // Process batch indexing
            logger.info("Starting batch indexing for {} documents", documents.size());
            Map<String, Object> result = documentIndexingService.indexDocumentsBatch(userInfo.getLoginId(), documents);

            logger.info("Batch indexing complete: {}", result);

            return ResponseEntity.ok(result);

        } catch (Exception e) {
            logger.error("Error in batch indexing", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Internal error: " + e.getMessage()));
        }
    }

    /**
     * Admin endpoint to get indexing statistics
     * GET /sm/dela/admin/stats
     */
    @RequestMapping(value = "/sm/dela/admin/stats", method = RequestMethod.GET, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getIndexingStats() {
        try {
            logger.info("Indexing stats requested by user: {}", userInfo.getLoginId());

            Map<String, Object> stats = documentIndexingService.getIndexingStats();

            // Add service status
            stats.put("embeddingProviderAvailable", documentIndexingService.isEmbeddingProviderAvailable(userInfo.getLoginId()));
            stats.put("vectorExtensionAvailable", documentIndexingService.isVectorExtensionAvailable());

            return ResponseEntity.ok(stats);

        } catch (Exception e) {
            logger.error("Error getting indexing stats", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Internal error: " + e.getMessage()));
        }
    }

    /**
     * Admin endpoint to test vector search
     * POST /sm/dela/admin/test-search
     *
     * Request body:
     * {
     *   "query": "search query text",
     *   "limit": 10,
     *   "threshold": 0.7
     * }
     */
    @RequestMapping(value = "/sm/dela/admin/test-search", method = RequestMethod.POST, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> testVectorSearch(@RequestBody Map<String, Object> requestBody) {
        try {
            logger.info("Test search requested by user: {}", userInfo.getLoginId());

            String query = (String) requestBody.getOrDefault("query", "");
            int limit = (int) requestBody.getOrDefault("limit", 10);
            double threshold = (double) requestBody.getOrDefault("threshold", 0.7);

            if (query.isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(Map.of("error", "Query text is required"));
            }

            // This endpoint will be implemented in Week 3 with hybrid search
            // For now, return a placeholder
            Map<String, Object> result = new HashMap<>();
            result.put("message", "Vector search endpoint - to be implemented in Week 3");
            result.put("query", query);
            result.put("limit", limit);
            result.put("threshold", threshold);

            return ResponseEntity.ok(result);

        } catch (Exception e) {
            logger.error("Error in test search", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Internal error: " + e.getMessage()));
        }
    }

    // ============================================================
    // JSON-RPC Helper Methods (Tasks)
    // ============================================================

    /**
     * Handle tasks/pushNotificationConfig/set JSON-RPC method
     * Sets push notification configuration for a task
     */
    private ResponseEntity<?> handleSetPushNotificationConfig(Object params, Object id, HttpServletRequest request) {
        try {
            // Push notifications not supported yet
            logger.warn("tasks/pushNotificationConfig/set called but push notifications not supported");
            return ResponseEntity.ok(createErrorResponse(-32601, "Push notifications not supported", id));

        } catch (Exception e) {
            logger.error("Error in handleSetPushNotificationConfig", e);
            return ResponseEntity.ok(createErrorResponse(-32603, "Error setting push notification config: " + e.getMessage(), id));
        }
    }

    /**
     * Handle tasks/pushNotificationConfig/get JSON-RPC method
     * Gets push notification configuration for a task
     */
    private ResponseEntity<?> handleGetPushNotificationConfig(Object params, Object id, HttpServletRequest request) {
        try {
            // Push notifications not supported yet
            logger.warn("tasks/pushNotificationConfig/get called but push notifications not supported");
            return ResponseEntity.ok(createErrorResponse(-32601, "Push notifications not supported", id));

        } catch (Exception e) {
            logger.error("Error in handleGetPushNotificationConfig", e);
            return ResponseEntity.ok(createErrorResponse(-32603, "Error getting push notification config: " + e.getMessage(), id));
        }
    }

    /**
     * DISABLED: File upload functionality removed per Product Management directive (Feb 2026)
     * Dela must be trained exclusively through DMS batch indexing
     *
     * This method previously handled:
     * - Extracting file attachments from A2A protocol message
     * - Decoding Base64 content
     * - Text extraction (OCR for images, PDFBox for PDFs, lenient POI for Office docs)
     * - Document indexing with UPLOAD-UUID DMSN
     *
     * Preserved for reference in case feature needs to be re-enabled
     *
     * @param params The message params from the A2A protocol request
     * @return List of processed document info (dmsn, filename, indexed status)
     */
    /*
    private List<Map<String, Object>> processDocumentAttachments(Object params) {
        List<Map<String, Object>> processedDocs = new ArrayList<>();

        try {
            if (!(params instanceof Map)) {
                return processedDocs;
            }

            @SuppressWarnings("unchecked")
            Map<String, Object> paramsMap = (Map<String, Object>) params;

            // Extract message object
            Object messageObj = paramsMap.get("message");
            if (!(messageObj instanceof Map)) {
                return processedDocs;
            }

            @SuppressWarnings("unchecked")
            Map<String, Object> message = (Map<String, Object>) messageObj;

            // Extract parts array
            Object partsObj = message.get("parts");
            if (!(partsObj instanceof List)) {
                return processedDocs;
            }

            @SuppressWarnings("unchecked")
            List<Map<String, Object>> parts = (List<Map<String, Object>>) partsObj;

            // Process each part looking for file attachments
            for (Map<String, Object> part : parts) {
                String kind = (String) part.get("kind");

                if ("file".equals(kind)) {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> file = (Map<String, Object>) part.get("file");

                    if (file != null) {
                        String fileName = (String) file.get("name");
                        String mimeType = (String) file.get("mimeType");
                        String base64Content = (String) file.get("bytes");

                        if (fileName != null && base64Content != null) {
                            try {
                                // Check file size limit (10MB max to prevent OOM)
                                int base64Length = base64Content.length();
                                int estimatedSizeBytes = (base64Length * 3) / 4; // Base64 to bytes conversion
                                int maxSizeMB = 10;
                                int maxSizeBytes = maxSizeMB * 1024 * 1024;

                                if (estimatedSizeBytes > maxSizeBytes) {
                                    logger.warn("Document {} exceeds size limit: {} MB (max: {} MB)",
                                            fileName, estimatedSizeBytes / (1024 * 1024), maxSizeMB);

                                    Map<String, Object> docInfo = new HashMap<>();
                                    docInfo.put("fileName", fileName);
                                    docInfo.put("indexed", false);
                                    docInfo.put("error", "File size exceeds " + maxSizeMB + "MB limit");
                                    processedDocs.add(docInfo);
                                    continue;
                                }

                                // Decode base64 content first
                                byte[] decodedBytes = Base64.getDecoder().decode(base64Content);

                                // Extract text based on file type
                                String textContent;
                                boolean isPdf = (mimeType != null && mimeType.contains("pdf")) ||
                                        (fileName != null && fileName.toLowerCase().endsWith(".pdf"));
                                boolean isImage = (mimeType != null && mimeType.startsWith("image/")) ||
                                        (fileName != null && fileName.toLowerCase().matches(".*\\.(jpg|jpeg|png|gif|bmp|tiff|tif)$"));

                                try {
                                    logger.info("Attempting to extract text from {} (size: {} bytes, mimeType: {}, isPdf: {}, isImage: {})",
                                            fileName, decodedBytes.length, mimeType, isPdf, isImage);

                                    // Handle images with OCR via ParserRegistry
                                    if (isImage) {
                                        logger.info("Detected image file: {}, attempting OCR extraction", fileName);
                                        try {
                                            com.tiptech.dela.parser.ParsedDocument parsedDoc =
                                                    parserRegistry.parse(decodedBytes, mimeType, fileName);
                                            textContent = parsedDoc.getFullText();
                                            logger.info("OCR extracted {} characters from image: {}",
                                                    textContent != null ? textContent.length() : 0, fileName);
                                        } catch (com.tiptech.dela.parser.ParseException e) {
                                            logger.warn("OCR extraction failed for {}: {}", fileName, e.getMessage());
                                            throw new Exception("Image OCR failed: " + e.getMessage());
                                        }
                                    }
                                    // Handle PDFs (unchanged - proven to work)
                                    else if (isPdf) {
                                        // Use PDFBox directly for PDF files (bypasses Tika parser issues)
                                        logger.info("Using PDFBox direct extraction for {}", fileName);

                                        try (PDDocument document = PDDocument.load(decodedBytes)) {
                                            PDFTextStripper stripper = new PDFTextStripper();
                                            textContent = stripper.getText(document);
                                            logger.info("PDFBox extracted {} characters from {}", textContent.length(), fileName);
                                        }
                                    }
                                    // Handle Office documents with lenient POI extraction
                                    // Task 2577XXX: Fix DOCX indexing failure with corrupted files
                                    else {
                                        // Use direct POI parsing with lenient mode for better corruption handling
                                        logger.info("Using lenient POI extraction for {}", fileName);

                                        textContent = extractWithLenientPOI(fileName, decodedBytes);
                                        logger.info("Extracted {} characters from {}",
                                            textContent != null ? textContent.length() : 0, fileName);
                                    }

                                    if (textContent == null || textContent.length() == 0) {
                                        logger.warn("Extracted ZERO characters from {}. Document may be empty or image-only.", fileName);
                                    }

                                } catch (Exception e) {
                                    logger.error("Failed to extract text from {}: {}", fileName, e.getMessage(), e);

                                    Map<String, Object> docInfo = new HashMap<>();
                                    docInfo.put("fileName", fileName);
                                    docInfo.put("indexed", false);
                                    docInfo.put("error", "Failed to extract text: " + e.getMessage());
                                    processedDocs.add(docInfo);
                                    continue;
                                }

                                // Check if extracted text is empty or too short
                                if (textContent == null || textContent.trim().length() < 10) {
                                    logger.warn("Document {} has no extractable text content", fileName);

                                    Map<String, Object> docInfo = new HashMap<>();
                                    docInfo.put("fileName", fileName);
                                    docInfo.put("indexed", false);
                                    docInfo.put("error", "Document contains no extractable text (may be image-only PDF or empty file)");
                                    processedDocs.add(docInfo);
                                    continue;
                                }

                                // Clear base64Content to free memory immediately
                                base64Content = null;
                                decodedBytes = null;

                                // Generate DMSN for uploaded document
                                String dmsn = "UPLOAD-" + UUID.randomUUID().toString();

                                // Create metadata
                                Map<String, Object> metadata = new HashMap<>();
                                metadata.put("businessUnit", userInfo.getBusinessUnit());
                                metadata.put("deptNumber", "UPLOAD");
                                metadata.put("dm_status", "A"); // Approved
                                metadata.put("fileName", fileName);
                                metadata.put("fileType", extractFileType(fileName));
                                metadata.put("documentTitle", fileName);
                                metadata.put("revisionNumber", "1");
                                metadata.put("documentPath", "/uploads/" + dmsn);
                                metadata.put("contentType", mimeType != null ? mimeType : "application/octet-stream");
                                metadata.put("uploadedBy", userInfo.getLoginId());
                                metadata.put("uploadedDate", java.time.LocalDateTime.now().toString());

                                // Index the document
                                logger.info("Indexing uploaded document: {} (DMSN: {})", fileName, dmsn);
                                int chunksIndexed = documentIndexingService.indexDocument(userInfo.getLoginId(), dmsn, textContent, metadata);

                                // Track processed document
                                Map<String, Object> docInfo = new HashMap<>();
                                docInfo.put("dmsn", dmsn);
                                docInfo.put("fileName", fileName);
                                docInfo.put("chunksIndexed", chunksIndexed);
                                docInfo.put("indexed", chunksIndexed > 0);
                                processedDocs.add(docInfo);

                                logger.info("Successfully indexed uploaded document: {} with {} chunks", fileName, chunksIndexed);

                            } catch (Exception e) {
                                logger.error("Failed to process attachment: {}", fileName, e);

                                // Track failed document
                                Map<String, Object> docInfo = new HashMap<>();
                                docInfo.put("fileName", fileName);
                                docInfo.put("indexed", false);
                                docInfo.put("error", e.getMessage());
                                processedDocs.add(docInfo);
                            }
                        }
                    }
                }
            }

        } catch (Exception e) {
            logger.error("Error processing document attachments", e);
        }

        return processedDocs;
    }
    */

    /**
     * DISABLED: Helper method for file upload feature (Feb 2026)
     * Extract file type from filename
     */
    /*
    private String extractFileType(String fileName) {
        if (fileName == null || !fileName.contains(".")) {
            return "unknown";
        }
        int lastDot = fileName.lastIndexOf('.');
        return fileName.substring(lastDot + 1).toLowerCase();
    }
    */

    /**
     * Extract conversationId from A2A protocol params
     * Returns null if not provided (will create new conversation)
     */
    private String extractConversationId(Object params) {
        try {
            if (!(params instanceof Map)) {
                return null;
            }

            @SuppressWarnings("unchecked")
            Map<String, Object> paramsMap = (Map<String, Object>) params;

            // Check for conversationId at top level
            Object convId = paramsMap.get("conversationId");
            if (convId instanceof String) {
                return (String) convId;
            }

            // Also check in message metadata (if client sends it there)
            Object messageObj = paramsMap.get("message");
            if (messageObj instanceof Map) {
                @SuppressWarnings("unchecked")
                Map<String, Object> message = (Map<String, Object>) messageObj;
                Object metadataObj = message.get("metadata");
                if (metadataObj instanceof Map) {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> metadata = (Map<String, Object>) metadataObj;
                    Object metaConvId = metadata.get("conversationId");
                    if (metaConvId instanceof String) {
                        return (String) metaConvId;
                    }
                }
            }

            return null;

        } catch (Exception e) {
            logger.warn("Error extracting conversationId", e);
            return null;
        }
    }

    /**
     * Extract user message text from A2A protocol params
     */
    private String extractUserMessage(Object params) {
        try {
            if (!(params instanceof Map)) {
                return "";
            }

            @SuppressWarnings("unchecked")
            Map<String, Object> paramsMap = (Map<String, Object>) params;

            Object messageObj = paramsMap.get("message");
            if (!(messageObj instanceof Map)) {
                return "";
            }

            @SuppressWarnings("unchecked")
            Map<String, Object> message = (Map<String, Object>) messageObj;

            Object partsObj = message.get("parts");
            if (!(partsObj instanceof List)) {
                return "";
            }

            @SuppressWarnings("unchecked")
            List<Map<String, Object>> parts = (List<Map<String, Object>>) partsObj;

            // Extract text from all text parts
            StringBuilder userMessage = new StringBuilder();
            for (Map<String, Object> part : parts) {
                String kind = (String) part.get("kind");
                if ("text".equals(kind)) {
                    String text = (String) part.get("text");
                    if (text != null && !text.isEmpty()) {
                        if (userMessage.length() > 0) {
                            userMessage.append("\n");
                        }
                        userMessage.append(text);
                    }
                }
            }

            return userMessage.toString();

        } catch (Exception e) {
            logger.error("Error extracting user message", e);
            return "";
        }
    }

    /**
     * Create a JSON-RPC 2.0 success response
     */
    private Map<String, Object> createSuccessResponse(Object result, Object id) {
        Map<String, Object> response = new HashMap<>();
        response.put("jsonrpc", "2.0");
        response.put("result", result);
        response.put("id", id);
        return response;
    }

    /**
     * Create a JSON-RPC 2.0 error response
     */
    private Map<String, Object> createErrorResponse(int code, String message, Object id) {
        Map<String, Object> error = new HashMap<>();
        error.put("code", code);
        error.put("message", message);

        Map<String, Object> response = new HashMap<>();
        response.put("jsonrpc", "2.0");
        response.put("error", error);
        response.put("id", id);

        return response;
    }

    /**
     * Message Intent Classification
     * Determines whether a message requires document search or can be handled as general chat
     */
    private enum MessageIntent {
        DOCUMENT_SEARCH,    // User wants to search/query documents
        GENERAL_CHAT,       // Simple greeting or general conversation
        SYSTEM_HELP         // Help about using the system
    }

    /**
     * Classify user intent to determine if vector search is needed
     * This is more sophisticated than just checking for greetings
     */
    private MessageIntent classifyMessageIntent(String message, boolean hasDocumentAttachments) {
        if (message == null || message.trim().isEmpty()) {
            // No message text - if they uploaded docs, it's about documents
            return hasDocumentAttachments ? MessageIntent.DOCUMENT_SEARCH : MessageIntent.GENERAL_CHAT;
        }

        String lower = message.toLowerCase().trim();

        // 1. Simple greetings without document context - general chat
        if (lower.matches("^(hi|hello|hey|greetings|good morning|good afternoon|good evening|" +
                "bye|goodbye|thanks|thank you|ok|okay|yes|no)!?$")) {
            return MessageIntent.GENERAL_CHAT;
        }

        // 2. System help questions - don't need document search
        // NOTE: "how do i" and "how can i" intentionally removed — too broad, catches
        // off-topic questions (e.g. "how do i tie a fishing knot") and routes them to
        // handleChatWithoutDocuments() allowing LLM to answer from general knowledge.
        // These now fall to DOCUMENT_SEARCH → vector search → clean "no docs found" response.
        if (lower.contains("how to use") || lower.contains("what can you do") || lower.contains("what do you do") ||
                lower.contains("help me") || lower.contains("show me how") ||
                lower.contains("what you can do") || lower.contains("who are you") ||
                lower.contains("what are you") || lower.contains("your capabilities") ||
                lower.contains("tell me about yourself") ||
                lower.matches("what is dela[\\s?!.]*")) {
            return MessageIntent.SYSTEM_HELP;
        }

        // 3. Document-related keywords - definitely need search
        if (lower.contains("document") || lower.contains("file") ||
                lower.contains("upload") || lower.contains("index") ||
                lower.contains("search") || lower.contains("find") ||
                lower.contains("show me") || lower.contains("tell me about") ||
                lower.contains("what is") || lower.contains("explain") ||
                lower.contains("according to") || lower.contains("based on") ||
                lower.contains("in the document") || lower.contains("from the file")) {
            return MessageIntent.DOCUMENT_SEARCH;
        }

        // 4. Questions (?) usually indicate information seeking - try document search
        // Identity/capability questions are excluded so they fall through to GENERAL_CHAT (Fix C)
        if (lower.contains("?") && !isIdentityQuery(lower)) {
            return MessageIntent.DOCUMENT_SEARCH;
        }

        // 5. If user just uploaded documents, treat message as related to those documents
        if (hasDocumentAttachments) {
            return MessageIntent.DOCUMENT_SEARCH;
        }

        // 6. Short messages without clear indicators - general chat
        if (lower.length() <= 20) {
            return MessageIntent.GENERAL_CHAT;
        }

        // 7. Default: Try document search (better to search and find nothing than miss relevant docs)
        return MessageIntent.DOCUMENT_SEARCH;
    }

    /**
     * Handle general chat or system help without vector search
     */
    private String handleChatWithoutDocuments(String userMessage, String conversationId, MessageIntent intent) {
        try {
            logger.info("Handling {} - no vector search needed", intent);

            String systemPrompt;
            if (intent == MessageIntent.SYSTEM_HELP) {
                systemPrompt = "You are Dela, an AI assistant integrated with TIP Quality Assurance system. " +
                        "You ONLY help users with TIP QA system usage and DM document content. " +
                        "Help the user understand how to use the system. You can: " +
                        "1) Answer questions about uploaded documents (users need to upload documents first) " +
                        "2) Search through previously uploaded document content " +
                        "3) Provide information from the knowledge base " +
                        "4) Answer questions about TIP Quality Assurance system features and workflows. " +
                        "If the question is NOT related to the TIP QA system or document management, " +
                        "respond exactly with: 'I can only assist with TIP Quality Assurance system and document-related questions.' " +
                        "Do NOT answer general knowledge questions under any circumstances.";
            } else {
                systemPrompt = "You are Dela, an AI assistant integrated with TIP Quality Assurance system. " +
                        "You ONLY help users with TIP QA system usage and DM document content. " +
                        "You help users with quality assurance tasks and can answer questions about uploaded documents. " +
                        "If the question is NOT related to the TIP QA system or document management, " +
                        "respond exactly with: 'I can only assist with TIP Quality Assurance system and document-related questions.' " +
                        "Do NOT answer general knowledge questions under any circumstances.";
            }

            List<com.tiptech.dela.model.ai.AICompletionRequest.Message> messages = new ArrayList<>();
            messages.add(new com.tiptech.dela.model.ai.AICompletionRequest.Message("system", systemPrompt));

            // Load conversation history (last 10 messages for context)
            List<com.tiptech.dela.service.DelaConversationService.ConversationMessage> history =
                    conversationService.getConversationHistory(conversationId, userInfo.getLoginId(), 10);

            for (com.tiptech.dela.service.DelaConversationService.ConversationMessage msg : history) {
                if (!"system".equals(msg.getRole())) {
                    messages.add(new com.tiptech.dela.model.ai.AICompletionRequest.Message(
                            msg.getRole(), msg.getContent()));
                }
            }

            messages.add(new com.tiptech.dela.model.ai.AICompletionRequest.Message("user", userMessage));

            com.tiptech.dela.model.ai.AICompletionRequest aiRequest =
                    new com.tiptech.dela.model.ai.AICompletionRequest();
            aiRequest.setUserEmail(userInfo.getLoginId());
            aiRequest.setMessages(messages);
            aiRequest.setSessionUuid(conversationId);
            aiRequest.setCompletionIndex(1);
            aiRequest.setFeatureTag(intent == MessageIntent.SYSTEM_HELP ? "dela-system-help" : "dela-general-chat");
            aiRequest.setMaxTokens(delaConfiguration.getBedrockMaxTokens());

            com.tiptech.dela.provider.AIProviderService completionProvider =
                    aiProviderFactory.getCompletionProvider();
            com.tiptech.dela.model.ai.AICompletionResponse completionResponse =
                    completionProvider.getCompletion(aiRequest);

            if (completionResponse != null && completionResponse.getContent() != null) {

                return completionResponse.getContent();
            } else {
                return "Hello! I'm Dela. How can I help you today?";
            }

        } catch (Exception e) {
            logger.error("Error in chat without documents", e);
            return "Hello! I'm Dela, your AI assistant. I can answer questions about your uploaded documents. How can I help you today?";
        }
    }

    /**
     * Get the most recent N messages across all conversations — single query, no N+1.
     * GET /sm/dela/conversations/recent-messages?limit=50
     *
     * Returns: { conversationId: "most-recent-conv-id", messages: [...] }
     */
    @RequestMapping(value = "/sm/dela/conversations/recent-messages", method = RequestMethod.GET, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getRecentMessages(
            @RequestParam(value = "limit", defaultValue = "50") int limit,
            HttpServletRequest request) {
        try {
            String userLoginId = userInfo.getLoginId();

            // Cap limit to prevent abuse
            int safeLimit = Math.min(limit, 200);

            List<Map<String, Object>> messages = conversationService.getRecentMessages(userLoginId, safeLimit);

            // Extract most recent conversationId (last message = most recent after reverse)
            String mostRecentConversationId = null;
            if (!messages.isEmpty()) {
                mostRecentConversationId = (String) messages.get(messages.size() - 1).get("conversationId");
            }

            Map<String, Object> response = new java.util.LinkedHashMap<>();
            response.put("conversationId", mostRecentConversationId);
            response.put("messages", messages);

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            logger.error("Error retrieving recent messages for user", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to retrieve recent messages: " + e.getMessage()));
        }
    }

    /**
     * Get list of conversations for the current user
     * GET /sm/dela/conversations
     *
     * Returns: List of conversation summaries with ID, title, timestamps
     */
    @RequestMapping(value = "/sm/dela/conversations", method = RequestMethod.GET, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getUserConversations(HttpServletRequest request) {
        try {
            String userLoginId = userInfo.getLoginId();
            logger.info("Fetching conversation list for user: {}", userLoginId);

            List<Map<String, Object>> conversations = conversationService.getUserConversations(userLoginId);

            logger.debug("Retrieved {} conversations for user: {}", conversations.size(), userLoginId);

            return ResponseEntity.ok(conversations);

        } catch (Exception e) {
            logger.error("Error retrieving conversations for user", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to retrieve conversations: " + e.getMessage()));
        }
    }

    /**
     * Get full conversation history with all messages
     * GET /sm/dela/conversations/{conversationId}/messages
     *
     * Returns: List of all messages in the conversation
     */
    @RequestMapping(value = "/sm/dela/conversations/{conversationId}/messages", method = RequestMethod.GET, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getConversationMessages(
            @PathVariable("conversationId") String conversationId,
            HttpServletRequest request) {
        try {
            String userLoginId = userInfo.getLoginId();
            logger.info("Fetching messages for conversation: {} (user: {})", conversationId, userLoginId);

            // Security check: Verify conversation belongs to user
            if (!conversationService.getUserConversations(userLoginId).stream()
                    .anyMatch(conv -> conversationId.equals(conv.get("conversationId")))) {
                logger.warn("User {} attempted to access conversation {} they don't own", userLoginId, conversationId);
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body(Map.of("error", "Unauthorized access to conversation"));
            }

            // Get all messages (no limit for full history retrieval)
            List<com.tiptech.dela.service.DelaConversationService.ConversationMessage> messages =
                    conversationService.getConversationHistory(conversationId, userLoginId, 1000);

            // Convert to API response format
            List<Map<String, Object>> messageList = messages.stream()
                    .map(msg -> {
                        Map<String, Object> m = new HashMap<>();
                        m.put("role", msg.getRole());
                        m.put("content", msg.getContent());
                        m.put("createdAt", msg.getCreatedAt().toString());
                        m.put("metadata", msg.getMetadata());
                        return m;
                    })
                    .collect(java.util.stream.Collectors.toList());

            logger.debug("Retrieved {} messages for conversation: {}", messageList.size(), conversationId);

            return ResponseEntity.ok(messageList);

        } catch (Exception e) {
            logger.error("Error retrieving conversation messages", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to retrieve messages: " + e.getMessage()));
        }
    }

    /**
     * Delete a conversation
     * DELETE /sm/dela/conversations/{conversationId}
     */
    @RequestMapping(value = "/sm/dela/conversations/{conversationId}", method = RequestMethod.DELETE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> deleteConversation(
            @PathVariable("conversationId") String conversationId,
            HttpServletRequest request) {
        try {
            String userLoginId = userInfo.getLoginId();
            logger.info("Deleting conversation: {} (user: {})", conversationId, userLoginId);

            conversationService.deleteConversation(conversationId, userLoginId);

            return ResponseEntity.ok(Map.of("success", true, "message", "Conversation deleted"));

        } catch (Exception e) {
            logger.error("Error deleting conversation", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to delete conversation: " + e.getMessage()));
        }
    }

    /**
     * Delete ALL conversations for the authenticated user
     * DELETE /sm/dela/conversations
     */
    @RequestMapping(value = "/sm/dela/conversations", method = RequestMethod.DELETE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> deleteAllConversations(HttpServletRequest request) {
        try {
            String userLoginId = userInfo.getLoginId();
            logger.info("Deleting ALL conversations for user: {}", userLoginId);

            int count = conversationService.deleteAllConversations(userLoginId);

            return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "All conversations deleted",
                "count", count
            ));

        } catch (Exception e) {
            logger.error("Error deleting all conversations", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to delete conversations: " + e.getMessage()));
        }
    }

    // ========================================================================
    // Document Download Endpoint
    // Allows Dela AI source file links to trigger a direct file download
    // ========================================================================

    /**
     * Download a DMS document referenced in a Dela AI response.
     *
     * Dela embeds markdown links of the form:
     *   [title](/TipQAWeb/sm/dela/document/download?dmsn=X&businessUnit=Y)
     *
     * When the user clicks such a link the browser issues a GET to this endpoint.
     * We resolve the file name and document revision from the Dela SQLite index,
     * then delegate to the existing AttachmentsService.getDMDocumentFile() —
     * the same service used by AttachmentController.downloadDMDocument().
     *
     * @param dmsn         Document Management Serial Number (from query param)
     * @param businessUnit Business unit code (from query param)
     * @param request      HTTP servlet request (for logging)
     * @return File bytes with Content-Disposition: attachment, or error response
     */
    @RequestMapping(value = "/sm/dela/document/download", method = RequestMethod.GET)
    public ResponseEntity<byte[]> downloadDelaDocument(
            @org.springframework.web.bind.annotation.RequestParam("dmsn") String dmsn,
            @org.springframework.web.bind.annotation.RequestParam("businessUnit") String businessUnit,
            HttpServletRequest request) {
        try {
            logger.info("Dela document download requested: dmsn={}, businessUnit={}, user={}", dmsn, businessUnit, userInfo.getLoginId());

            // Look up document metadata stored in the Dela SQLite index
            Map<String, Object> metadata = sqliteRepository.getDocumentMetadata(dmsn, businessUnit);
            if (metadata == null) {
                logger.warn("Document not found in Dela index: dmsn={}", dmsn);
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
            }

            String fileName = (String) metadata.get("fileName");
            String docRev   = (String) metadata.get("revisionNumber");

            if (fileName == null || fileName.isEmpty()) {
                logger.warn("No fileName found for dmsn={}", dmsn);
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(null);
            }
            if (docRev == null || docRev.isEmpty()) {
                docRev = "A"; // fallback – most DM documents have at least one revision
            }

            // Fetch the file bytes via the existing TIP attachments service
            AttachmentResponseDTO attachment =
                    attachmentsService.getDMDocumentFile(Long.parseLong(dmsn), docRev, fileName, businessUnit, true, "");

            byte[] contents = attachment.getAttachment();
            if (contents == null || contents.length == 0) {
                logger.warn("Empty file returned for dmsn={}", dmsn);
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
            }

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
            headers.setContentDispositionFormData("attachment", fileName);
            headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
            headers.add("Access-Control-Expose-Headers", "Content-Disposition");

            logger.info("Serving document download: dmsn={}, file={}, size={} bytes, user={}", dmsn, fileName, contents.length, userInfo.getLoginId());
            return new ResponseEntity<>(contents, headers, HttpStatus.OK);

        } catch (NumberFormatException e) {
            logger.error("Invalid dmsn value '{}': {}", dmsn, e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(null);
        } catch (Exception e) {
            logger.error("Error downloading Dela document dmsn={}: {}", dmsn, e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }

    // ========================================================================
    // Office Document Extraction Methods (Lenient POI Implementation)
    // Task 2577XXX: Fix DOCX indexing failure with corrupted files
    // ========================================================================

    /**
     * Extract text from Office documents using POI with LENIENT parsing
     *
     * Key Features:
     * - Disables strict OOXML validation (handles missing content types)
     * - Supports DOCX, XLSX, PPTX formats (Office 2007+)
     * - Supports DOC, XLS, PPT formats (Office 97-2003)
     * - Gracefully handles corrupted files with ZIP fallback
     * - Uses POI's native extractors for best quality
     *
     * @param fileName Original filename
     * @param fileBytes File content bytes
     * @return Extracted text content
     * @throws Exception if extraction fails completely
     */
    private String extractWithLenientPOI(String fileName, byte[] fileBytes) throws Exception {
        String extension = fileName.substring(fileName.lastIndexOf('.') + 1).toLowerCase();

        logger.debug("Processing {} file with lenient POI", extension);

        switch (extension) {
            case "docx":
                return extractDOCXWithLenientPOI(fileBytes, fileName);
            case "xlsx":
                return extractXLSXWithLenientPOI(fileBytes, fileName);
            case "pptx":
                return extractPPTXWithLenientPOI(fileBytes, fileName);
            case "doc":
                return extractDOCWithPOI(fileBytes);
            case "xls":
                return extractXLSWithPOI(fileBytes);
            case "ppt":
                return extractPPTWithPOI(fileBytes);
            default:
                // For other formats, use Tika as fallback
                logger.info("Using Tika for non-Office format: {}", extension);
                return tika.parseToString(new ByteArrayInputStream(fileBytes));
        }
    }

    /**
     * Extract text from DOCX using XWPFWordExtractor with lenient OPC package
     * Handles corrupted DOCX files with missing content types
     */
    private String extractDOCXWithLenientPOI(byte[] fileBytes, String fileName) throws Exception {
        try (ByteArrayInputStream bis = new ByteArrayInputStream(fileBytes)) {

            OPCPackage opcPackage = null;
            XWPFDocument document = null;
            XWPFWordExtractor extractor = null;

            try {
                // Open package with lenient mode
                opcPackage = OPCPackage.open(bis);

                // Create document from package
                document = new XWPFDocument(opcPackage);

                // Extract text
                extractor = new XWPFWordExtractor(document);
                String text = extractor.getText();

                logger.debug("Extracted {} characters from DOCX: {}", text.length(), fileName);
                return text;

            } catch (InvalidFormatException e) {
                // Handle corrupt OOXML structure
                logger.warn("OOXML structure corrupt in {}: {} - attempting ZIP-based extraction",
                    fileName, e.getMessage());

                // Fall back to ZIP extraction for severely corrupted files
                return extractTextFromDOCXAsZip(fileBytes, fileName);

            } finally {
                // Clean up resources
                if (extractor != null) try { extractor.close(); } catch (Exception ignored) {}
                if (document != null) try { document.close(); } catch (Exception ignored) {}
                if (opcPackage != null) try { opcPackage.close(); } catch (Exception ignored) {}
            }
        }
    }

    /**
     * Extract text from XLSX using XSSFWorkbook
     * Handles formula errors and missing cells gracefully
     */
    private String extractXLSXWithLenientPOI(byte[] fileBytes, String fileName) throws Exception {
        StringBuilder textContent = new StringBuilder();

        try (ByteArrayInputStream bis = new ByteArrayInputStream(fileBytes);
             XSSFWorkbook workbook = new XSSFWorkbook(bis)) {

            for (int i = 0; i < workbook.getNumberOfSheets(); i++) {
                Sheet sheet = workbook.getSheetAt(i);
                textContent.append("Sheet: ").append(sheet.getSheetName()).append("\n");

                for (Row row : sheet) {
                    for (Cell cell : row) {
                        try {
                            switch (cell.getCellType()) {
                                case STRING:
                                    textContent.append(cell.getStringCellValue()).append("\t");
                                    break;
                                case NUMERIC:
                                    if (DateUtil.isCellDateFormatted(cell)) {
                                        textContent.append(cell.getDateCellValue()).append("\t");
                                    } else {
                                        textContent.append(cell.getNumericCellValue()).append("\t");
                                    }
                                    break;
                                case BOOLEAN:
                                    textContent.append(cell.getBooleanCellValue()).append("\t");
                                    break;
                                case FORMULA:
                                    textContent.append(cell.getCellFormula()).append("\t");
                                    break;
                                default:
                                    break;
                            }
                        } catch (Exception e) {
                            // Skip problematic cells
                            logger.debug("Skipping problematic cell in {}: {}", fileName, e.getMessage());
                        }
                    }
                    textContent.append("\n");
                }
            }

            logger.debug("Extracted {} characters from XLSX: {}", textContent.length(), fileName);
            return textContent.toString();
        }
    }

    /**
     * Extract text from PPTX using XMLSlideShow
     * Handles broken slide relationships gracefully
     */
    private String extractPPTXWithLenientPOI(byte[] fileBytes, String fileName) throws Exception {
        StringBuilder textContent = new StringBuilder();

        try (ByteArrayInputStream bis = new ByteArrayInputStream(fileBytes);
             XMLSlideShow ppt = new XMLSlideShow(bis)) {

            int slideNum = 1;
            for (XSLFSlide slide : ppt.getSlides()) {
                textContent.append("Slide ").append(slideNum++).append(":\n");

                for (XSLFShape shape : slide.getShapes()) {
                    if (shape instanceof XSLFTextShape) {
                        XSLFTextShape textShape = (XSLFTextShape) shape;
                        String text = textShape.getText();
                        if (text != null && !text.trim().isEmpty()) {
                            textContent.append(text).append("\n");
                        }
                    }
                }
                textContent.append("\n");
            }

            logger.debug("Extracted {} characters from PPTX: {}", textContent.length(), fileName);
            return textContent.toString();
        }
    }

    /**
     * Extract text from legacy DOC using HWPFDocument
     */
    private String extractDOCWithPOI(byte[] fileBytes) throws Exception {
        try (ByteArrayInputStream bis = new ByteArrayInputStream(fileBytes);
             HWPFDocument document = new HWPFDocument(bis);
             WordExtractor extractor = new WordExtractor(document)) {

            return extractor.getText();
        }
    }

    /**
     * Extract text from legacy XLS using HSSFWorkbook
     */
    private String extractXLSWithPOI(byte[] fileBytes) throws Exception {
        StringBuilder textContent = new StringBuilder();

        try (ByteArrayInputStream bis = new ByteArrayInputStream(fileBytes);
             HSSFWorkbook workbook = new HSSFWorkbook(bis)) {

            for (int i = 0; i < workbook.getNumberOfSheets(); i++) {
                Sheet sheet = workbook.getSheetAt(i);
                textContent.append("Sheet: ").append(sheet.getSheetName()).append("\n");

                for (Row row : sheet) {
                    for (Cell cell : row) {
                        textContent.append(cell.toString()).append("\t");
                    }
                    textContent.append("\n");
                }
            }

            return textContent.toString();
        }
    }

    /**
     * Extract text from legacy PPT using HSLFSlideShow
     */
    private String extractPPTWithPOI(byte[] fileBytes) throws Exception {
        StringBuilder textContent = new StringBuilder();

        try (ByteArrayInputStream bis = new ByteArrayInputStream(fileBytes);
             HSLFSlideShow ppt = new HSLFSlideShow(bis)) {

            int slideNum = 1;
            for (HSLFSlide slide : ppt.getSlides()) {
                textContent.append("Slide ").append(slideNum++).append(":\n");

                for (HSLFShape shape : slide.getShapes()) {
                    if (shape instanceof HSLFTextShape) {
                        HSLFTextShape textShape = (HSLFTextShape) shape;
                        String text = textShape.getText();
                        if (text != null && !text.trim().isEmpty()) {
                            textContent.append(text).append("\n");
                        }
                    }
                }
                textContent.append("\n");
            }

            return textContent.toString();
        }
    }

    /**
     * ZIP-based extraction for severely corrupted DOCX files
     * Used as last resort when POI parsing fails
     *
     * This method treats the DOCX file as a ZIP archive and extracts
     * text directly from the word/document.xml file using regex parsing.
     * Works even when OOXML structure is corrupted (missing content types).
     */
    private String extractTextFromDOCXAsZip(byte[] fileBytes, String fileName) throws Exception {
        StringBuilder textContent = new StringBuilder();

        logger.warn("Using ZIP-based extraction for corrupted DOCX: {}", fileName);

        try (ByteArrayInputStream bis = new ByteArrayInputStream(fileBytes);
             ZipInputStream zipInputStream = new ZipInputStream(bis)) {

            ZipEntry entry;
            while ((entry = zipInputStream.getNextEntry()) != null) {
                String entryName = entry.getName();

                // Extract text from main document XML
                if (entryName.equals("word/document.xml")) {
                    ByteArrayOutputStream baos = new ByteArrayOutputStream();
                    byte[] buffer = new byte[8192];
                    int len;
                    while ((len = zipInputStream.read(buffer)) > 0) {
                        baos.write(buffer, 0, len);
                    }

                    String xmlContent = baos.toString("UTF-8");

                    // Extract text from <w:t> elements (Word text elements)
                    Pattern pattern = Pattern.compile("<w:t[^>]*>([^<]+)</w:t>");
                    Matcher matcher = pattern.matcher(xmlContent);

                    while (matcher.find()) {
                        textContent.append(matcher.group(1)).append(" ");
                    }

                    // Add paragraph breaks for better readability
                    Pattern pPattern = Pattern.compile("</w:p>");
                    Matcher pMatcher = pPattern.matcher(xmlContent);
                    int paragraphCount = 0;
                    while (pMatcher.find()) {
                        paragraphCount++;
                    }

                    // Insert newlines approximately every paragraph
                    // This is a simple heuristic since we're using regex
                    if (paragraphCount > 0) {
                        logger.debug("Found {} paragraphs in document.xml", paragraphCount);
                    }
                }

                zipInputStream.closeEntry();
            }
        }

        if (textContent.length() == 0) {
            throw new Exception("No text found in DOCX ZIP structure - document may be empty");
        }

        logger.info("ZIP extraction recovered {} characters from corrupted DOCX: {}",
            textContent.length(), fileName);

        return textContent.toString().trim();
    }

    // ============================================================
    // AI RESPONSE VALIDATOR
    // Generic two-stage validator for all AI provider responses.
    // Prevents false success when providers return errors inside HTTP 200 bodies.
    // ============================================================

    /**
     * Generic two-stage AI response validator covering all four providers:
     * OpenAI, Azure OpenAI, AWS Bedrock, Anthropic — and future/unknown providers.
     *
     * Stage 1 — detectError(): Catches errors hidden in HTTP 200 responses.
     *   Handles: OpenAI/Azure "error" key, Anthropic "type:error",
     *            AWS Bedrock Coral "__type" exception, generic proxy "message" errors.
     *
     * Stage 2 — validateEmbedding() / validateCompletion(): Confirms the response
     *   contains actual usable data, not just a non-empty body.
     *   Tier 1: Known schemas  — OpenAI/Azure and Bedrock/Anthropic formats.
     *   Tier 2: Generic check  — unknown providers using different field names.
     *   Tier 3: Unknown format — warns user honestly without false success or false failure.
     */
    private static class AIResponseValidator {

        enum ValidationStatus {
            CONFIRMED_SUCCESS,  // Known schema matched — data verified
            UNVERIFIED_SUCCESS, // No error detected but format unrecognized — user should verify
            CONFIRMED_FAILURE   // Error detected or no usable data present
        }

        static class ValidationResult {
            private final ValidationStatus status;
            private final String message;

            ValidationResult(ValidationStatus status, String message) {
                this.status = status;
                this.message = message;
            }

            ValidationStatus getStatus() { return status; }
            String getMessage() { return message; }
        }

        /**
         * Stage 1: Scan response body for error signals regardless of HTTP status.
         *
         * @param body         The parsed response body from the provider.
         * @param providerName The human-readable provider name derived from the endpoint URL
         *                     (e.g. "OpenAI", "Azure OpenAI", "AWS Bedrock", "Anthropic").
         *                     Used in all error messages so the user always sees the correct platform name.
         * @return null when no error is detected, or a user-readable error message if one is found.
         */
        static String detectError(Map<String, Object> body, String providerName) {
            if (body == null) {
                return "Empty response body received from " + providerName + ".";
            }

            // OpenAI / Azure / most OpenAI-compatible providers:
            // { "error": { "message": "...", "type": "...", "code": "..." } }
            if (body.containsKey("error")) {
                Object errorObj = body.get("error");
                if (errorObj instanceof Map) {
                    Map<?, ?> errorMap = (Map<?, ?>) errorObj;
                    String message = errorMap.get("message") != null ? String.valueOf(errorMap.get("message")) : null;
                    String code    = errorMap.get("code")    != null ? String.valueOf(errorMap.get("code"))    : null;
                    String type    = errorMap.get("type")    != null ? String.valueOf(errorMap.get("type"))    : null;
                    StringBuilder sb = new StringBuilder(providerName + " error");
                    if (code != null && !"null".equals(code)) sb.append(" [").append(code).append("]");
                    if (message != null)     sb.append(": ").append(message);
                    else if (type != null)   sb.append(": ").append(type);
                    return sb.toString();
                }
                return providerName + " error: " + body.get("error");
            }

            // Anthropic: { "type": "error", "error": { "type": "...", "message": "..." } }
            if ("error".equals(body.get("type"))) {
                Object errorObj = body.get("error");
                if (errorObj instanceof Map) {
                    Map<?, ?> errorMap = (Map<?, ?>) errorObj;
                    String message = errorMap.get("message") != null ? String.valueOf(errorMap.get("message")) : null;
                    String type    = errorMap.get("type")    != null ? String.valueOf(errorMap.get("type"))    : null;
                    return providerName + " error"
                        + (type    != null ? " [" + type + "]" : "")
                        + (message != null ? ": " + message    : ".");
                }
                return providerName + " error.";
            }

            // AWS Coral protocol — unique to AWS services, cannot appear from any other provider.
            if (body.containsKey("Output") && body.containsKey("Version")) {
                Object outputObj = body.get("Output");
                if (outputObj instanceof Map) {
                    Map<?, ?> outputMap = (Map<?, ?>) outputObj;
                    Object exceptionType = outputMap.get("__type");
                    if (exceptionType != null) {
                        String typeStr   = String.valueOf(exceptionType);
                        String shortType = typeStr.contains("#") ? typeStr.substring(typeStr.indexOf("#") + 1) : typeStr;
                        if (shortType.contains("ExpiredToken")) {
                            return providerName + ": API Key is expired. Please generate a new token from the AWS console.";
                        }
                        if (shortType.contains("UnknownOperation")) {
                            return providerName + ": Endpoint URL is incorrect. The path '" + shortType + "' is not recognized by AWS. " +
                                    "Enter only the base URL (e.g. https://bedrock-runtime.us-east-1.amazonaws.com) — the model path is built automatically.";
                        }
                        if (shortType.contains("AccessDenied")) {
                            return providerName + ": Access denied. Check your IAM permissions.";
                        }
                        if (shortType.contains("UnrecognizedClient")) {
                            return providerName + ": Credentials not recognized. The token may be malformed or belong to a different account.";
                        }
                        if (shortType.contains("Validation")) {
                            return providerName + ": Validation error. Check your model ID and region configuration.";
                        }
                        return providerName + " error: " + shortType + ". Check your credentials and configuration.";
                    }
                }
                return providerName + ": Unknown error in response.";
            }

            // Generic proxy / gateway errors: top-level "message" with no recognized success fields.
            // Catches: { "message": "Unauthorized" }, { "message": "Service unavailable" }, etc.
            if (body.containsKey("message")
                    && !body.containsKey("data")
                    && !body.containsKey("embedding")
                    && !body.containsKey("choices")
                    && !body.containsKey("content")
                    && !body.containsKey("predictions")) {
                return providerName + " returned an error: " + body.get("message");
            }

            return null; // No error detected
        }

        /**
         * Stage 2: Validate the response contains actual embedding data.
         * Tier 1 — known schemas: OpenAI/Azure (data[0].embedding), Bedrock (embedding).
         * Tier 2 — generic check: any numeric array > 50 elements (future/unknown providers).
         * Tier 3 — unknown format: honest warning, no false result.
         */
        static ValidationResult validateEmbedding(Map<String, Object> body) {
            if (body == null) {
                return new ValidationResult(ValidationStatus.CONFIRMED_FAILURE, "Empty response body received.");
            }

            // Tier 1: OpenAI / Azure format: { "data": [{ "embedding": [0.1, 0.2, ...] }] }
            if (body.containsKey("data")) {
                Object dataObj = body.get("data");
                if (dataObj instanceof List) {
                    List<?> dataList = (List<?>) dataObj;
                    if (!dataList.isEmpty() && dataList.get(0) instanceof Map) {
                        Map<?, ?> firstItem = (Map<?, ?>) dataList.get(0);
                        Object embObj = firstItem.get("embedding");
                        if (embObj instanceof List && !((List<?>) embObj).isEmpty()) {
                            int dim = ((List<?>) embObj).size();
                            return new ValidationResult(ValidationStatus.CONFIRMED_SUCCESS,
                                "Please click save in the upper right hand corner.");
                        }
                    }
                }
            }

            // Tier 1: AWS Bedrock Titan format: { "embedding": [0.1, 0.2, ...] }
            if (body.containsKey("embedding")) {
                Object embObj = body.get("embedding");
                if (embObj instanceof List && !((List<?>) embObj).isEmpty()) {
                    int dim = ((List<?>) embObj).size();
                    return new ValidationResult(ValidationStatus.CONFIRMED_SUCCESS,
                        "Please click save in the upper right hand corner");
                }
            }

            // Tier 2: Generic semantic check — any numeric array > 50 elements.
            // Covers future providers using different field names (e.g. Cohere "embeddings": [[...]]).
            for (Map.Entry<?, ?> entry : body.entrySet()) {
                Object value = entry.getValue();
                if (value instanceof List) {
                    List<?> list = (List<?>) value;
                    // Direct numeric array: { "someField": [0.1, 0.2, ...] }
                    if (list.size() > 50 && list.get(0) instanceof Number) {
                        return new ValidationResult(ValidationStatus.UNVERIFIED_SUCCESS,
                            "Connection appears successful but response format is unrecognized. " +
                            "Please verify this endpoint works correctly before saving.");
                    }
                    // Nested numeric array: { "someField": [[0.1, 0.2, ...]] }
                    if (!list.isEmpty() && list.get(0) instanceof List) {
                        List<?> inner = (List<?>) list.get(0);
                        if (inner.size() > 50 && inner.get(0) instanceof Number) {
                            return new ValidationResult(ValidationStatus.UNVERIFIED_SUCCESS,
                                "Connection appears successful but response format is unrecognized. " +
                                "Please verify this endpoint works correctly before saving.");
                        }
                    }
                }
            }

            // Tier 3: Response received but no embedding data found in any recognized format
            return new ValidationResult(ValidationStatus.CONFIRMED_FAILURE,
                "Connection responded but no embedding data was found in the response. " +
                "Check that the correct embedding model name is configured.");
        }

        /**
         * Stage 2: Validate the response contains actual completion text.
         * Tier 1 — known schemas: OpenAI/Azure (choices[0].message.content), Anthropic/Bedrock (content[0].text).
         * Tier 2 — generic check: any non-trivial string value in the response body.
         * Tier 3 — unknown format: honest warning, no false result.
         */
        static ValidationResult validateCompletion(Map<String, Object> body) {
            if (body == null) {
                return new ValidationResult(ValidationStatus.CONFIRMED_FAILURE, "Empty response body received.");
            }

            // Tier 1: OpenAI / Azure format: { "choices": [{ "message": { "content": "..." } }] }
            if (body.containsKey("choices")) {
                Object choicesObj = body.get("choices");
                if (choicesObj instanceof List) {
                    List<?> choices = (List<?>) choicesObj;
                    if (!choices.isEmpty() && choices.get(0) instanceof Map) {
                        Map<?, ?> firstChoice = (Map<?, ?>) choices.get(0);
                        Object messageObj = firstChoice.get("message");
                        if (messageObj instanceof Map) {
                            Map<?, ?> messageMap = (Map<?, ?>) messageObj;
                            Object content = messageMap.get("content");
                            if (content != null && !String.valueOf(content).trim().isEmpty()) {
                                return new ValidationResult(ValidationStatus.CONFIRMED_SUCCESS,
                                    "Please click save in the upper right hand corner.");
                            }
                        }
                    }
                }
            }

            // Tier 1: Anthropic / Bedrock (Claude) format: { "content": [{ "type": "text", "text": "..." }] }
            if (body.containsKey("content")) {
                Object contentObj = body.get("content");
                if (contentObj instanceof List) {
                    List<?> contentList = (List<?>) contentObj;
                    if (!contentList.isEmpty()) {
                        Object first = contentList.get(0);
                        if (first instanceof Map) {
                            Map<?, ?> contentMap = (Map<?, ?>) first;
                            Object text = contentMap.get("text");
                            if (text != null && !String.valueOf(text).trim().isEmpty()) {
                                return new ValidationResult(ValidationStatus.CONFIRMED_SUCCESS,
                                    "Please click save in the upper right hand corner.");
                            }
                        }
                        // Non-empty content list is a strong success signal even without drilling deeper
                        return new ValidationResult(ValidationStatus.CONFIRMED_SUCCESS,
                            "Please click save in the upper right hand corner.");
                    }
                }
            }

            // Tier 2: Generic semantic check — any non-trivial string value (unknown/future providers).
            // Skips metadata-only fields that are present in every response regardless of success.
            for (Map.Entry<?, ?> entry : body.entrySet()) {
                String key = String.valueOf(entry.getKey());
                if ("id".equals(key) || "model".equals(key) || "object".equals(key) || "created".equals(key)) {
                    continue;
                }
                Object value = entry.getValue();
                if (value instanceof String && ((String) value).length() > 10) {
                    return new ValidationResult(ValidationStatus.UNVERIFIED_SUCCESS,
                        "Connection appears successful but response format is unrecognized. " +
                        "Please verify this endpoint works correctly before saving.");
                }
            }

            // Tier 3: Response received but no completion data found in any recognized format
            return new ValidationResult(ValidationStatus.CONFIRMED_FAILURE,
                "Connection responded but no completion data was found in the response. " +
                "Check that the correct completion model name is configured.");
        }
    }

    /**
     * Returns true when the message is an identity or capability question about Dela.
     * Used to exclude these from the ? catch-all DOCUMENT_SEARCH route in classifyMessageIntent() (Fix C).
     * Covers variants not caught by the Step 2 SYSTEM_HELP patterns (Fix A).
     */
    private boolean isIdentityQuery(String lower) {
        return lower.contains("are you")
            || lower.contains("is this system")
            || lower.contains("your purpose")
            || lower.contains("describe yourself")
            || lower.contains("what's your")
            || lower.contains("whats your");
    }

    /**
     * Returns true when the LLM signals it could not answer from the provided context.
     * Used to suppress Sources disclosure on no-answer responses.
     * The exact fallback phrase is enforced by the system prompt (Fix 2).
     */
    private boolean isNoAnswerResponse(String llmContent) {
        if (llmContent == null) return true;
        String lower = llmContent.toLowerCase();
        return lower.contains("don't have any relevant information")
            || lower.contains("do not have any relevant information")
            || lower.contains("no relevant information")
            || lower.contains("cannot find")
            || lower.contains("not found in")
            || lower.contains("no information about")
            || lower.contains("i couldn't find");
    }
}
