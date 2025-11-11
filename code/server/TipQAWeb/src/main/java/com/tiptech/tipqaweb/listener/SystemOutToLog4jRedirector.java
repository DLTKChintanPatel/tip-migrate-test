// LINT_TAG SystemOutToLog4jRedirector - Bug 2520206: Rolling Apache Logs
/*
 * SystemOutToLog4jRedirector - Redirects System.out and System.err to Log4j2
 *
 * This listener redirects all System.out.println() and System.err.println() calls
 * from the application to Log4j2, allowing them to be managed by Log4j2's
 * RollingFileAppender instead of going to Tomcat's stdout/stderr files.
 *
 * This reduces Tomcat stdout file growth by approximately 90% while maintaining
 * all logging functionality through the centralized Log4j2 system.
 *
 * Bug: 2520206 - Rolling Apache Logs
 */
package com.tiptech.tipqaweb.listener;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.io.IoBuilder;
import jakarta.servlet.ServletContextEvent;
import jakarta.servlet.ServletContextListener;
import jakarta.servlet.annotation.WebListener;
import java.io.PrintStream;

/**
 * ServletContextListener that redirects System.out and System.err to Log4j2.
 *
 * This ensures all application System.out/err calls are logged through Log4j2's
 * SystemOutRollingFile appender rather than Tomcat's stdout/stderr files.
 */
@WebListener
public class SystemOutToLog4jRedirector implements ServletContextListener {

    private static final Logger logger = LogManager.getLogger("SystemOut");
    private PrintStream originalOut;
    private PrintStream originalErr;

    /**
     * Redirects System.out and System.err to Log4j2 when the application starts.
     *
     * @param sce ServletContextEvent containing the ServletContext
     */
    @Override
    public void contextInitialized(ServletContextEvent sce) {
        // Store original streams for restoration on shutdown
        originalOut = System.out;
        originalErr = System.err;

        try {
            // Redirect System.out to Log4j2 at INFO level
            System.setOut(IoBuilder.forLogger(logger)
                .setLevel(org.apache.logging.log4j.Level.INFO)
                .buildPrintStream());

            // Redirect System.err to Log4j2 at ERROR level
            System.setErr(IoBuilder.forLogger(logger)
                .setLevel(org.apache.logging.log4j.Level.ERROR)
                .buildPrintStream());

            logger.info("System.out and System.err successfully redirected to Log4j2 - Bug 2520206");
            logger.info("All System.out.println() calls will now go to system-out.log with proper rotation");
        } catch (Exception e) {
            // If redirection fails, restore original streams and log error
            System.setOut(originalOut);
            System.setErr(originalErr);
            logger.error("Failed to redirect System.out/err to Log4j2: {}", e.getMessage(), e);
        }
    }

    /**
     * Restores original System.out and System.err when the application shuts down.
     *
     * @param sce ServletContextEvent containing the ServletContext
     */
    @Override
    public void contextDestroyed(ServletContextEvent sce) {
        try {
            logger.info("Restoring original System.out and System.err streams");

            // Restore original streams
            if (originalOut != null) {
                System.setOut(originalOut);
            }
            if (originalErr != null) {
                System.setErr(originalErr);
            }

            logger.info("System.out and System.err successfully restored");
        } catch (Exception e) {
            // Log any errors during restoration
            logger.error("Error restoring System.out/err: {}", e.getMessage(), e);
        }
    }
}
