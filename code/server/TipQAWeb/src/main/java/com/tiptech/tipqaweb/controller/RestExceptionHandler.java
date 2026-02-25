// LINT_TAG B2F5E8A9C4D7F1A3E6B9D2C5F8A1E4D7B0C3F6A9E2D5C8B1F4A7E0D3C6B9F2
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.TestInspectValidationResponseDTO;
import com.tiptech.tipqaservices.error.OptimisticLockException;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.ResponseStatus;

/**
 * REST API exception handler to ensure JSON error responses
 * Fixes Bug 2305270 - HTML error pages for API endpoints
 *
 * @author Claude Code AI Assistant
 */
@ControllerAdvice(basePackages = "com.tiptech.tipqaweb.controller")
public class RestExceptionHandler {

    final static Logger logger = LogManager.getLogger(RestExceptionHandler.class);

    /**
     * Issue 2407204: Generic handler for optimistic lock conflicts across ALL modules.
     * Fires for any controller endpoint that does not catch OptimisticLockException itself.
     * For future modules, simply let OptimisticLockException propagate — this handler
     * will return the consistent error message automatically.
     */
    @ExceptionHandler(OptimisticLockException.class)
    @ResponseStatus(HttpStatus.CONFLICT)
    @ResponseBody
    public TestInspectValidationResponseDTO handleOptimisticLockException(OptimisticLockException ex) {
        logger.warn("Optimistic lock conflict: {}", ex.getMessage());

        TestInspectValidationResponseDTO errorResponse = new TestInspectValidationResponseDTO();
        errorResponse.setValidated(false);
        errorResponse.setMessage(ex.getMessage());
        errorResponse.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);

        return errorResponse;
    }

    /**
     * Handles HTTP 400 Bad Request errors (JSON parsing failures)
     */
    @ExceptionHandler(HttpMessageNotReadableException.class)
    @ResponseStatus(HttpStatus.OK) // Return 200 for backward compatibility
    @ResponseBody
    public TestInspectValidationResponseDTO handleHttpMessageNotReadable(HttpMessageNotReadableException ex) {
        logger.error("HTTP 400 - Bad Request: " + ex.getMessage(), ex);

        TestInspectValidationResponseDTO errorResponse = new TestInspectValidationResponseDTO();
        errorResponse.setValidated(false);
        errorResponse.setMessage("Invalid request format: " + ex.getMessage());
        errorResponse.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);

        return errorResponse;
    }

    /**
     * Handles all other exceptions
     */
    @ExceptionHandler(Exception.class)
    @ResponseStatus(HttpStatus.OK)
    @ResponseBody
    public TestInspectValidationResponseDTO handleAllExceptions(Exception ex) {
        logger.error("Exception caught by RestExceptionHandler: " + ex.getMessage(), ex);

        TestInspectValidationResponseDTO errorResponse = new TestInspectValidationResponseDTO();
        errorResponse.setValidated(false);
        errorResponse.setMessage("An error occurred: " + (ex.getMessage() != null ? ex.getMessage() : ex.getClass().getSimpleName()));
        errorResponse.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);

        return errorResponse;
    }

    /**
     * Handles IllegalArgumentException
     */
    @ExceptionHandler(IllegalArgumentException.class)
    @ResponseStatus(HttpStatus.OK)
    @ResponseBody
    public TestInspectValidationResponseDTO handleIllegalArgument(IllegalArgumentException ex) {
        logger.error("IllegalArgumentException: " + ex.getMessage(), ex);

        TestInspectValidationResponseDTO errorResponse = new TestInspectValidationResponseDTO();
        errorResponse.setValidated(false);
        errorResponse.setMessage("Invalid request: " + ex.getMessage());
        errorResponse.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);

        return errorResponse;
    }
}
