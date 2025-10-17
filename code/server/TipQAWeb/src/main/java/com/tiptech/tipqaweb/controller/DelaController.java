// LINT_TAG AUTO_GENERATED
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.service.UserInfo;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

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
 * @author TIP Development Team
 * @version 1.0.0
 */
@RestController
public class DelaController {

    private static final Logger logger = LogManager.getLogger(DelaController.class);

    @Autowired
    private UserInfo userInfo;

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
            logger.info("Agent Card requested by user: {}", userInfo.getLoginId());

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
    @RequestMapping(value = "/sm/dela", method = RequestMethod.POST, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> handleDelaRequest(
            @RequestBody Map<String, Object> requestBody,
            HttpServletRequest request,
            HttpServletResponse response) {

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

            logger.info("Dela JSON-RPC request - Method: {}, User: {}, Session: {}",
                    method, userInfo.getLoginId(), request.getSession().getId());
            logger.debug("Request params: {}", params);

            // Route to appropriate handler based on method
            switch (method) {
                case "message/send":
                    return handleMessageSend(params, id, request);

                case "message/stream":
                    return handleMessageStream(params, id, request, response);

                case "tasks/get":
                    return handleTaskGet(params, id, request);

                case "tasks/cancel":
                    return handleTaskCancel(params, id, request);

                case "tasks/resubscribe":
                    return handleTaskResubscribe(params, id, request, response);

                case "tasks/pushNotificationConfig/set":
                    return handleSetPushNotificationConfig(params, id, request);

                case "tasks/pushNotificationConfig/get":
                    return handleGetPushNotificationConfig(params, id, request);

                default:
                    logger.warn("Unsupported JSON-RPC method: {}", method);
                    return ResponseEntity.ok(createErrorResponse(-32601, "Method not found: " + method, id));
            }

        } catch (Exception e) {
            logger.error("Error processing Dela request", e);
            Object id = requestBody != null ? requestBody.get("id") : null;
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse(-32603, "Internal error: " + e.getMessage(), id));
        }
    }

    /**
     * Handle message/send JSON-RPC method
     * Sends a message to the AI assistant and returns a response
     */
    private ResponseEntity<?> handleMessageSend(Object params, Object id, HttpServletRequest request) {
        try {
            // TODO: Implement actual AI service integration
            // For now, return a mock response

            Map<String, Object> result = new HashMap<>();
            result.put("type", "message");

            Map<String, Object> message = new HashMap<>();
            message.put("id", "msg_" + System.currentTimeMillis());
            message.put("role", "assistant");
            message.put("content", "Hello! I'm Dela, your AI assistant. I'm currently in development mode. How can I help you today?");
            message.put("timestamp", System.currentTimeMillis());

            result.put("message", message);

            logger.info("Returning mock response for message/send");

            return ResponseEntity.ok(createSuccessResponse(result, id));

        } catch (Exception e) {
            logger.error("Error in handleMessageSend", e);
            return ResponseEntity.ok(createErrorResponse(-32603, "Error processing message: " + e.getMessage(), id));
        }
    }

    /**
     * Handle message/stream JSON-RPC method
     * Streams responses back using Server-Sent Events (SSE)
     */
    private ResponseEntity<?> handleMessageStream(Object params, Object id, HttpServletRequest request, HttpServletResponse response) {
        try {
            // TODO: Implement SSE streaming
            // For now, return an error indicating streaming is not yet implemented
            logger.warn("message/stream called but streaming is not yet implemented");
            return ResponseEntity.ok(createErrorResponse(-32601, "Streaming not yet implemented", id));

        } catch (Exception e) {
            logger.error("Error in handleMessageStream", e);
            return ResponseEntity.ok(createErrorResponse(-32603, "Error setting up stream: " + e.getMessage(), id));
        }
    }

    /**
     * Handle tasks/get JSON-RPC method
     * Retrieves task status and history
     */
    private ResponseEntity<?> handleTaskGet(Object params, Object id, HttpServletRequest request) {
        try {
            // TODO: Implement task retrieval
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
            // TODO: Implement task cancellation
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
            // TODO: Implement task resubscription with SSE
            logger.warn("tasks/resubscribe called but not yet implemented");
            return ResponseEntity.ok(createErrorResponse(-32601, "Task resubscription not yet implemented", id));

        } catch (Exception e) {
            logger.error("Error in handleTaskResubscribe", e);
            return ResponseEntity.ok(createErrorResponse(-32603, "Error resubscribing to task: " + e.getMessage(), id));
        }
    }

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
}
