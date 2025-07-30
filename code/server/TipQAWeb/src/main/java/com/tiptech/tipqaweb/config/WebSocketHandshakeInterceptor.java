// LINT_TAG WEBSOCKET_HANDSHAKE_INTERCEPTOR_FOR_SESSION_MANAGEMENT
package com.tiptech.tipqaweb.config;

import com.tiptech.tipqaweb.service.WebSocketSessionRegistry;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.server.ServerHttpRequest;
import org.springframework.http.server.ServerHttpResponse;
import org.springframework.http.server.ServletServerHttpRequest;
import org.springframework.web.socket.WebSocketHandler;
import org.springframework.web.socket.server.HandshakeInterceptor;

import jakarta.servlet.http.HttpSession;
import java.util.Map;

public class WebSocketHandshakeInterceptor implements HandshakeInterceptor {

    private static final Logger logger = LoggerFactory.getLogger(WebSocketHandshakeInterceptor.class);

    private final WebSocketSessionRegistry sessionRegistry;

    public WebSocketHandshakeInterceptor(WebSocketSessionRegistry sessionRegistry) {
        this.sessionRegistry = sessionRegistry;
    }

    @Override
    public boolean beforeHandshake(
            ServerHttpRequest request, 
            ServerHttpResponse response,
            WebSocketHandler wsHandler, 
            Map<String, Object> attributes) throws Exception {
        
        try {
            // Extract HTTP session information
            if (request instanceof ServletServerHttpRequest) {
                ServletServerHttpRequest servletRequest = (ServletServerHttpRequest) request;
                HttpSession httpSession = servletRequest.getServletRequest().getSession(false);
                
                if (httpSession != null) {
                    String sessionId = httpSession.getId();
                    Object userIdObj = httpSession.getAttribute("userId");
                    Object usernameObj = httpSession.getAttribute("username");
                    
                    String userId = userIdObj != null ? userIdObj.toString() : "anonymous";
                    String username = usernameObj != null ? usernameObj.toString() : "anonymous";
                    
                    // Store session information in WebSocket attributes
                    attributes.put("HTTP_SESSION_ID", sessionId);
                    attributes.put("USER_ID", userId);
                    attributes.put("USERNAME", username);
                    
                    // Extract client information
                    String remoteAddress = getClientIpAddress(servletRequest);
                    String userAgent = servletRequest.getHeaders().getFirst("User-Agent");
                    
                    attributes.put("REMOTE_ADDRESS", remoteAddress);
                    attributes.put("USER_AGENT", userAgent);
                    
                    logger.info("WebSocket handshake initiated for user '{}' from session '{}' at '{}'", 
                        username, sessionId, remoteAddress);
                    
                    return true;
                } else {
                    logger.warn("WebSocket handshake rejected: No valid HTTP session found");
                    return false;
                }
            }
            
            logger.warn("WebSocket handshake rejected: Invalid request type");
            return false;
            
        } catch (Exception e) {
            logger.error("Error during WebSocket handshake: {}", e.getMessage(), e);
            return false;
        }
    }

    @Override
    public void afterHandshake(
            ServerHttpRequest request, 
            ServerHttpResponse response,
            WebSocketHandler wsHandler, 
            Exception exception) {
        
        if (exception != null) {
            logger.error("WebSocket handshake completed with error: {}", exception.getMessage(), exception);
        } else {
            logger.debug("WebSocket handshake completed successfully");
        }
    }

    private String getClientIpAddress(ServletServerHttpRequest request) {
        String xRealIp = request.getHeaders().getFirst("X-Real-IP");
        if (xRealIp != null && !xRealIp.isEmpty() && !"unknown".equalsIgnoreCase(xRealIp)) {
            return xRealIp;
        }
        
        String xForwardedFor = request.getHeaders().getFirst("X-Forwarded-For");
        if (xForwardedFor != null && !xForwardedFor.isEmpty() && !"unknown".equalsIgnoreCase(xForwardedFor)) {
            // Get the first IP address in case of multiple forwarded IPs
            return xForwardedFor.split(",")[0].trim();
        }
        
        String proxyClientIP = request.getHeaders().getFirst("Proxy-Client-IP");
        if (proxyClientIP != null && !proxyClientIP.isEmpty() && !"unknown".equalsIgnoreCase(proxyClientIP)) {
            return proxyClientIP;
        }
        
        String wlProxyClientIP = request.getHeaders().getFirst("WL-Proxy-Client-IP");
        if (wlProxyClientIP != null && !wlProxyClientIP.isEmpty() && !"unknown".equalsIgnoreCase(wlProxyClientIP)) {
            return wlProxyClientIP;
        }
        
        // Fall back to remote address
        return request.getRemoteAddress() != null ? request.getRemoteAddress().getAddress().getHostAddress() : "unknown";
    }
}