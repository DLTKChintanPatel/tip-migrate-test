// LINT_TAG DB5CE8613B11B54B4B24748FD9E0E520C75BEF3D31533B3EDD43C1E218117CB8
package com.tiptech.tipqaservices.dto.migration;

public class MigrationLoggerService {
    public void info(String message) {
        log("INFO: " + message);
    }

    public void warning(String message) {
        log("WARNING: " + message);
    }

    public void error(String message, Exception ex) {
        log("ERROR: " + message);
    }

    public void error(String message, Throwable ex) {
        log("ERROR: " + message);
    }

    public void debug(String message) {
        log("DEBUG: " + message);
    }

    public void log(String message) {
        System.out.println(message);
    }
}
