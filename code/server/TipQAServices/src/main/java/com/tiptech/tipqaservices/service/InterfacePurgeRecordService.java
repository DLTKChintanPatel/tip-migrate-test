// LINT_TAG B277A3CC7658FD6EE186307BA7E00259A0DC75507BE48B0EC1DC4B629ED3755E
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;

@Repository(value = "InterfacePurgeRecordService")
public class InterfacePurgeRecordService {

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
            default:
                tableList = new ArrayList<>();
                break;
        }
        return tableList;
    }

    public void purgeRecordsForAgent(AgentInfoDTO agentInfo) {
        String agentType = agentInfo.getAgentType();
        List<String> tables = getTableNames(agentType);  // TODO: get the only the header tables
        for(String table: tables) {
            purgeRecords(table);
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
            default:
                break;
        }

        return tables;
    }

    private void purgeRecords(String tableName) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append(" DELETE FROM ").append(tableName);
        sql.append(" WHERE  ( R_STATUS = 'D'  OR (R_STATUS = 'C' AND HOST_LAST_IMPORT_DATE < :lastImportDate) ) ");  //D IMMIDIETLY PURGE, C CHECK DATE
        sql.append(" AND BUSINESS_UNIT = :businessUnit");
        List<String> joinColumns = getJoinColumns(tableName);
        List<String> relatedTables = getChildTables(tableName);
        if(!relatedTables.isEmpty()) {
            sql.append(" AND ").append(joinColumns.get(0)).append(" NOT IN ( ");
            sql.append(getConcatedChildSql(relatedTables, tableName, joinColumns));
            sql.append(")");
        }

        for(String table : relatedTables) {
            purgeRecords(table);
        }
    }

    private String getConcatedChildSql(List<String> childTables, String tableName, List<String> joinColumns) {
        List<String> childTableSqls = new ArrayList<>();
        childTables.forEach(table -> {
            childTableSqls.add(getWhereClause(table, tableName, joinColumns));
        });

        return String.join(" Union ", childTableSqls);
    }

    private String getWhereClause(String tableName, String parentTableName, List<String> parentJoinColumns) {
        StringBuilder sb = new StringBuilder();
        String firstCol = parentJoinColumns.get(0);
        sb.append(" SELECT ").append(tableName).append(".").append(firstCol).append(" FROM ").append(tableName);
        sb.append(" WHERE 1=1 ");
        //sb.append(" WHERE BUSINESS_UNIT = :businessUnit");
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
            sb.append(getConcatedChildSql(childTables, tableName, joinColumns));
            sb.append(")");
        }

        return sb.toString();
    }

}
