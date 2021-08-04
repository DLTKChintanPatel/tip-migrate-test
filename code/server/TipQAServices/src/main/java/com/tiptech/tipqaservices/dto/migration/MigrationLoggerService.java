// LINT_TAG 25F960CD21B1971E4F41AFDAEE1FE60B303032A17B18E6E32500DAF53539C20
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

    public void debug(String message) {
        log("DEBUG: " + message);
    }

    public void log(String message) {
        System.out.println(message);
    }
}
