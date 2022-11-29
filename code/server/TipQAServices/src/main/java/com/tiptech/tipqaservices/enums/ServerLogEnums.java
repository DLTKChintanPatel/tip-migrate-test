// LINT_TAG 3DBF5534C4CDE06D0A2F5819367F68B0CEE7767EB2DB5069926AF517E11EEEF9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.enums;

/**
 *
 * @author Enosis
 */
public enum ServerLogEnums {
    TRACE ("TRACE"),
    DEBUG ("DEBUG"),
    INFO ("INFO"),
    ERROR ("ERROR");

    private final String value;
    private ServerLogEnums(String value) {
        this.value = value;
    }
    public String getValue() {
        return value;
    }

    public boolean isLowerOrEqualPrecedent(String logLevel) {
        ServerLogEnums logEnums = ServerLogEnums.valueOf(logLevel);
        return this.ordinal() <= logEnums.ordinal();
    }

    public boolean isLowerOrEqualPrecedent(ServerLogEnums logEnums) {
        return this.ordinal() <= logEnums.ordinal();
    }

    public static String getLogLevelRegex(String logLevel) {
        String logLevelRegex = "";
        for ( ServerLogEnums logEnums: ServerLogEnums.values()) {
            if (logEnums.isLowerOrEqualPrecedent(logLevel)) {
                if (logLevelRegex.length() > 0) {
                    logLevelRegex = logLevelRegex.concat("|");
                }
                logLevelRegex = logLevelRegex.concat(logEnums.value);
            }
        }

        if (logLevelRegex.length() > 0)
        logLevelRegex = "(".concat(logLevelRegex.concat(")"));
        return  logLevelRegex;
    }

}
