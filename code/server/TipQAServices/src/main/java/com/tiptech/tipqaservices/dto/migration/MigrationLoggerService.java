// LINT_TAG B88892B3ADDFF42D7F23D7217F08DF13DD77E597CA1A63B6E539EBD0190E35FD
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
