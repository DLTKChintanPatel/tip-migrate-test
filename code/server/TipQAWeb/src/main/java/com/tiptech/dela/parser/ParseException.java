package com.tiptech.dela.parser;

/**
 * Exception thrown when document parsing fails.
 *
 * @author Ramesh
 * @version 1.0.0
 * @since 2024-12-29
 */
public class ParseException extends Exception {

    private static final long serialVersionUID = 1L;

    public ParseException(String message) {
        super(message);
    }

    public ParseException(String message, Throwable cause) {
        super(message, cause);
    }

    public ParseException(Throwable cause) {
        super(cause);
    }
}
