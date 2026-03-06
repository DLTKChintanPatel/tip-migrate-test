package com.tiptech.dela.batch;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.retry.RetryCallback;
import org.springframework.retry.RetryContext;
import org.springframework.retry.RetryListener;
import org.springframework.stereotype.Component;

/**
 * Retry Listener to detect and log retry attempts for transaction rollbacks
 *
 * CRITICAL: This catches retry attempts that the WriteListener might miss.
 * Logs every retry attempt with full context.
 *
 * @author Ramesh Kumar
 * @version 1.0.0
 */
@Component
public class DMSDocumentRetryListener implements RetryListener {

    private static final Logger logger = LogManager.getLogger(DMSDocumentRetryListener.class);

    @Override
    public <T, E extends Throwable> boolean open(RetryContext context, RetryCallback<T, E> callback) {
        // Called before first attempt
        return true; // true = allow retry
    }

    @Override
    public <T, E extends Throwable> void onError(RetryContext context, RetryCallback<T, E> callback, Throwable throwable) {
        int retryCount = context.getRetryCount();

        logger.error("═══════════════════════════════════════════════════════════════");
        logger.error("RETRY LISTENER: Retry attempt #{} triggered", retryCount);
        logger.error("═══════════════════════════════════════════════════════════════");
        logger.error("Exception type: {}", throwable.getClass().getName());
        logger.error("Exception message: {}", throwable.getMessage());
        logger.error("Retry context: {}", context);
        logger.error("Stack trace:", throwable);
        logger.error("═══════════════════════════════════════════════════════════════");

        // Log which document is being retried (if available in context)
        if (context.getAttribute("item") != null) {
            logger.error("Retrying item: {}", context.getAttribute("item"));
        }
    }

    @Override
    public <T, E extends Throwable> void close(RetryContext context, RetryCallback<T, E> callback, Throwable throwable) {
        int retryCount = context.getRetryCount();

        if (throwable != null) {
            // All retries exhausted - final failure
            logger.error("═══════════════════════════════════════════════════════════════");
            logger.error("RETRY LISTENER: ✗ ALL RETRIES EXHAUSTED after {} attempts", retryCount);
            logger.error("═══════════════════════════════════════════════════════════════");
            logger.error("Final exception: {}", throwable.getMessage());
            logger.error("Item will be SKIPPED");
            logger.error("═══════════════════════════════════════════════════════════════");
        } else if (retryCount > 0) {
            // Retry succeeded
            logger.info("═══════════════════════════════════════════════════════════════");
            logger.info("RETRY LISTENER: ✓ RETRY SUCCEEDED after {} attempts", retryCount);
            logger.info("═══════════════════════════════════════════════════════════════");
        }
    }
}
