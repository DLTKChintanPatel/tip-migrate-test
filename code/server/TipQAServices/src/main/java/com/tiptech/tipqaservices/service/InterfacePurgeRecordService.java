// LINT_TAG F419B7BD81AE970DAAB2882297DA2BA27E2A199C20FE61EDA70B18220EE11A77
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceReportsDAO;
import com.tiptech.tipqadatamodel.domain.TEmailOptions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Objects;

import static java.util.Objects.isNull;

@Repository(value = "InterfacePurgeRecordService")
public class InterfacePurgeRecordService {

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private InterfaceDAO interfaceDAO;

    @Autowired
    private InterfaceReportsDAO interfaceReportsDAO;

    private final Long NO_OF_BUFFER_DAYS_FOR_CHILD_TABLE = 5L;

    final static Logger logger = LogManager.getLogger(InterfacePurgeRecordService.class);

    private Date getPurgeRecordDate(AgentInfoDTO agentInfoDTO) throws Exception {
        return getPurgeRecordDate(agentInfoDTO, false);
    }
    private Date getPurgeRecordDate(AgentInfoDTO agentInfo, boolean isChildTable) throws Exception {
        Long purgeRecordOlderThanDays = null;
        if (EnumTypes.BACKGROUND_AGENT.getType(agentInfo.getAgentType()) == EnumTypes.BACKGROUND_AGENT.ESCALATION) {
            TEmailOptions tEmailOptions = interfaceReportsDAO.getEmailOptions(agentInfo.getBusinessUnit());
            if (!isNull(tEmailOptions) && !isNull(tEmailOptions.smtpEmailPurgeDays)) {
                purgeRecordOlderThanDays = tEmailOptions.smtpEmailPurgeDays;
            }
        } else {
            purgeRecordOlderThanDays = agentInfo.getAgentOptions().interfaceAgentOptions.noOfDaysToPurgeSuccRec;
        }
        return isNull(purgeRecordOlderThanDays) ? null : calculatePurgeRecordDate(purgeRecordOlderThanDays + (isChildTable ? NO_OF_BUFFER_DAYS_FOR_CHILD_TABLE : 0L));
    }

    private Date calculatePurgeRecordDate(Long purgeRecordOlderThanDays) {
        Date currentDate = dateUtils.getCurrentUTCDate();
        Date purgeDate = dateUtils.addDay(currentDate, -purgeRecordOlderThanDays.intValue());
        return purgeDate;
    }

    private List<String> getTableNames(String agentType) {
        List<String> tableList = new ArrayList<>();
        switch (EnumTypes.BACKGROUND_AGENT.getType(agentType)) {
            case ASL:
                tableList.add("STG_ASL");
                tableList.add("STG_ASL_STATUS");
                break;
            case BOM:
                tableList.add("STG_BOM_UPPER");
                break;
            case COMMODITY:
                tableList.add("STG_COMM_CODE");
                break;
            case CONTRACT:
                tableList.add("STG_PROJECT");
                break;
            case CUSTOMER:
                tableList.add("STG_CUSTOMER");
                break;
            case ITEM_MASTER:
                tableList.add("STG_ITEM_MASTER");
                break;
            case PO_LINE:
                tableList.add("STG_CLAUSE_CODE");
                tableList.add("STG_PO_LINE_ITEM");
                break;
            case RECEIVER:
                tableList.add("STG_LOCATION_CODES");
                tableList.add("STG_RECEIVER");
                break;
            case REPAIR_ORDER:
                tableList.add("STG_REPAIR_ORDER");
                break;
            case ROUTING:
                tableList.add("STG_ROUTE_CODE");
                tableList.add("STG_OPERATION");
                break;
            case VENDOR:
                tableList.add("STG_VENDOR");
                break;
            case WORK_ORDER:
                tableList.add("STG_WORK_ORDER");
                tableList.add("STG_OPERATION");
                break;
            case DEPARTMENT:
                tableList.add("STG_DEPARTMENT");
                break;
            case OPERATION:
                tableList.add("STG_OPERATION");
                break;
            case WORK_CENTER:
                tableList.add("STG_WORK_CENTER");
                break;
            case PERSONNEL:
                tableList.add("STG_PERSONNEL");
                break;
            case INVENTORY:
                tableList.add("STG_INV_TRANSACTIONS");
                break;
            case RECEIVER_STOCK:
                tableList.add("STG_RECEIVER_STOCK");
                break;
            case NONCONFORMANCE:
                tableList.add("STG_NC_HEADER");
                break;
            case GT_MASTER:
                tableList.add("STG_GAGE_MASTER");
                tableList.add("STG_GT_TST_STATION");
                break;
            case GT_CALIBRATION:
                tableList.add("STG_GT_CAL_RECORD");
                break;
            case SPECIFIC_CRITERIA:
                tableList.add("STG_SPECIFIC_CRITERIA");
                break;
            case SN_CONFIG:
                tableList.add("STG_SN_CONFIG");
                break;
            case ESCALATION:
                tableList.add("G_EMAIL_MSG_WEB");
                break;
            case SN_ASSIGN:
                tableList.add("STG_SERIAL_ASSIGN");
                break;
            case PO_CLAUSE:
                tableList.add("STG_CLAUSE_CODE");
                break;
            default:
                break;
        }
        return tableList;
    }

