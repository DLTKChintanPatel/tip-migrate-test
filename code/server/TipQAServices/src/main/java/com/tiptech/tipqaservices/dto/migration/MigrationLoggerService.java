// LINT_TAG DB5CE8613B11B54B4B24748FD9E0E520C75BEF3D31533B3EDD43C1E218117CB8
package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.dao.GExportImportLogDAO;
import com.tiptech.tipqadatamodel.domain.GExportImportLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import java.util.ArrayList;
import java.util.List;

public class MigrationLoggerService {
    final static Logger logger = LogManager.getLogger( MigrationLoggerService.class );

    public static int EXPORT_IMPORT_LOG_FLUSH_LIMIT = 100;
    public static int LOG_TRACE_LIMIT = 255;
    private final List<GExportImportLog> logs = new ArrayList<>();

    private final GExportImportLogDAO exportImportLogDAO;
    private final DateUtils dateUtils;
    private final String businessUnit;

    public MigrationLoggerService(GExportImportLogDAO exportImportLogDAO, DateUtils dateUtils, String businessUnit) {
        this.exportImportLogDAO = exportImportLogDAO;
        this.dateUtils = dateUtils;
        this.businessUnit = businessUnit;
    }

    public void info(String message) {
        log(message, EnumTypes.EXPORT_IMPORT_LOG_LEVEL.DETAIL);
    }

    public void warning(String message) {
        log(message, EnumTypes.EXPORT_IMPORT_LOG_LEVEL.WARNING);
    }

    public void exception(String message, Throwable ex) {
        String exceptionMessage = ex == null ? "" :( " - " + ex.getMessage());
        log(message + exceptionMessage, EnumTypes.EXPORT_IMPORT_LOG_LEVEL.EXCEPTION);
        if(ex != null) {
            logger.error(message + exceptionMessage);
            ex.printStackTrace();
        }
    }

    public void debug(String message) {
        log(message, EnumTypes.EXPORT_IMPORT_LOG_LEVEL.DEBUG);
    }

    private void log(String message, EnumTypes.EXPORT_IMPORT_LOG_LEVEL logLevel) {
        GExportImportLog exportImportLog = new GExportImportLog();
        exportImportLog.setLogTrace(truncateTrace(message));
        exportImportLog.setBusinessUnit(businessUnit);
        exportImportLog.setLogDate(dateUtils.getCurrentUTCDate());
        exportImportLog.setLogLevel(logLevel.getValue());

        pushLog(exportImportLog);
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
