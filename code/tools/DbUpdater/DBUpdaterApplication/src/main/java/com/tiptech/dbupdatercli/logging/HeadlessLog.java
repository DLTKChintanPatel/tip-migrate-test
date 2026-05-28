package com.tiptech.dbupdatercli.logging;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public final class HeadlessLog {
    private static final Logger LOG = LoggerFactory.getLogger("DbMigrator");

    private HeadlessLog() {}

    public static void appendLog(String text) {
        LOG.info(text);
    }

    public static void appendLog(String text, Throwable ex) {
        LOG.error(text, ex);
    }
}