    public void purgeRecordsForAgent(AgentInfoDTO agentInfo, Long logId) throws Exception {
        List<AgentLogDTO> logs  =  new ArrayList<>();
        try {
            String agentType = agentInfo.getAgentType();
            List<String> tables = getTableNames(agentType);
            Session session = null;
            Transaction tx = null;
            for (String table : tables) {
                try {
                    session = sessionFactory.openSession();
                    tx = session.beginTransaction();
                    purgeParentRecords(session, table, agentInfo, logId, logs);
                    tx.commit();
                } catch (Exception e) {
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "InterfacePurgeRecordService.purgeRecordsForAgent Exception while purging record from" + table , logs);
                    logger.error(e);
                    if (tx != null) {
                        tx.rollback();
                    }
                } finally {
                    if (session != null) {
                        session.close();
                    }
                }
            }
        } catch (Exception e) {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfacePurgeRecordService.purgeRecordsForAgent Exception: " + e.getMessage());
            logger.error("InterfacePurgeRecordService.purgeRecordsForAgent Exception: ", e);
        } finally {
            agentLog.pushAgentLog(logs, true);
        }
    }

    private List<String> getJoinColumns(String tableName) {
        List<String> columns = new ArrayList<>();
        switch (tableName) {
            case "STG_BOM_UPPER":
                columns.add("BOM_UPPER_ID");
                break;
            case "STG_WORK_ORDER":
                columns.add("WORK_ORDER");
                break;
            case "STG_WORK_ORDER_ROUTE_HEADER":
                columns.add("WORK_ORDER_ROUTE_HEADER_ID");
                break;
            case "STG_RECEIVER":
                columns.add("RECEIVER_NUM");
                break;
            case "STG_CUSTOMER":
                columns.add("CUSTOMER_NUMBER");
                break;
            case "STG_PO_LINE_ITEM":
                columns.add("PO_NUMBER");
                break;
            case "STG_VENDOR":
                columns.add("V_NUMBER");
                break;
            case "STG_PERSONNEL":
                columns.add("PERSONNEL_ID");
                break;
            case "STG_NC_HEADER":
                columns.add("HEADER_ID");
                break;
            case "STG_NC_DETAIL":
                columns.add("DETAIL_ID");
                break;
            case "STG_GT_CAL_RECORD":
                columns.add("STG_GT_CAL_RECORD_ID");
                break;
            default:
                break;
        }
        return columns;
    }

    private List<String> getChildTables(String tableName) {
        List<String> tables= new ArrayList<>();
        switch (tableName) {
            case "STG_BOM_UPPER":
                tables.add("STG_BOM_LOWER");
                break;
            case "STG_WORK_ORDER":
                tables.add("STG_BOM_UPPER");
                tables.add("STG_WO_PICK_LIST");
                tables.add("STG_WORK_ORDER_ROUTE_HEADER");
                tables.add("STG_WORK_ORDER_CUSTOMER");
                tables.add("STG_SERIAL_ASSIGN");
                break;
            case "STG_WORK_ORDER_ROUTE_HEADER":
                tables.add("STG_WORK_ORDER_OPERATION_STEPS");
                break;
            case "STG_RECEIVER":
                tables.add("STG_PO_DISTRIBUTIONS");
                tables.add("STG_SERIAL_NUM");
                tables.add("STG_RECEIVER_DATES");
                break;
            case "STG_CUSTOMER":
                tables.add("STG_CUSTOMER_SITES");
                tables.add("STG_CUSTOMER_SITE_CONTACTS");
                break;
            case "STG_PO_LINE_ITEM":
                tables.add("STG_PO_LINE_ITEM_CLAUSE");
                break;
            case "STG_VENDOR":
                tables.add("STG_VENDOR_SITES");
                break;
            case "STG_PERSONNEL":
                tables.add("STG_PERSONNEL_BUM");
                tables.add("STG_PERSONNEL_BUM_JOB");
                break;
            case "STG_NC_HEADER":
                tables.add("STG_NC_DETAIL");
                break;
            case "STG_NC_DETAIL":
                tables.add("STG_NC_SERIAL");
                break;
            case "STG_GT_CAL_RECORD":
                tables.add("STG_GT_CAL_RESULT");
                tables.add("STG_GT_CAL_STD_USED");
            default:
                break;
        }

        return tables;
    }

    private void purgeParentRecords(Session session, String tableName, AgentInfoDTO agentInfo, Long logId, List<AgentLogDTO> logs) throws Exception {
        Date purgeRecordDate = getPurgeRecordDate(agentInfo);

        StringBuilder sql = new StringBuilder(1024);

        sql.append(" DELETE FROM ").append(tableName);
        sql.append(" WHERE  ( R_STATUS = 'D' " );

        String sqlConditions = prepareSqlPurgeConditions(agentInfo, !isNull(purgeRecordDate));
        if (StringHelper.isNullorEmpty(sqlConditions)) {
            return;
        }
        sql.append(sqlConditions);

        if("STG_PERSONNEL".equals(tableName)) {
            sql.append(" AND DFLT_BUSINESS_UNIT = :businessUnit ");
        } else {
            sql.append(" AND BUSINESS_UNIT = :businessUnit ");
        }
        List<String> joinColumns = getJoinColumns(tableName);
        List<String> relatedTables = getChildTables(tableName);
        if(!relatedTables.isEmpty()) {
            sql.append(" AND ").append(joinColumns.get(0)).append(" NOT IN ( ");
            sql.append(getConcatenateChildSql(relatedTables, tableName, joinColumns));
            sql.append(" )");
        }

        int recordsPurged = interfaceDAO.executePurgeRecordQuery(session, sql.toString(), agentInfo, true,
                !relatedTables.isEmpty(), purgeRecordDate);
        if(recordsPurged > 0) {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Purging Successfully Processed Records From " + tableName
                            +(!isNull(purgeRecordDate)  ? " which are older than "+ purgeRecordDate : " ") , logs);

        }
        for(String table : relatedTables) {
            purgeChildRecords(session ,table, agentInfo, logId, logs);
        }
    }

    private void purgeChildRecords(Session session, String tableName, AgentInfoDTO agentInfo, Long logId, List<AgentLogDTO> logs) throws Exception {


        //List<String> joinColumns = getJoinColumns(parentTable);
        //String joinColumnsOn = joinColumns.get(0);
        Date purgeRecordDate = getPurgeRecordDate(agentInfo, true);
        StringBuilder sql = new StringBuilder(1024);
        sql.append("DELETE FROM ").append(tableName).append(" WHERE ");
        if(!Objects.isNull(purgeRecordDate)) {
            sql.append(" R_STATUS = 'D' OR (R_STATUS = 'C' AND HOST_LAST_IMPORT_DATE < :lastImportDate) ");
        } else {
            sql.append(" R_STATUS = 'D' ");
        }
        //TWJ-6158 - Temporary solution until dates are added to child tables.
//        sql.append(joinColumnsOn).append(" NOT IN ( ");
//        sql.append(" SELECT ").append(joinColumnsOn).append(" FROM ").append(parentTable).append(" WHERE BUSINESS_UNIT = :businessUnit ) ");
        sql.append(" AND BUSINESS_UNIT = :businessUnit ");

        List<String> relatedTables = getChildTables(tableName);
         int recordsPurged = interfaceDAO.executePurgeRecordQuery(session, sql.toString(), agentInfo, false,
                 !relatedTables.isEmpty(), purgeRecordDate);
         if(recordsPurged > 0) {
             agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                     "Purging Successfully Processed Records From " + tableName
                             +(!isNull(purgeRecordDate)  ? " which are older than "+ purgeRecordDate : " ") , logs);
         }
        for(String table : relatedTables) {
            purgeChildRecords(session ,table, agentInfo, logId, logs);
        }

    }

    private String getConcatenateChildSql(List<String> childTables, String tableName, List<String> joinColumns) {
        List<String> childTableSqls = new ArrayList<>();
        childTables.forEach(table -> {
            childTableSqls.add(getWhereClause(table, tableName, joinColumns));
        });

        return String.join(" Union ", childTableSqls);
    }

    private String getWhereClause(String tableName, String parentTableName, List<String> parentJoinColumns) {
        StringBuilder sb = new StringBuilder();
        String firstCol = parentJoinColumns.get(0);
        boolean isMSSQL = ConnectionStats.SUPPORTED_DATABASES.MSSQL.equals(ConnectionStats.USED_DATABASE);
        sb.append(" SELECT DISTINCT ").append(tableName).append(".").append(firstCol).append(" FROM ").append(tableName);
        if (isMSSQL) {
            sb.append(" WITH (NOLOCK) ");
        }
        sb.append(" WHERE BUSINESS_UNIT = :businessUnit");
        parentJoinColumns.forEach(column -> {
            sb.append(" AND ").append(tableName).append(".").append(column);
            sb.append(" = ").append(parentTableName).append(".").append(column);
        });

        List<String> childTables = getChildTables(tableName);
        if(childTables == null || childTables.isEmpty()) {
            sb.append(" AND R_STATUS  IN :errorOrActiveRstatusList ");
        } else {
            List<String> joinColumns = getJoinColumns(tableName);
            sb.append(" AND R_STATUS IN :errorOrActiveRstatusList OR ").append(joinColumns.get(0)).append(" IN ( ");
            sb.append(getConcatenateChildSql(childTables, tableName, joinColumns));
            sb.append(")");
        }

        return sb.toString();
    }

    private String prepareSqlPurgeConditions(AgentInfoDTO agentInfo, Boolean shouldPurgeByDate) {
        StringBuilder sb = new StringBuilder(512);
        if (EnumTypes.BACKGROUND_AGENT.getType(agentInfo.getAgentType()) == EnumTypes.BACKGROUND_AGENT.ESCALATION) {
            if (shouldPurgeByDate) {
                sb.append(" AND SENT_DATE < :lastImportDate) " );
            }
        } else {
            if (shouldPurgeByDate) {
                sb.append(" OR (R_STATUS = 'C' AND HOST_LAST_IMPORT_DATE < :lastImportDate)  ");
            }
            sb.append(" ) ");
        }
        return sb.toString();
    }
}
