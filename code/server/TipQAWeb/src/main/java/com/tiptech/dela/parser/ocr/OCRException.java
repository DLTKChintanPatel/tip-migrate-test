package com.tiptech.dela.parser.ocr;

/**
 * Exception thrown when OCR processing fails.
 *
 * @author Ramesh
 * @version 1.0.0
 * @since 2024-12-29
 */
public class OCRException extends Exception {

    private static final long serialVersionUID = 1L;

    public OCRException(String message) {
        super(message);
    }

    public OCRException(String message, Throwable cause) {
        super(message, cause);
    }

    public OCRException(Throwable cause) {
        super(cause);
    }
}
