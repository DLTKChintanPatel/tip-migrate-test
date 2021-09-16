// LINT_TAG E38C0D26FCDA1182080E3EBCBEA6BC0617D2E4BFC0FBA36430B892CB7750ABDB

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GExportImportLog;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Repository(value = "GExportImportLogDAO")
@Transactional
public class GExportImportLogDAO extends BaseDAO {

    public boolean insert(List<GExportImportLog> logs) {
        return saveObjects(logs);
    }

    public synchronized Long getLogCount(String businessUnit) throws SQLException, IOException {
        long response;

        StringBuilder sql = new StringBuilder(1024);
        sql.append("select COUNT(1) ");
        sql.append("from G_EXPORT_IMPORT_LOG ");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" WITH(READPAST) ");
        }
        sql.append("where BUSINESS_UNIT = :businessUnit ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        response = Long.parseLong(String.valueOf(query.uniqueResult()));
        return response;
    }

    public synchronized List<GExportImportLog> getExportImportLogs(String businessUnit,
                                                      long skipRows, Long takeRows) throws SQLException, IOException {
        List<GExportImportLog> response = new ArrayList();

        StringBuilder sql = new StringBuilder(1024);
        sql.append("select LOG_DATE, LOG_TRACE, G_EXPORT_IMPORT_LOG_PK ");
        sql.append("from G_EXPORT_IMPORT_LOG ");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" WITH(NOLOCK) ");
        }
        sql.append("where BUSINESS_UNIT = :businessUnit ");
        sql.append(" order by LOG_DATE DESC, G_EXPORT_IMPORT_LOG_PK DESC ");
        sql.append(" OFFSET :skipRows ROWS ");
        if(takeRows != null) {
            sql.append(" FETCH NEXT :takeRows ROWS ONLY ");
        } else {
            sql.append(" FETCH NEXT 100000 ROWS ONLY ");
        }
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("skipRows", skipRows);
        if(takeRows != null) {
            query.setParameter("takeRows", takeRows);
        }

        List<Object[]> logs = query.list();
        for (Object[] queryResult : logs) {
            response.add(convertExportImportResultToResponse(queryResult));
        }

        return response;
    }

    private GExportImportLog convertExportImportResultToResponse(Object[] log) {
        GExportImportLog exportImportLog = new GExportImportLog();
        exportImportLog.setLogDate((Date) log[0]);
        exportImportLog.setLogTrace(StringHelper.getStringValueFromQueryResult(log[1]));
        exportImportLog.setGExportImportLogPk((log[2] != null) ? ((BigDecimal) log[2]).longValueExact() : 0L);
        return exportImportLog;
    }
}
