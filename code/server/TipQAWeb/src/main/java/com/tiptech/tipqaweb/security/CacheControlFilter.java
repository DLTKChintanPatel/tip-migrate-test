package com.tiptech.tipqaweb.security;

import java.io.IOException;
import javax.servlet.FilterChain;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.web.filter.OncePerRequestFilter;

/**
 * Filter that adds cache control headers to prevent browser caching
 * This ensures users always get the latest version of resources without manually clearing cache
 */
public class CacheControlFilter extends OncePerRequestFilter {

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {
        
        // Add cache control headers to prevent caching
        response.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
        response.setHeader("Pragma", "no-cache");
        response.setHeader("Expires", "0");
        
        // Continue with the filter chain
        filterChain.doFilter(request, response);
    }
    
    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        // Apply this filter only to client resources that need to be updated immediately
        String path = request.getRequestURI();
        
        // Only apply no-cache headers to HTML, JS, and CSS files
        return !(path.endsWith(".html") || path.endsWith(".js") || path.endsWith(".css") || 
                 path.equals("/") || path.equals("/index.spa.html") || path.equals("/login.html"));
    }
}