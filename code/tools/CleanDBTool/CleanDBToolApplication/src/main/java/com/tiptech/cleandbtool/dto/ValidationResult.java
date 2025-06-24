package com.tiptech.cleandbtool.dto;


public class ValidationResult {

    private final boolean valid;
    private final String errorMessage;
    private final String sanitizedUrl;

    public ValidationResult(boolean valid, String errorMessage, String sanitizedUrl) {
        this.valid = valid;
        this.errorMessage = errorMessage;
        this.sanitizedUrl = sanitizedUrl;
    }

    public boolean isValid() {
        return valid;
    }

    public String getErrorMessage() {
        return errorMessage;
    }

    public String getSanitizedUrl() {
        return sanitizedUrl;
    }
}
