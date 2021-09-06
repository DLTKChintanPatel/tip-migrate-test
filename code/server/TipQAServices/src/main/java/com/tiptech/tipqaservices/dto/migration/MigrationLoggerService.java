// LINT_TAG DB5CE8613B11B54B4B24748FD9E0E520C75BEF3D31533B3EDD43C1E218117CB8
package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.dao.GExportImportLogDAO;
import com.tiptech.tipqadatamodel.domain.GExportImportLog;
import com.tiptech.tipqadatamodel.util.DateUtils;

import java.util.ArrayList;
import java.util.List;

public class MigrationLoggerService {

    public static int EXPORT_IMPORT_LOG_FLUSH_LIMIT = 100;
    public static int LOG_TRACE_LIMIT = 255;
    private List<GExportImportLog> logs = new ArrayList<>();

    private GExportImportLogDAO exportImportLogDAO;
    private DateUtils dateUtils;
    private String businessUnit;

    public MigrationLoggerService(GExportImportLogDAO exportImportLogDAO, DateUtils dateUtils, String businessUnit) {
        this.exportImportLogDAO = exportImportLogDAO;
        this.dateUtils = dateUtils;
        this.businessUnit = businessUnit;
    }

    public void info(String message) {
        log("INFO: " + message);
    }

    public void warning(String message) {
        log("WARNING: " + message);
    }

    public void error(String message, Throwable ex) {
        log("ERROR: " + message);
        if(ex != null) {
            ex.printStackTrace();
        }
    }

    public void debug(String message) {
        log("DEBUG: " + message);
    }

    public void log(String message) {
        GExportImportLog exportImportLog = new GExportImportLog();
        exportImportLog.setLogTrace(truncateTrace(message));
        exportImportLog.setBusinessUnit(businessUnit);
        exportImportLog.setLogDate(dateUtils.getCurrentUTCDate());

        pushLog(exportImportLog);
        System.out.println(message);
    }

    private String truncateTrace(String trace) {
        return (trace.length() > LOG_TRACE_LIMIT) ? (trace.substring(0, LOG_TRACE_LIMIT - 3) + "...") : trace;
    }

    private void pushLog(GExportImportLog exportImportLog) {
        logs.add(exportImportLog);
        if (logs.size() >= EXPORT_IMPORT_LOG_FLUSH_LIMIT) {
            insertPendingLogsIntoDB();
        }
    }

    public void insertPendingLogsIntoDB() {
        if(!logs.isEmpty()) {
            exportImportLogDAO.insert(logs);
            logs.clear();
        }
    }
}
