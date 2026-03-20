package com.tiptech.tipqaweb.security;

import java.io.IOException;
import java.util.regex.Pattern;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

/**
 * Filter that adds cache control headers to static assets.
 * Hashed JS/CSS files (e.g. main.abc12345.js) are cached long-term since their
 * filename changes whenever content changes. HTML and un-hashed files always revalidate.
 */
@Component
public class CacheControlFilter extends OncePerRequestFilter {

    private static final Pattern HASHED_ASSET_PATTERN =
        Pattern.compile(".*[-.]([A-Za-z0-9]{8,})\\.(js|css)$");

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {

        String path = request.getRequestURI();

        if (isHashedStaticAsset(path)) {
            // Content-addressed file: safe to cache for 1 year
            response.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        } else {
            // HTML and un-hashed files: always revalidate
            response.setHeader("Cache-Control", "no-cache, must-revalidate");
            response.setHeader("Pragma", "no-cache");
            response.setHeader("Expires", "0");
        }

        filterChain.doFilter(request, response);
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        String path = request.getRequestURI();
        return !(path.endsWith(".html") || path.endsWith(".js") || path.endsWith(".css"));
    }

    /**
     * Returns true for JS/CSS files whose name contains a content hash segment
     * (8+ alphanumeric characters), separated by either a dot or a hyphen.
     * Handles both Angular-style (main.a1b2c3d4.js) and webpack/Vite-style (chunk-XU6TUIZ2.js).
     */
    private boolean isHashedStaticAsset(String path) {
        return (path.endsWith(".js") || path.endsWith(".css"))
            && HASHED_ASSET_PATTERN.matcher(path).matches();
    }
}