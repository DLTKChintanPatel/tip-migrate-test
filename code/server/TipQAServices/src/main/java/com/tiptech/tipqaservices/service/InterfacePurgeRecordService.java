// LINT_TAG 850C989DD08992B0506BA47B220D539CB4896AB0689DA1722ABB97B9EB8FD1DD
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Repository(value = "InterfacePurgeRecordService")
public class InterfacePurgeRecordService {

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private AgentLog agentLog;

    final static Logger logger = LogManager.getLogger(InterfacePurgeRecordService.class);

    private Date getPurgeRecordDate(AgentInfoDTO agentInfo) {
        Long purgeRecordOlderThanDays = agentInfo.getAgentOptions().interfaceAgentOptions.noOfDaysToPurgeSuccRec;
        if(purgeRecordOlderThanDays == null) {
            purgeRecordOlderThanDays = 0L;
        }
        Date currentDate = dateUtils.getCurrentDBDate();
        Date purgeDate = dateUtils.addDay(currentDate, -purgeRecordOlderThanDays.intValue());
        return purgeDate;
    }

    private List<String> getTableNames(String agentType) {
        List<String> tableList;
        switch (EnumTypes.BACKGROUND_AGENT.getType(agentType)) {
            case ASL:
                tableList = new ArrayList<String>() {
                    {
                        add("STG_ASL");
                        add("STG_ASL_STATUS");
                    }
                };
                break;

            case WORK_ORDER:
                tableList = new ArrayList<String>(){
                        {
                            add("STG_WORK_ORDER");
                        }
                };
                break;
            case RECEIVER:
                tableList = new ArrayList<String>() {
                    {
                        add("STG_LOCATION_CODES");
                        add("STG_RECEIVER");
                    }
                };
                break;
            default:
                tableList = new ArrayList<>();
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
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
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
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfacePurgeRecordService.purgeRecordsForAgent Exception: " + e.getMessage());
            logger.error("InterfacePurgeRecordService.purgeRecordsForAgent Exception: ", e);
        } finally {
            agentLog.pushAgentLog(logs, true);
        }
    }

    //todo: refactor to single string
    private List<String> getJoinColumns(String tableName) {
        List<String> columns = new ArrayList<>();
        // todo: add more header/parent tables of the inbound agents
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
            default:
                break;
        }
        return columns;
    }

    private List<String> getChildTables(String tableName) {
        List<String> tables= new ArrayList<>();
        // todo: add more header/parent tables of the inbound agents
        switch (tableName) {
            case "STG_BOM_UPPER":
                tables.add("STG_BOM_LOWER");
                break;
            case "STG_WORK_ORDER":
                tables.add("STG_BOM_UPPER");
                tables.add("STG_WO_PICK_LIST");
                tables.add("STG_WORK_ORDER_ROUTE_HEADER");
                tables.add("STG_WORK_ORDER_CUSTOMER");
                break;
            case "STG_WORK_ORDER_ROUTE_HEADER":
                tables.add("STG_WORK_ORDER_OPERATION_STEPS");
                break;
            case "STG_RECEIVER":
                tables.add("STG_PO_DISTRIBUTIONS");
                tables.add("STG_SERIAL_NUM");
                tables.add("STG_RECEIVER_DATES");
                break;
            default:
                break;
        }

        return tables;
    }

    private void executePurgeQuery(Session session, String sql, AgentInfoDTO agentInfo, boolean isParentTableQuery, boolean childTableExist) {
        NativeQuery query = session.createNativeQuery(sql);
        query.setParameter("businessUnit", agentInfo.getBusinessUnit());
        if(isParentTableQuery) {
            query.setParameter("lastImportDate", getPurgeRecordDate(agentInfo));
            if(childTableExist)  {
                List<String> activeOrErrorRStausList = new ArrayList<>();
                activeOrErrorRStausList.add("A");
                activeOrErrorRStausList.add("E");
                activeOrErrorRStausList.add("P");
                query.setParameterList("errorOrActiveRstatusList", activeOrErrorRStausList);
            }
        }
        query.executeUpdate();
    }


    private void purgeParentRecords(Session session, String tableName, AgentInfoDTO agentInfo, Long logId, List<AgentLogDTO> logs) {
        StringBuilder sql = new StringBuilder(1024);
        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "Purging Records From " + tableName , logs);

        sql.append(" DELETE FROM ").append(tableName);
        sql.append(" WHERE  ( R_STATUS = 'D'  OR (R_STATUS = 'C' AND HOST_LAST_IMPORT_DATE < :lastImportDate) ) ");
        sql.append(" AND BUSINESS_UNIT = :businessUnit");
        List<String> joinColumns = getJoinColumns(tableName);
        List<String> relatedTables = getChildTables(tableName);
        if(!relatedTables.isEmpty()) {
            sql.append(" AND ").append(joinColumns.get(0)).append(" NOT IN ( ");
            sql.append(getConcatenateChildSql(relatedTables, tableName, joinColumns));
            sql.append(" )");
        }

        executePurgeQuery(session, sql.toString(), agentInfo, true, !relatedTables.isEmpty());

        for(String table : relatedTables) {
            purgeChildRecords(session ,table, tableName, agentInfo, logId, logs);
        }
    }

    private void purgeChildRecords(Session session, String tableName, String parentTable, AgentInfoDTO agentInfo, Long logId, List<AgentLogDTO> logs) {

        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "Purging Records From " + tableName , logs);
        List<String> joinColumns = getJoinColumns(parentTable);
        String joinColumnsOn = joinColumns.get(0);
        StringBuilder sql = new StringBuilder(1024);
        sql.append("DELETE FROM ").append(tableName).append(" WHERE ");
        sql.append(joinColumnsOn).append(" NOT IN ( ");
        sql.append(" SELECT ").append(joinColumnsOn).append(" FROM ").append(parentTable).append(" )");
        sql.append(" AND BUSINESS_UNIT = :businessUnit ");

        List<String> relatedTables = getChildTables(tableName);
        executePurgeQuery(session, sql.toString(), agentInfo, false, !relatedTables.isEmpty());

        for(String table : relatedTables) {
            purgeChildRecords(session ,table, tableName, agentInfo, logId, logs);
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
        sb.append(" SELECT DISTINCT ").append(tableName).append(".").append(firstCol).append(" FROM ").append(tableName);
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

}
