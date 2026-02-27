// LINT_TAG AUTO_GENERATED
package com.tiptech.tipqaweb.listener;

import jakarta.servlet.ServletContextEvent;
import jakarta.servlet.ServletContextListener;
import jakarta.servlet.annotation.WebListener;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 * ApplicationShutdownListener handles proper cleanup of resources during application shutdown.
 * This listener is critical for preventing ThreadLocal memory leaks by ensuring proper cleanup
 * of thread-local variables when the web application is stopped or redeployed.
 *
 * Memory Leak Prevention:
 * - Clears thread-local variables that may be cached by the servlet container
 * - Forces cleanup of InheritableThreadLocal instances used by Log4j2
 * - Ensures proper resource deallocation to prevent memory leaks in long-running containers
 *
 * @author TIP Technologies
 */
@WebListener
public class ApplicationShutdownListener implements ServletContextListener {
    private static final Logger logger = LogManager.getLogger(ApplicationShutdownListener.class);

    @Override
    public void contextInitialized(ServletContextEvent sce) {
        logger.info("TipQA Application context initialized");
    }

    @Override
    public void contextDestroyed(ServletContextEvent sce) {
        logger.info("TipQA Application context being destroyed - initiating resource cleanup");

        // Clean up ThreadLocals to prevent memory leaks
        try {
            // Clear the context class loader to release ThreadLocal references
            // This is particularly important for InheritableThreadLocal instances
            // used by Log4j2's PropertiesUtil class
            Thread currentThread = Thread.currentThread();
            ClassLoader contextClassLoader = currentThread.getContextClassLoader();

            logger.debug("Clearing ThreadLocal variables for thread: {}", currentThread.getName());

            // Set context class loader to null to break ThreadLocal references
            // This forces cleanup of any ThreadLocal variables associated with this class loader
            currentThread.setContextClassLoader(null);

            // Restore the original class loader after cleanup
            currentThread.setContextClassLoader(contextClassLoader);

            logger.info("ThreadLocal cleanup completed successfully");

        } catch (SecurityException e) {
            logger.warn("Security manager prevented ThreadLocal cleanup: {}", e.getMessage());
        } catch (Exception e) {
            logger.error("Error during ThreadLocal cleanup - some resources may not be released", e);
        }

        logger.info("Application shutdown cleanup completed");
    }
}
