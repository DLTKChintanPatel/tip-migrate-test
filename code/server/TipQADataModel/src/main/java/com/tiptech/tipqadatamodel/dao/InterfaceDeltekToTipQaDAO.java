// LINT_TAG 582F13BE43A233A49E9412F60F497A8B1BA5FD18B3EA9749D50CD3125096F4FC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.GWorkOrderType;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.IntSnTransTmp;
import com.tiptech.tipqadatamodel.domain.OracleToQAOptions;
import com.tiptech.tipqadatamodel.domain.SNAssignTransTypeList;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.StgBomLower;
import com.tiptech.tipqadatamodel.domain.StgBomUpper;
import com.tiptech.tipqadatamodel.domain.StgCommCode;
import com.tiptech.tipqadatamodel.domain.StgOperation;
import com.tiptech.tipqadatamodel.domain.StgWoPickList;
import com.tiptech.tipqadatamodel.domain.StgWorkOrder;
import com.tiptech.tipqadatamodel.domain.StgWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.StgWorkOrderRouteHeader;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.MRP_TYPE;

import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import java.io.IOException;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import static java.util.Objects.isNull;


/**
 * @author muntasir
 */
@Repository(value = "InterfaceDeltekToTipQaDAO")
@Transactional
public class InterfaceDeltekToTipQaDAO {

    final static Logger logger = LogManager.getLogger(InterfaceDeltekToTipQaDAO.class);

    @Autowired
    private InterfaceDAO interfaceDAO;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private StgCommCodeDAO stgCommCodeDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private StgWorkOrderDAO stgWorkOrderDAO;

    private String DEFAULT_LAST_RUN = "1970-01-01 00:00:00";

    @PostConstruct
    public void getDeltekEBSConnection() throws SQLException {

        List<InterfaceProfileToBuDTO> interfaceProfiles = interfaceDAO.getInterfaceProfilesByMrp(MRP_TYPE.DELTEK);

        for (InterfaceProfileToBuDTO interfaceProfile : interfaceProfiles) {
            if (!HostConnectionUtils.generateConnectionFactories(interfaceProfile)) {
                logger.error("Error generating connection factory for " + interfaceProfile.getSchemaName());
            }
        }
    }

    public Boolean isViewPresent(SessionFactory sessionFactoryDeltek, String viewName) {
        Session session = sessionFactoryDeltek.openSession();

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT * ");
        sql.append(" FROM sys.views ");
        //todo add schema name for sql also
        sql.append(" WHERE object_id=OBJECT_ID(:viewName) ");

        //todo add support for oracle view check
        /*sql.append(" FROM user_views ");
        sql.append(" WHERE view_name = :viewName ");*/

        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("viewName", viewName);
        
        List<Object[]> viewList = query.list();

        Boolean isPresent = true;
        if (viewList.size() == 0) {
            isPresent = false;
        }
        session.close();
        return isPresent;
    }

    public StringBuilder appendLastRun(StringBuilder sql, Date lastRan) {
        if (!isNull(lastRan)) {
            sql.append(" AND (LAST_UPDATE_DATE > :lastRan) ");  
        }
        return sql;
    }

    @PreDestroy
    public void destroy() {
        HostConnectionUtils.destroyConnectionFactories();
    }

    public Boolean processAgentBom(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;
        return response;
    }

    public Boolean processAgentCommodity(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Commodity");

            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "COMMODITY");
            lastRan = hostDateObj.getDateModified();

            String viewName = " TIPQA_COMM_CODE_V ";

            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * FROM ");
            sql.append(viewName);
            if (!isNull(lastRan)) {
                sql.append(" WHERE (LAST_UPDATE_DATE > :lastRan)");
            }

            Date hostRecordDate = null;
            Date currentDate = null;

            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryDeltek)) {
                Session session = sessionFactoryDeltek.openSession();
                try {

                    Boolean isMainViewPresent = isViewPresent(sessionFactoryDeltek, viewName);

                    if (!isMainViewPresent) {
                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Commodity View: " + viewName + " is missing", logs);
                        session.close();
                        return false;
                    }

                    SQLQuery query = session.createSQLQuery(sql.toString());
                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString(DEFAULT_LAST_RUN);
                    }

                    currentDate = lastRan;

                    List<Object[]> hostCommodities = query.list();
                    for (Object[] queryResult : hostCommodities) {

                        String commRefNum = (String) queryResult[0];
                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Commodity record: " + commRefNum, logs);


                        StgCommCode stgCommodity = new StgCommCode();
                        stgCommodity.setCommDesc((String) queryResult[1]);
                        stgCommodity.setHostOrganization((String) queryResult[2]);
                        hostRecordDate = (Date) queryResult[4];
                        stgCommodity.setTransType("A");
                        stgCommodity.setrStatus("A");
                        stgCommodity.setCommRefNum(commRefNum);
                        stgCommodity.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgCommodity.setHostLastImportDate(dateUtils.getDateTime());
                        stgCommodity.setHostMrpType(agentInfo.getMrpType());

                        stgCommodity.setHostLastModifiedDate(hostRecordDate);


                        response = stgCommCodeDAO.saveCommodityCode(stgCommodity, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }

        } catch (Exception e) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaDAO.processAgentCommodity Exception: " + e.getMessage(), logs);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Commodity");
        }
        return response;
    }

    public Boolean processAgentItemMaster(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;
        return response;
    }

    public Boolean processAgentWorkOrder(AgentInfoDTO agentInfo, long logId, String subAgentWorkOrder)      // subAgentWorkOrder is not null if its run from its subagent
            throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order");
            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            String[] orgCodes = agentOptions.organizationID.split(";");
            List<String> orgIds = getOrganizationIds(sessionFactoryORA, orgCodes);

            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WORK_ORDER");
            lastRan = hostDateObj.getDateModified();

            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_WORK_ORDER_V ");
            sql.append("WHERE 1=1 ");

            if (!isNull(subAgentWorkOrder)) {
                sql.append("AND WORK_ORDER = :subAgentWorkOrder ");
            }

            if (!agentOptions.organizationID.isEmpty()) {
                sql.append("AND ORGANIZATION_ID IN (:orgIds) ");
            }

            if (!isNull(lastRan)) {
                sql.append("AND (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            Date hostRecordDate = null;
            Date currentDate = null;

            StringBuilder projectSql = new StringBuilder(1024);
            projectSql.append("select PROJECT from TIPQA_CONTRACT_V ");
            projectSql.append("where PROJECT_ID = :projectId ");
            if (!agentOptions.organizationID.isEmpty()) {
                projectSql.append("and ORGANIZATION_ID in (:orgIds) ");
            }

            StringBuilder contractSql = new StringBuilder(1024);
            contractSql.append("select CONTRACT from G_CONTRACT ");
            contractSql.append("where PROJECT = :project and (BUSINESS_UNIT in (:businessUnit)) ");

            if (!isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    SQLQuery projectQuery = session.createSQLQuery(projectSql.toString());
                    SQLQuery contractQuery = session.createSQLQuery(contractSql.toString());

                    if (!isNull(subAgentWorkOrder)) {
                        query.setParameter("subAgentWorkOrder", subAgentWorkOrder);
                    }

                    if (!agentOptions.organizationID.isEmpty()) {
                        query.setParameterList("orgIds", orgIds);
                    }

                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }

                    currentDate = lastRan;

                    String project = null;
                    String contract = null;

                    SnSetup snSetup = stgWorkOrderDAO.getSnSetup(agentInfo.getBusinessUnit());

                    List<Object[]> hostWorkOrders = query.list();
                    for (Object[] queryResult : hostWorkOrders) {
                        hostRecordDate = (Date) queryResult[0];
                        Long projectId = (queryResult[9] != null)? ((BigDecimal) queryResult[9]).longValue() : null;

                        if (projectId != null) {
                            projectQuery.setParameter("projectId", projectId);
                            projectQuery.setParameter("ordIds", orgIds);

                            project = (String) projectQuery.getSingleResult();
                        } else {
                            project = null;
                        }

                        if (project != null) {
                            contractQuery.setParameter("project", project);
                            contractQuery.setParameter("businessUnit", agentInfo.getBusinessUnit());

                            contract = (String) contractQuery.getSingleResult();
                        } else {
                            contract = null;
                        }

                        StgWorkOrder stgWorkOrder = new StgWorkOrder();

                        stgWorkOrder.setHostLastImportDate(dateUtils.getDateTime());
                        stgWorkOrder.setHostOrganization( queryResult[1].toString() );
                        stgWorkOrder.setHostLastModifiedDate(hostRecordDate);
                        stgWorkOrder.setHostMrpType(agentInfo.getMrpType());
                        stgWorkOrder.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgWorkOrder.setrStatus("A");
                        stgWorkOrder.setTransType("A");

                        stgWorkOrder.setWorkOrder((String) queryResult[3]);
                        stgWorkOrder.setOrderQty((queryResult[5] != null)? ((BigDecimal)queryResult[5]).longValue(): null);
                        stgWorkOrder.setJobDate((Date) queryResult[6]);
                        stgWorkOrder.setSchCompleteDate((Date) queryResult[7]);
                        stgWorkOrder.setPartNumber((String) queryResult[10]);
                        stgWorkOrder.setPlanner((String) queryResult[11]);
                        stgWorkOrder.setPartRevision((String) queryResult[12]);
                        stgWorkOrder.setWorkOrderType((queryResult[13] != null)? queryResult[13].toString() : "P");
                        stgWorkOrder.setWorkOrderStatus((queryResult[14] != null)? queryResult[14].toString() : "REL");
                        stgWorkOrder.setAcctClassCode((String) queryResult[15]);
                        stgWorkOrder.setWarehouse((String) queryResult[16]);

                        stgWorkOrder.setProject(project);
                        stgWorkOrder.setContract(contract);

                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "WorkOrder record: " + stgWorkOrder.getWorkOrder(), logs);

                        response = stgWorkOrderDAO.saveWorkOrder(stgWorkOrder, true, logId, agentInfo, logs);

                        // Process WO as LotCode subagent
                        processSubAgentWoAsLotCode(agentInfo, logId, snSetup, stgWorkOrder);
                        processSubAgentWoSNAssign(agentInfo, logId, snSetup, stgWorkOrder, orgIds);

                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } catch (Exception ex) {
                    agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "InterfaceOracleToTipQaDAO.processAgentWorkOrder Exception: " + ex.getMessage(), logs);
                }  finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                    agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order", logs);
                }


                // WO Pick List
                if (agentOptions.activateWorkOrderPickList != null && agentOptions.activateWorkOrderPickList == true && isNull(subAgentWorkOrder)) {
                    processSubAgentWoPicklist(agentInfo, logId, logs);
                }

                // WO Routing
                if (agentOptions.activateWORouting != null && agentOptions.activateWORouting == true) {

                }

                // WO Operations
                if (agentOptions.activateWORouting != null && agentOptions.activateWORouting == true) {
                    processSubAgentOperations(agentInfo, logId, logs);
                }

                if (agentInfo.getInterfaceOptions().getOracleToQAOptionsData() != null && agentInfo.getInterfaceOptions().getOracleToQAOptionsData().snAssignFrom == 1) {
                    processSerialNumberForWorkOrderWipOperation(agentInfo, logId, logs);
                }

                /*Work Order BOM*/
                if (agentOptions.activateWOBOM == true && isNull(subAgentWorkOrder) ) {
                    response = processAgentWorkOrderBom(agentInfo, logId, agentOptions, logs);
                }
            }
        } catch (Exception ex) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processAgentWorkOrder Exception: " + ex.getMessage(), logs);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order");
        }
        return response;
    }

    public Boolean processAgentWorkOrderBom(AgentInfoDTO agentInfo, long logId, OracleToQAOptions agentOptions, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        try {
            StgBomUpper lastStgUpperProcessed = new StgBomUpper();
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order BOM", logs);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WORK_ORDER");

            Date lastRan = hostDateObj.getDateModified();

            if (agentOptions.attachmentOrganization == null || agentOptions.attachmentOrganization.isEmpty()) {
                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Work Order BOM filter 'Attachment Organization Codes' is empty", logs);
                return false;
            }

            Date currentDate = null;
            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {
                    Boolean isMainViewPresent = isViewPresent(sessionFactoryORA, "TIPQA_WOBOM_V");
                    Boolean isDeletionViewPresent = isViewPresent(sessionFactoryORA, "TIPQA_WOBOM_DV");

                    Boolean isRedesViewPresent = false;

                    if (agentOptions.explodeBOM) {
                        isRedesViewPresent = isViewPresent(sessionFactoryORA, "TIPQA_WOBOM_RDES_V");
                    }

                    if (!isMainViewPresent || (agentOptions.explodeBOM && !isRedesViewPresent)) {
                        String viewName = !isMainViewPresent ? "TIPQA_WOBOM_V" : "TIPQA_WOBOM_RDES_V";
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Work Order BOM View: " + viewName + " is missing");
                        session.close();
                        return false;
                    }

                    if (!isDeletionViewPresent || (agentOptions.explodeBOM)) {
                        String viewName = "TIPQA_WOBOM_DV";
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING, "Work Order BOM Deletion View: " + viewName + " is missing");
                    }

                    StringBuilder sql = new StringBuilder(1024);
                    sql.append("SELECT * FROM ( ");
                    sql.append(" SELECT * from TIPQA_WOBOM_V ");
                    sql.append(" WHERE ORGANIZATION_ID IN (:orgIds) ");
                    sql = appendLastRun(sql, lastRan);

                    if (isDeletionViewPresent) {
                        sql.append(" UNION SELECT * from TIPQA_WOBOM_DV ");
                        sql.append(" WHERE ORGANIZATION_ID IN (:orgIds) ");
                        sql = appendLastRun(sql, lastRan);
                    }

                    if (agentOptions.explodeBOM) {
                        sql.append(" UNION SELECT * from TIPQA_WOBOM_RDES_V ");
                        sql.append(" WHERE ORGANIZATION_ID IN (:orgIds) ");
                        sql = appendLastRun(sql, lastRan);
                    }
                    sql.append(" ) ORDER BY UL_PART_NUMBER, UL_PART_REV, WORK_ORDER, BOM_CONFIG_ID, TYPE_RECORD, TRANS_TYPE ");
                    Date hostRecordDate = null;

                    agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
                    String organizationID = agentOptions.attachmentOrganization;
                    List<String> orgIds = getOrganizationIds(sessionFactoryORA, organizationID.split(";"));

                    SQLQuery query = session.createSQLQuery(sql.toString());
                    query.setParameter("orgIds", orgIds);

                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }

                    currentDate = lastRan;

                    List<Object[]> hostWoBomList = query.list();
                    for (Object[] queryResult: hostWoBomList) {
                        String workOrder = (String) queryResult[5];
                        String businessUnit = agentInfo.getBusinessUnit();

                        if (workOrderDAO.getGWorkOrder(workOrder, businessUnit) != null) {
                            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING, "Work Order BOM record coming to the interface before Work Order", logs);
                            continue;
                        }

                        hostRecordDate = (Date) queryResult[0];
                        String transType = queryResult[1] == null ? null : queryResult[1].toString();
                        String typeRecord = queryResult[2].toString();

                        StgBomUpper stgBomUpper = stgBomDAO.getStgWoBomUpper(queryResult, agentInfo);
                        stgBomUpper.setTransType(transType);
                        stgBomUpper.setHostLastModifiedDate(hostRecordDate);

                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Work Order Bom record: " + stgBomUpper.getUlPartNumber(), logs);

                        Boolean shouldInsertUpper = ("BILL".equals(typeRecord) && "D".equals(transType)) || ("COMP".equals(typeRecord) && "A".equals(transType));
                        Boolean isAlreadyInserted = Objects.equals(stgBomUpper.getUlPartNumber(), lastStgUpperProcessed.getUlPartNumber())
                                && Objects.equals(stgBomUpper.getUlPartRev(), lastStgUpperProcessed.getUlPartRev())
                                && Objects.equals(stgBomUpper.getWorkOrder(), lastStgUpperProcessed.getWorkOrder())
                                && Objects.equals(stgBomUpper.getBomConfigId(), lastStgUpperProcessed.getBomConfigId());
                        if (shouldInsertUpper && !isAlreadyInserted) {
                            response = stgBomDAO.saveBomUpper(stgBomUpper, true, logId, agentInfo, logs);
                            lastStgUpperProcessed = stgBomUpper;
                        }

                        StgBomLower stgBomLower = stgBomDAO.getStgWoBomLower(queryResult, agentInfo);
                        stgBomLower.setBomUpperId(lastStgUpperProcessed.getBomUpperId());
                        stgBomLower.setTransType(transType);

                        Boolean shouldSkipLower = "BILL".equals(typeRecord);

                        if (!shouldSkipLower) {
                            response = stgBomDAO.saveBomLower(stgBomLower, true, logId, agentInfo, logs);
                        }
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                    agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order Bom", logs);
                }
            }
        } catch (Exception e) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processAgentWorkOrder Exception: " + e.getMessage(), logs);
        }
        return response;
    }

    public Boolean processSubAgentWoSNAssign(AgentInfoDTO agentInfo, long logId, SnSetup snSetup, StgWorkOrder workOrder, List<String> orgIds) throws Exception {

        GItemMaster itemMaster = stgWorkOrderDAO.getRouteInfo(workOrder.getPartNumber(), agentInfo.getBusinessUnit());
        GBusinessUnit buObject = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
        List<String> buList = new ArrayList<>();
        buList.add(buObject.getBusinessUnit());
        buList.add(buObject.getParentBu());

        List<GWorkOrderType> typeList = stgWorkOrderDAO.getWorkOrderType(workOrder.getWorkOrderType(), buList);
        GWorkOrderType workOrderType = null;
        boolean autoAssignActivate = false;
        if (typeList.isEmpty() || typeList.get(0) == null) {
            autoAssignActivate = false;
        } else {
            workOrderType = typeList.get(0);
            if ("T".equals(workOrderType.getAutoAssignSerialNumbers())
                    && workOrder.getOrderQty() != null
                    && workOrder.getOrderQty() > 0
                    && !StringHelper.isNullorEmpty(workOrder.getPartNumber())) {
                autoAssignActivate = true;
            }
        }

        if (agentInfo.getInterfaceOptions().getOracleToQAOptionsData().snAssignFrom == 0) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order SN Assign");
            StringBuilder sql = new StringBuilder(1024);
            sql.append("SELECT \n"
                    + " LAST_UPDATE_DATE,\n"
                    + " INVENTORY_ITEM_ID,\n"
                    + " WO_PART_NUMBER,\n"
                    + " PART_NUMBER,\n"
                    + " SERIAL_NUMBER,\n"
                    + " ORGANIZATION_ID,\n"
                    + " WIP_ENTITY_ID,\n"
                    + " WORK_ORDER,\n"
                    + " OP_DATETIME\n"
                    + " FROM TIPQA_SN_ASSIGN_DJ_V \n"
                    + " WHERE WORK_ORDER = :workOrder \n"
                    + " AND ORGANIZATION_ID IN (:orgIds)");
            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            Session session = sessionFactoryORA.openSession();
            try {
                NativeQuery query = session.createNativeQuery(sql.toString());
                query.setParameter("workOrder", workOrder.getWorkOrder());
                query.setParameterList("orgIds", orgIds);
                List<Object[]> viewSnList = query.list();

                List<IntSnTransTmp> oracleSnList = new ArrayList<>();
                List<IntSnTransTmp> finalSnList = new ArrayList<>();

                if ("3".equals(workOrder.getWorkOrderType())) {
                    oracleSnViewToIntDomainList(viewSnList, oracleSnList, workOrder, workOrderType, buObject, snSetup, itemMaster);
                    for (IntSnTransTmp serialSn : oracleSnList) {
                        GSerialAssign existingSn = serialAssignDAO.getGSerialAssignRecord(serialSn.getSerialnum(), serialSn.getPartNumber(), workOrder.getBusinessUnit());
                        if (existingSn == null) {
                            finalSnList.add(serialSn);
                        } else if (autoAssignActivate == true) {
                            serialSn.setOperation(snSetup.getDfltReAsgnOpcde()== null ? snSetup.getDfltReAsgnOpcde(): EnumTypes.WO_SUBAGENT_LOTCODE.DEFAULT_REASSIGN_OPERATION.getValue());
                            finalSnList.add(serialSn);
                        }
                    }
                    saveOracleSnToWorkOrder(agentInfo, workOrder, itemMaster, buObject, logId, finalSnList);
                } else if ("1".equals(workOrder.getWorkOrderType())) {
                    if (viewSnList != null && !viewSnList.isEmpty()) {
                        oracleSnViewToIntDomainList(viewSnList, oracleSnList, workOrder, workOrderType, buObject, snSetup, itemMaster);
                        for (IntSnTransTmp serialSn : oracleSnList) {
                            GSerialAssign existingSn = serialAssignDAO.getGSerialAssignRecord(serialSn.getSerialnum(), serialSn.getPartNumber(), workOrder.getBusinessUnit());
                            if (existingSn != null) {
                                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                        String.format("This Part Number/Serial Number Combination has already been assigned to an existing Work Order (%s) in TIPQA.",
                                                existingSn.getWorkOrder()));
                            } else if (autoAssignActivate) {
                                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
                                        "TIPQA has been activated to Auto-Assign Serial Numbers. The Serial Number from Oracle will be ignored.");
                                autoAssignSerialToWorkOrderForSingleQty(agentInfo, workOrder, snSetup, itemMaster, buObject, logId, workOrderType, finalSnList);
                            } else {
                                finalSnList.add(serialSn);
                            }
                        }
                        saveOracleSnToWorkOrder(agentInfo, workOrder, itemMaster, buObject, logId, finalSnList);
                    } else if (autoAssignActivate == true) {
                        autoAssignSerialToWorkOrder(agentInfo, workOrder, snSetup, itemMaster, buObject, logId, workOrderType);
                    }
                }
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order SN Assign");
            } catch (Exception e) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "InterfaceOracleToTipQaDAO.processSubAgentWoSNAssign Exception: " + e.getMessage());
            } finally {
                session.close();
            }
        }
        return true;
    }

    public boolean processSerialNumberForWorkOrderWipOperation(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws SQLException, IOException, IOException {
        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order SN Assign", logs);
        SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);
        GBusinessUnit buObject = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
        SnSetup snSetup = stgWorkOrderDAO.getSnSetup(agentInfo.getBusinessUnit());
        Date lastRan = null;
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WO_SNASSIGN_OP");
        lastRan = hostDateObj.getDateModified();
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT LAST_UPDATE_DATE, \n"
                + "       ORGANIZATION_ID, \n"
                + "       WORK_ORDER, \n"
                + "       WO_PART_NUMBER, \n"
                + "       WIP_OPERATION, \n"
                + "       WIP_TRANS_TYPE, \n"
                + "       PART_NUMBER, \n"
                + "       SERIAL_NUMBER, \n"
                + "       INVENTORY_ITEM_ID, \n"
                + "       WIP_ENTITY_ID, \n"
                + "       OP_DATETIME \n"
                + " FROM   TIPQA_SN_ASSIGN_OP_V\n"
                + " WHERE LAST_UPDATE_DATE >= :lastUpdateDate ");

        List<SNAssignTransTypeList> transTypeList = agentInfo.getInterfaceOptions().oracleToQAOptions.snAssignTransTypeList;
        if (transTypeList != null && !transTypeList.isEmpty()) {
            sql.append(" AND ( ");
            for (int i = 0; i < transTypeList.size(); i++) {
                if (i > 0) {
                    sql.append("OR");
                }
                sql.append(" ( ")
                        .append(" WIP_OPERATION = :wipOperation" + i)
                        .append(" AND UPPER(WIP_TRANS_TYPE) = :wipTransType" + i)
                        .append(" AND ORGANIZATION_ID IN :orgFilter" + i)
                        .append(" ) ");
            }
            sql.append(" ) ");
        }
        List<String> buList = new ArrayList<>();
        buList.add(buObject.getBusinessUnit());
        buList.add(buObject.getParentBu());
        Session session = sessionFactoryORA.openSession();
        try {
            NativeQuery query = session.createNativeQuery(sql.toString());
            if (!isNull(lastRan)) {
                query.setParameter("lastUpdateDate", lastRan);
            } else {
                lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
            }
            for (int i = 0; i < transTypeList.size(); i++) {
                SNAssignTransTypeList transType = transTypeList.get(i);
                String[] orgCodes;
                if (StringHelper.isNullorEmpty(transType.invOrg)) {
                    transType.invOrg = "";
                }
                orgCodes = transType.invOrg.split(";");
                List<String> orgFilter = getOrganizationIds(sessionFactoryORA, orgCodes);
                query.setParameter("wipOperation" + i, transType.wipOperation);
                query.setParameter("wipTransType" + i, transType.wipTransType);
                query.setParameterList("orgFilter" + i, orgFilter);
            }
            List<Object[]> viewSnList = query.list();
            for (Object[] element : viewSnList) {

                GItemMaster itemMaster = stgWorkOrderDAO.getRouteInfo((String) element[3], agentInfo.getBusinessUnit());
                GWorkOrders gWorkOrder = stgWorkOrderDAO.getWorkOrder(agentInfo.getBusinessUnit(), (String) element[2]);
                StgWorkOrder workOrder = new StgWorkOrder();
                if (gWorkOrder.getGWorkOrdersPk() <= 0) {
                    workOrder = stgWorkOrderDAO.getStgWorkOrder(agentInfo.getBusinessUnit(), (String) element[2]);
                } else {
                    workOrder.setWorkOrder(gWorkOrder.getWorkOrder());
                    workOrder.setOrderQty(gWorkOrder.getOrderQty() == null ? 0L : gWorkOrder.getOrderQty().longValue());
                }
                if (workOrder == null) {
                    workOrder = new StgWorkOrder();
                    workOrder.setWorkOrder(gWorkOrder.getWorkOrder());
                    workOrder.setOrderQty(0L);
                }

                List<GWorkOrderType> typeList = stgWorkOrderDAO.getWorkOrderType(workOrder.getWorkOrderType(), buList);
                GWorkOrderType workOrderType = null;
                if (typeList != null && !typeList.isEmpty()) {
                    workOrderType = typeList.get(0);
                }

                IntSnTransTmp newSn = new IntSnTransTmp();
                newSn.setSerialnum((String) element[7]);
                newSn.setPartNumber((String) element[6]);
                newSn.setWorkOrder((String) element[2]);
                newSn.setHostOrganization(element[1] == null ? "" : element[1].toString());
                newSn.setComponent((String) element[6]);
                newSn.setRStatus("A");
                newSn.setOperation(snSetup.getDfltLabelOpCode() != null ? snSetup.getDfltLabelOpCode(): EnumTypes.WO_SUBAGENT_LOTCODE.DEFAULT_ASSIGN_OPERATION.getValue());
                newSn.setOpdatetime(dateUtils.getCurrentDBDate());
                newSn.setOperator("system");
                newSn.setFromHost("F");
                newSn.setBusinessUnit(agentInfo.getBusinessUnit());
                String autoCreateConfig = "F";
                if ("T".equals(buObject.getAutoCreateConfiguration())
                        && "T".equals(itemMaster.getConfigurationRequired())
                        && workOrder.getOrderQty() != null
                        && workOrder.getOrderQty() > 0
                        && workOrderType != null
                        && "F".equals(workOrderType.getSuppressAutoCreateTc())) {
                    autoCreateConfig = "T";
                }
                newSn.setCreateConfiguration(autoCreateConfig);
                List<IntSnTransTmp> finalList = new ArrayList<>();
                finalList.add(newSn);
                saveOracleSnToWorkOrder(agentInfo, workOrder, itemMaster, buObject, logId, finalList);
            }
            interfaceDAO.setAgentHostTableDate(hostDateObj, dateUtils.getCurrentDBDate(), lastRan);
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order SN Assign", logs);
        } catch (Exception e) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processSerialNumberForWorkOrderWipOperation Exception: " + e.getMessage(), logs);
        } finally {
            session.close();
        }
        return true;
    }

    public boolean saveOracleSnToWorkOrder(AgentInfoDTO agentInfo, StgWorkOrder workOrder, GItemMaster itemMaster, GBusinessUnit buObject, long logId, List<IntSnTransTmp> finalList) throws SQLException, IOException {

        List<GSerialAssign> existingSerialList = serialAssignDAO.getGSerialAssignRecords(workOrder.getWorkOrder(), workOrder.getBusinessUnit());
        List<IntSnTransTmp> existingIntSerialList = stgWorkOrderDAO.getIntSnTransForWorkOrder(workOrder.getWorkOrder(), workOrder.getBusinessUnit());
        int orderQty = workOrder.getOrderQty() == null ? 0 : workOrder.getOrderQty().intValue();
        int totalSn = existingSerialList.size() + existingIntSerialList.size();
        for (IntSnTransTmp sn : finalList) {
            if (totalSn >= orderQty) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The total Serial Numbers assigned in G_SERIAL_ASSIGN and INT_SN_TRANS_TMP combined %d already met or exceeds the Quantity Requested %d",
                                workOrder.getWorkOrder(), totalSn, orderQty));
                break;
            }
            totalSn++;
            businessUnitDAO.saveOrUpdateObject(sn);
        }
        if (itemMaster != null) {
            businessUnitDAO.saveOrUpdateObject(itemMaster);
        }
        return true;
    }

    private void oracleSnViewToIntDomainList(List<Object[]> viewSnList,
                                             List<IntSnTransTmp> oracleSnList,
                                             StgWorkOrder workOrder,
                                             GWorkOrderType workOrderType,
                                             GBusinessUnit buObject,
                                             SnSetup snSetup,
                                             GItemMaster itemMaster) throws SQLException {
        for (Object[] element : viewSnList) {
            IntSnTransTmp newSn = new IntSnTransTmp();
            newSn.setSerialnum((String) element[4]);
            newSn.setPartNumber((String) element[3]);
            newSn.setWorkOrder((String) element[7]);
            newSn.setHostOrganization(element[5] == null ? "" : element[5].toString());
            newSn.setComponent((String) element[3]);
            newSn.setRStatus("A");
            newSn.setOperation(snSetup.getDfltLabelOpCode() != null ? snSetup.getDfltLabelOpCode(): EnumTypes.WO_SUBAGENT_LOTCODE.DEFAULT_ASSIGN_OPERATION.getValue());
            newSn.setOpdatetime(dateUtils.getCurrentDBDate());
            newSn.setOperator("system");
            newSn.setFromHost("F");
            newSn.setBusinessUnit(buObject.getBusinessUnit());
            String autoCreateConfig = "F";
            if ("T".equals(buObject.getAutoCreateConfiguration())
                    && "T".equals(itemMaster.getConfigurationRequired())
                    && workOrder.getOrderQty() != null
                    && workOrder.getOrderQty() > 0
                    && workOrderType != null
                    && "F".equals(workOrderType.getSuppressAutoCreateTc())) {
                autoCreateConfig = "T";
            }
            newSn.setCreateConfiguration(autoCreateConfig);
            oracleSnList.add(newSn);
        }
    }

    private boolean commonValidationForAutoAssignSnToWo(AgentInfoDTO agentInfo, StgWorkOrder workOrder, GItemMaster itemMaster, GItemMaster partFamily, long logId) throws SQLException, IOException {
        if (partFamily == null) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The PartFamily %s from Work Order Part not found in the Item Master",
                            workOrder.getWorkOrder(), workOrder.getPartNumber()));
            return false;
        }
        if (!"T".equals(itemMaster.getTraceBySerialNumber())) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The Part %s is not Traced By Serial Number",
                            workOrder.getWorkOrder(), workOrder.getPartNumber()));
            return false;
        }
        if (!"I".equals(partFamily.getAutoGenSerialNumber())) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The Auto Generate Serial Numbers is not set \"From Interface\" for Part %s",
                            workOrder.getWorkOrder(), workOrder.getPartNumber()));
            return false;
        }
        if (StringHelper.isNullorEmpty(partFamily.getStartingSerialNumber())) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The Starting Serial Number is empty for Part %s",
                            workOrder.getWorkOrder(), workOrder.getPartNumber()));
            return false;
        }
        if (StringHelper.isNullorEmpty(partFamily.getSerialNumberUniqueness())) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The Serial Number Uniqueness Control is not set for Part %s",
                            workOrder.getWorkOrder(), workOrder.getPartNumber()));
            return false;
        }
        if ("F".equals(partFamily.getSerialNumberUniqueness()) && StringHelper.isNullorEmpty(partFamily.getPartFamily())) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The Serial Number Uniqueness Control is set to Part Family but Part Family is empty for Part %s",
                            workOrder.getWorkOrder(), workOrder.getPartNumber()));
            return false;
        }
        if (StringHelper.isNullorEmpty(partFamily.getPatternNumber())) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The Serial Number Pattern Format is empty for Part %s",
                            workOrder.getWorkOrder(), workOrder.getPartNumber()));
            return false;
        }
        return true;
    }

    public boolean autoAssignSerialToWorkOrderForSingleQty(AgentInfoDTO agentInfo, StgWorkOrder workOrder, SnSetup snSetup, GItemMaster itemMaster, GBusinessUnit buObject, long logId, GWorkOrderType workOrderType, List<IntSnTransTmp> finalList) throws SQLException, IOException {
        List<String> buList = new ArrayList<>();
        buList.add(buObject.getBusinessUnit());
        GItemMaster itemFamily = null;
        if(itemMaster != null) {
            itemFamily = itemDAO.getPartFamily(itemMaster.getPartFamily(), buList);
            if(itemFamily != null && itemMaster.getPartNumber().equals(workOrder.getPartNumber())) {
                itemFamily= null;
            }
        }
        if (!commonValidationForAutoAssignSnToWo(agentInfo, workOrder, itemMaster, itemFamily, logId)) {
            return false;
        }
        List<GSerialAssign> existingSerialList = serialAssignDAO.getGSerialAssignRecords(workOrder.getWorkOrder(), workOrder.getBusinessUnit());
        List<IntSnTransTmp> existingIntSerialList = stgWorkOrderDAO.getIntSnTransForWorkOrder(workOrder.getWorkOrder(), workOrder.getBusinessUnit());
        int orderQty = workOrder.getOrderQty() == null ? 0 : workOrder.getOrderQty().intValue();
        int totalSn = existingSerialList.size() + existingIntSerialList.size() + finalList.size();
        if (totalSn >= orderQty) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The total Serial Numbers assigned in G_SERIAL_ASSIGN and INT_SN_TRANS_TMP combined %d already met or exceeds the Quantity Requested %d",
                            workOrder.getWorkOrder(), totalSn, orderQty));
            return false;
        }
        String startingSn = null;
        if (!StringHelper.isNullorEmpty(itemFamily.getLastSerialNumberUsed())) {
            startingSn = itemFamily.getLastSerialNumberUsed();
        } else {
            startingSn = itemFamily.getStartingSerialNumber();
        }

        String endingSn = StringHelper.isNullorEmpty(itemFamily.getEndingSerialNumber()) ? "" : itemFamily.getEndingSerialNumber();

        Integer quantity = 1;

        List<String> autoAssignSerials = getSerialWithPattern(itemFamily.getPatternNumber(), startingSn, endingSn, quantity);

        List<IntSnTransTmp> newSnList = new ArrayList<>();
        String lastSn = itemFamily.getLastSerialNumberUsed();
        for (String serialSn : autoAssignSerials) {
            IntSnTransTmp newSn = new IntSnTransTmp();
            newSn.setSerialnum(serialSn);
            newSn.setPartNumber(itemFamily.getPartNumber());
            newSn.setWorkOrder(workOrder.getWorkOrder());
            newSn.setHostOrganization(workOrder.getHostOrganization());
            newSn.setComponent(itemFamily.getPartNumber());
            newSn.setPartRev(workOrder.getPartRevision());
            newSn.setLotCode(workOrder.getWorkOrder());
            newSn.setRStatus("A");
            newSn.setOperation(snSetup.getDfltLabelOpCode());
            newSn.setOpdatetime(dateUtils.getCurrentDBDate());
            newSn.setOperator("system");
            newSn.setFromHost("F");
            String autoCreateConfig = "F";
            if ("T".equals(buObject.getAutoCreateConfiguration())
                    && "T".equals(itemMaster.getConfigurationRequired())
                    && workOrder.getOrderQty() != null
                    && workOrder.getOrderQty() > 0
                    && workOrderType != null
                    && "F".equals(workOrderType.getSuppressAutoCreateTc())) {
                autoCreateConfig = "T";
            }
            newSn.setCreateConfiguration(autoCreateConfig);
            newSnList.add(newSn);
            lastSn = serialSn;
        }
        if (!newSnList.isEmpty()) {
            finalList.add(newSnList.get(0));
        }
        itemFamily.setLastSerialNumberUsed(lastSn);
        businessUnitDAO.saveOrUpdateObject(itemFamily);
        return true;
    }

    public boolean autoAssignSerialToWorkOrder(AgentInfoDTO agentInfo, StgWorkOrder workOrder, SnSetup snSetup, GItemMaster itemMaster, GBusinessUnit buObject, long logId, GWorkOrderType workOrderType) throws SQLException, IOException {
        List<String> buList = new ArrayList<>();
        buList.add(buObject.getBusinessUnit());
        GItemMaster itemFamily = null;
        if(itemMaster != null) {
            itemFamily = itemDAO.getPartFamily(itemMaster.getPartFamily(), buList);
            if(itemFamily != null && itemMaster.getPartNumber().equals(workOrder.getPartNumber())) {
                itemFamily= null;
            }
        }
        if (!commonValidationForAutoAssignSnToWo(agentInfo, workOrder, itemMaster, itemFamily, logId)) {
            return false;
        }
        List<GSerialAssign> existingSerialList = serialAssignDAO.getGSerialAssignRecords(workOrder.getWorkOrder(), workOrder.getBusinessUnit());
        List<IntSnTransTmp> existingIntSerialList = stgWorkOrderDAO.getIntSnTransForWorkOrder(workOrder.getWorkOrder(), workOrder.getBusinessUnit());
        int orderQty = workOrder.getOrderQty() == null ? 0 : workOrder.getOrderQty().intValue();
        int totalSn = existingSerialList.size() + existingIntSerialList.size();
        if (totalSn >= orderQty) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The total Serial Numbers assigned in G_SERIAL_ASSIGN and INT_SN_TRANS_TMP combined %d already met or exceeds the Quantity Requested %d",
                            workOrder.getWorkOrder(), totalSn, orderQty));
            return false;
        }

        String startingSn = null;
        if (!StringHelper.isNullorEmpty(itemFamily.getLastSerialNumberUsed())) {
            startingSn = itemFamily.getLastSerialNumberUsed();
        } else {
            startingSn = itemFamily.getStartingSerialNumber();
        }

        String endingSn = StringHelper.isNullorEmpty(itemMaster.getEndingSerialNumber()) ? "" : itemFamily.getEndingSerialNumber();

        Integer quantity = orderQty - totalSn;

        List<String> autoAssignSerials = getSerialWithPattern(itemFamily.getPatternNumber(), startingSn, endingSn, quantity);

        List<IntSnTransTmp> newSnList = new ArrayList<>();
        String lastSn = itemFamily.getLastSerialNumberUsed();
        for (String serialSn : autoAssignSerials) {
            IntSnTransTmp newSn = new IntSnTransTmp();
            newSn.setSerialnum(serialSn);
            newSn.setPartNumber(itemFamily.getPartNumber());
            newSn.setWorkOrder(workOrder.getWorkOrder());
            newSn.setHostOrganization(workOrder.getHostOrganization());
            newSn.setComponent(itemFamily.getPartNumber());
            newSn.setPartRev(workOrder.getPartRevision());
            newSn.setLotCode(workOrder.getWorkOrder());
            newSn.setRStatus("A");
            newSn.setOperation(snSetup.getDfltLabelOpCode());
            newSn.setOpdatetime(dateUtils.getCurrentDBDate());
            newSn.setOperator("system");
            newSn.setFromHost("F");
            String autoCreateConfig = "F";
            if ("T".equals(buObject.getAutoCreateConfiguration())
                    && "T".equals(itemMaster.getConfigurationRequired())
                    && workOrder.getOrderQty() != null
                    && workOrder.getOrderQty() > 0
                    && workOrderType != null
                    && "F".equals(workOrderType.getSuppressAutoCreateTc())) {
                autoCreateConfig = "T";
            }
            newSn.setCreateConfiguration(autoCreateConfig);
            newSnList.add(newSn);
            lastSn = serialSn;
        }
        businessUnitDAO.saveOrUpdateObjects(newSnList);

        itemFamily.setLastSerialNumberUsed(lastSn);
        businessUnitDAO.saveOrUpdateObject(itemFamily);
        return true;
    }

    // Code from serialNumberRangeService, since we cannot import service into dao
    private List<String> getSerialWithPattern(String snPattern, String startingSn, String endingSn, Integer quantity) {
        List<String> serials = new ArrayList<>();
        String prefix;
        String suffix;
        String midstr;
        int s;
        int e = 0;
        boolean intRange = false;

        if (!StringHelper.isNullorEmpty(startingSn) && !serialPatternMatch(snPattern, startingSn)) {
            return serials;
        }

        if (!StringHelper.isNullorEmpty(endingSn) && !serialPatternMatch(snPattern, endingSn)) {
            return serials;
        }

        if (!StringHelper.isNullorEmpty(startingSn) && StringHelper.isNullorEmpty(endingSn) && quantity <= 0) {
            // Only Stargin SN and pattern passed, return the SN
            serials.add(startingSn);
        } else if (StringHelper.isNullorEmpty(startingSn) && !StringHelper.isNullorEmpty(endingSn)) {
            // Only Ending SN and pattern passed, ignore qty and return the SN
            serials.add(endingSn);
        } else {
            s = snPattern.indexOf("?");
            if (s > -1) {
                e = (startingSn.length() - snPattern.length()) + (s + 1); // SN could be longer than pattern, need the offset
                intRange = true;
            } else {
                Matcher matcher = Pattern.compile("[\\^#]").matcher(snPattern);
                while (matcher.find()) {
                    s = (s > -1) ? Integer.min(s, matcher.start()) : matcher.start();
                    e = Integer.max(s, matcher.end());
                }
            }

            prefix = startingSn.substring(0, s);
            suffix = startingSn.substring(e, startingSn.length());
            midstr = startingSn.substring(s, e);
            serials = getSerialNumbers(midstr, endingSn, quantity, prefix, suffix, intRange);

            String lastSn = serials.get(serials.size() - 1);
            if (!StringHelper.isNullorEmpty(endingSn) && ((quantity > 0 && serials.size() != quantity) || !lastSn.equals(endingSn))) {
                serials.clear();
            }
        }

        return serials;
    }

    public boolean serialPatternMatch(String snPattern, String serialNumber) {
        boolean serialPassed = true;
        int pos = 0;
        char[] pattern = snPattern.toUpperCase().toCharArray();
        char[] serial = serialNumber.toUpperCase().toCharArray();

        if (serialNumber.length() != snPattern.length() && !snPattern.contains("?")) { // DDD: might need refactoring. Do not have time to do that 9/21/18
            serialPassed = false;
        } else {
            OUTER:
            for (int i = 0; i <= pattern.length - 1; i++) {
                if (serial.length < pos) {
                    serialPassed = false;
                    break;
                }

                switch (pattern[i]) {
                    case '#': // numeric character expected
                        if (!Character.isDigit(serial[pos])) {
                            serialPassed = false;
                            break OUTER;
                        }
                        break;
                    case '^': // alpha character expected
                        if (!Character.isLetter(serial[pos])) {
                            serialPassed = false;
                            break OUTER;
                        }
                        break;
                    case '?': // numeric range 1-n expected
                        if (!Character.isDigit(serial[pos])) {
                            serialPassed = false;
                            break OUTER;
                        } else {
                            for (int x = pos; x <= serial.length - 1; x++) {
                                if ((serial.length <= pos + 1) || !Character.isDigit(serial[pos + 1])) {
                                    break;
                                }
                                pos++;
                            }
                        }
                        break;
                    default: // liternal match expected
                        if (pattern[i] != serial[pos]) {
                            serialPassed = false;
                            break OUTER;
                        }
                        break;
                }
                pos++;
            }
        }
        return serialPassed;
    }

    private List<String> getSerialNumbers(String startingSn, String endingSn, Integer quantity, String prefix, String suffix, boolean useIntRange) {
        List<String> response = new ArrayList<>();
        String nextSn = startingSn;
        int i;

        if (quantity > 0) {
            for (i = 0; i < quantity; i++) {
                response.add(prefix + nextSn + suffix);
                nextSn = increment(nextSn, useIntRange);
            }
        } else if (!"".equals(endingSn)) {
            String thisSn = "";
            for (i = 0; i < 1000; i++) {  // Sanity check so we don't go into an infinite loop if ending SN will never match due to a pattern issue
                thisSn = prefix + nextSn + suffix;
                response.add(thisSn);
                nextSn = increment(nextSn, useIntRange);
                if (thisSn.equals(endingSn)) {
                    break;
                }
            }
        }

        return response;
    }

    private String increment(String number, boolean useIntRange) {
        if (useIntRange) {
            // should be safe to cast as int, we've already verified from pattern that it's a number
            int s = Integer.parseInt(number);
            return Integer.toString(s + 1);
        } else {
            char[] cars = number.toUpperCase().toCharArray();
            OUTER:
            for (int i = cars.length - 1; i >= 0; i--) {
                switch (cars[i]) {
                    case 'Z':
                        cars[i] = 'A';
                        break;
                    case '9':
                        cars[i] = '0';
                        break;
                    default:
                        if (Character.isLetterOrDigit(cars[i])) {
                            cars[i]++;
                            break OUTER;
                        }
                        break;
                }
            }
            return String.valueOf(cars);
        }
    }

    public Boolean processSubAgentWoPicklist(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;

        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order Picklist", logs);

        Date lastRan = null;
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WO_PICK_LIST");
        lastRan = hostDateObj.getDateModified();

        OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;

        SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

        String orgCode = agentOptions.organizationID;
        String[] orgCodes = orgCode.split(";");
        List<String> orgIds = getOrganizationIds(sessionFactoryORA, orgCodes);

        StringBuilder woPicklistSql = new StringBuilder(1024);
        woPicklistSql.append("select * from TIPQA_WO_PICK_LIST_V ");
        woPicklistSql.append("WHERE 1=1 ");

        if (!agentOptions.organizationID.isEmpty()) {
            woPicklistSql.append("AND ORGANIZATION_ID IN (:orgIds) ");
        }
        if (!isNull(lastRan)) {
            woPicklistSql.append("AND (LAST_UPDATE_DATE > :lastRan) ");  //or LAST_UPDATE_DATE_SETS > :lastRan
        }
        woPicklistSql.append(" ORDER BY WORK_ORDER ");      // picklist should be processed on WO break;

        Date hostRecordDate = null;
        Date currentDate = null;

        if (!isNull(sessionFactoryORA)) {
            Session session = sessionFactoryORA.openSession();
            try {
                SQLQuery query = session.createSQLQuery(woPicklistSql.toString());

                if (!agentOptions.organizationID.isEmpty()) {
                    query.setParameterList("orgIds", orgIds);
                }
                if (!isNull(lastRan)) {
                    query.setParameter("lastRan", lastRan);
                } else {
                    lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                }
                currentDate = lastRan;

                String prevWorkOrder = null;
                String currentWorkOrder = null;

                List<Object[]> hostWoPickLists = query.list();
                for (Object[] queryResult : hostWoPickLists) {
                    hostRecordDate = (Date) queryResult[0];

                    currentWorkOrder = (String) queryResult[1];

                    if ( !Objects.equals(prevWorkOrder, currentWorkOrder) ) {
                        // check for existense of the current work order
                        GWorkOrders gWorkOrder = stgWorkOrderDAO.getWorkOrder(agentInfo.getBusinessUnit(), currentWorkOrder);
                        Boolean workOrderExists = gWorkOrder.getGWorkOrdersPk() > 0L;

                        if (!workOrderExists) {
                            // run work order agent with WorkOrder filter;
                            processAgentWorkOrder(agentInfo, logId, currentWorkOrder);
                        }
                        prevWorkOrder = currentWorkOrder;
                    }

                    agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Work Order Picklist record: " + queryResult[3].toString(), logs);

                    StgWoPickList stgWoPickList = new StgWoPickList();

                    stgWoPickList.setHostLastImportDate(dateUtils.getDateTime());
                    stgWoPickList.setHostOrganization(queryResult[3].toString());
                    stgWoPickList.setHostLastModifiedDate(hostRecordDate);
                    stgWoPickList.setBusinessUnit(agentInfo.getBusinessUnit());
                    stgWoPickList.setHostMrpType(agentInfo.getMrpType());
                    stgWoPickList.setTransType("A");
                    stgWoPickList.setrStatus("A");

                    stgWoPickList.setWorkOrder((String) queryResult[1]);
                    stgWoPickList.setComponent((String) queryResult[6]);
                    stgWoPickList.setComponentDesc((String) queryResult[7]);
                    stgWoPickList.setComponentRev((String) queryResult[8]);
                    stgWoPickList.setOperation((queryResult[9]!=null)? queryResult[9].toString() : null);
                    stgWoPickList.setQtyRequired((queryResult[10] != null)? ((BigDecimal) queryResult[10]).longValue() : 0L);
                    stgWoPickList.setQtyIssued((queryResult[11] != null)? ((BigDecimal) queryResult[11]).longValue() : 0L);
                    stgWoPickList.setBatchLotCode((String) queryResult[14]);
                    stgWoPickList.setSerialNumber((String) queryResult[15]);
                    stgWoPickList.setLlComponentBomConfigId((queryResult[16]!=null)? queryResult[16].toString() : null);

                    Long transQty = (queryResult[12] != null )? ((BigDecimal) queryResult[12]).longValue() : null;

                    if (transQty != null && transQty < 0 ) {
                        stgWoPickList.setrStatus("P");
                    } else {
                        stgWoPickList.setrStatus(("I"));
                    }

                    response = stgWoPickListDAO.saveWoPickList(stgWoPickList, true, logId, agentInfo, logs);
                    if (hostRecordDate.after(currentDate)) {
                        currentDate = hostRecordDate;
                    }
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                session.close();
                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order PickList", logs);
            }
        }

        return response;
    }

    public Boolean processSubAgentWoAsLotCode(AgentInfoDTO agentInfo, long logId, SnSetup snSetup, StgWorkOrder workOrder) throws Exception {
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order as LotCode");

        GItemMaster itemMaster = stgWorkOrderDAO.getRouteInfo(workOrder.getPartNumber(), agentInfo.getBusinessUnit());
        GBusinessUnit buObject = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());

        if ("T".equals(buObject.getAutoCreateLotConfiguration()) &&
                "T".equals(buObject.getWorkOrderAsLotCode()) &&
                "T".equals(snSetup.getActivateTraceItemConfig()) &&
                "T".equals(itemMaster.getConfigurationRequired()) &&
                "T".equals(itemMaster.getTraceByLotCode()) &&
                "F".equals(itemMaster.getTraceBySerialNumber())) {
            IntSnTransTmp intSnTransTmp = new IntSnTransTmp();

            intSnTransTmp.setPartNumber(workOrder.getPartNumber());
            intSnTransTmp.setWorkOrder(workOrder.getWorkOrder());
            intSnTransTmp.setHostOrganization(workOrder.getHostOrganization());
            intSnTransTmp.setComponent(workOrder.getPartNumber());
            intSnTransTmp.setPartRev(workOrder.getPartRevision());
            intSnTransTmp.setLotCode(workOrder.getWorkOrder());

            intSnTransTmp.setRStatus("P");
            intSnTransTmp.setSerialnum(null);
            intSnTransTmp.setOpdatetime(dateUtils.getDateTime());
            intSnTransTmp.setOperator("system");
            intSnTransTmp.setFromHost("T");
            intSnTransTmp.setCreateConfiguration("T");
            intSnTransTmp.setBusinessUnit(agentInfo.getBusinessUnit());
            intSnTransTmp.setAttachmentGrp(0L);
            if (snSetup.getDfltLabelOpCode() != null) {
                intSnTransTmp.setOperation(snSetup.getDfltLabelOpCode());
            } else {
                intSnTransTmp.setOperation(EnumTypes.WO_SUBAGENT_LOTCODE.DEFAULT_ASSIGN_OPERATION.getValue());
            }

            stgWorkOrderDAO.saveIntSnTransTmp(intSnTransTmp, true, logId, agentInfo);
        }
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order as LotCode");

        return true;
    }

    public Boolean processSubAgentOperations(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws SQLException, IOException {
        // OPERATION
        Boolean response = false;
        try {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Operation Subagent", logs);

            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;

            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "OPERATION");
            lastRan = hostDateObj.getDateModified();

            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_OPERATION_V ");
            sql.append("WHERE 1=1 ");
            if (!agentOptions.organizationID.isEmpty()) {
                sql.append("AND ORGANIZATION_ID IN (:orgIds) ");
            }
            if (!isNull(lastRan)) {
                sql.append("and (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            Date hostRecordDate = null;
            Date currentDate = null;

            List<String> orgIds = new ArrayList<>();

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    orgIds = getOrganizationIds(sessionFactoryORA, agentOptions.organizationID.split(";"));
                    query.setParameterList("orgIds", orgIds);

                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }
                    currentDate = lastRan;
                    List<Object[]> hostOperations = query.list();
                    for (Object[] queryResult : hostOperations) {
                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Operation record: " + (String) queryResult[2], logs);

                        hostRecordDate = (Date) queryResult[0];

                        StgOperation stgOperation = new StgOperation();
                        stgOperation.setTransType("A");
                        stgOperation.setrStatus("A");
                        stgOperation.setBusinessUnit(agentInfo.getBusinessUnit());

                        stgOperation.setOrganizationId((queryResult[1] != null) ? ((BigDecimal) queryResult[1]).longValue() : 0L);  // default not given
                        stgOperation.setOperationCode((String) queryResult[2]);
                        stgOperation.setOperationDesc((queryResult[3] != null) ? queryResult[3].toString() : "");
                        stgOperation.setDepartmentCode((String) queryResult[4]);
                        stgOperation.setDepartmentId((queryResult[5] != null) ? ((BigDecimal) queryResult[5]).longValue() : 0L);  // default not given
                        stgOperation.setStandardOperationId((queryResult[6] != null) ? ((BigDecimal) queryResult[6]).longValue() : 0L);

                        response = stgOperationDAO.saveOperation(stgOperation, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }
        } catch (Exception e) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processSubAgentOperation Exception: " + e.getMessage(), logs);
        } finally {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Operation", logs);
        }

        return response;
    }

    public boolean processSubAgentWoRouting(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        boolean response = false;
        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order Routing", logs);
        lastRan = null;
        hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WO_ROUTING");
        lastRan = hostDateObj.getDateModified();

        StringBuilder woRoutingSql = new StringBuilder(1024);
        woRoutingSql.append("SELECT * FROM ( ");
        woRoutingSql.append("select * from TIPQA_WO_ROUTING_V ");
        woRoutingSql.append("WHERE 1=1 ");

        if (!agentOptions.organizationID.isEmpty()) {
            woRoutingSql.append("AND ORGANIZATION_ID IN (:orgIds) ");
        }
        if (!isNull(lastRan)) {
            woRoutingSql.append("AND (LAST_UPDATE_DATE > :lastRan) ");  //or LAST_UPDATE_DATE_SETS > :lastRan
        }

        hostRecordDate = null;
        currentDate = null;

        if (!isNull(sessionFactoryORA)) {
            session = sessionFactoryORA.openSession();
            try {
                Boolean routingDeletionViewPresent = isViewPresent(sessionFactoryORA, "TIPQA_WO_ROUTING_DV");

                if (routingDeletionViewPresent) {
                    woRoutingSql.append(" union select * from TIPQA_WO_ROUTING_DV ");
                }

                woRoutingSql.append(") ");
                woRoutingSql.append("ORDER BY ORGANIZATION_ID, ROUTE_CODE, WORK_ORDER ");

                SQLQuery query = session.createSQLQuery(woRoutingSql.toString());

                if (!agentOptions.organizationID.isEmpty()) {
                    query.setParameterList("orgIds", orgIds);
                }
                if (!isNull(lastRan)) {
                    query.setParameter("lastRan", lastRan);
                } else {
                    lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                }
                currentDate = lastRan;

                Object[] prevHeader = {null, null, null};
                Object[] curHeader = new Object[3];

                long routeHeaderId = 0;

                List<Object[]> hostWoRouting = query.list();
                for (Object[] queryResult : hostWoRouting) {
                    hostRecordDate = (Date) queryResult[0];

                    String organizationId = queryResult[2].toString();
                    String routeCode = (String) queryResult[4];
                    String workOrder = (String) queryResult[5];
                    curHeader[0] = organizationId;
                    curHeader[1] = routeCode;
                    curHeader[2] = workOrder;

                    agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Work Order Routing record: " + queryResult[3].toString(), logs);

                    StgWorkOrderRouteHeader stgWoRouteHeader = new StgWorkOrderRouteHeader();

                    if (! Arrays.equals(prevHeader, curHeader)) {
                        stgWoRouteHeader.setHostLastImportDate(dateUtils.getDateTime());
                        stgWoRouteHeader.setHostOrganization((String) organizationId);
                        stgWoRouteHeader.setHostLastModifiedDate(hostRecordDate);
                        stgWoRouteHeader.setHostMrpType(agentInfo.getMrpType());
                        stgWoRouteHeader.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgWoRouteHeader.setrStatus("A");
                        stgWoRouteHeader.setTransType((String) queryResult[1]);

                        stgWoRouteHeader.setWorkOrder((String) queryResult[5]);

                        stgWoRouteHeader.setTemplateRouteNumberUsed(1L);
                        stgWoRouteHeader.setWorkOrderStatus("REL");

                        response = stgWorkOrderRouteHeaderDAO.saveWorkOrderRouteHeader(stgWoRouteHeader, true, logId, agentInfo);

                        prevHeader = Arrays.copyOf(curHeader, curHeader.length);

                        StgWorkOrderRouteHeader savedStgRouteHeader = stgWorkOrderRouteHeaderDAO.getStgRouteHeader(organizationId, workOrder, agentInfo.getBusinessUnit());
                        if (savedStgRouteHeader != null) {
                            routeHeaderId = savedStgRouteHeader.getWorkOrderRouteHeaderId();
                        }
                    }

                    StgWorkOrderOperationSteps stgWorkOrderOperationSteps = new StgWorkOrderOperationSteps();

                    stgWorkOrderOperationSteps.setHostLastImportDate(dateUtils.getDateTime());
                    stgWorkOrderOperationSteps.setBusinessUnit(agentInfo.getBusinessUnit());
                    stgWorkOrderOperationSteps.setrStatus("A");
                    stgWorkOrderOperationSteps.setTransType((String) queryResult[1]);

                    stgWorkOrderOperationSteps.setStepOrder((queryResult[6] != null)? ((BigDecimal)queryResult[6]).longValue() : 0L);
                    stgWorkOrderOperationSteps.setStepOrderDesc((String) queryResult[7]);
                    stgWorkOrderOperationSteps.setOperationCode((String) queryResult[8]);
                    stgWorkOrderOperationSteps.setDeptCode((String) queryResult[11]);

                    stgWorkOrderOperationSteps.setLaunchExternalType("N");
                    stgWorkOrderOperationSteps.setAltOperation("N");
                    stgWorkOrderOperationSteps.setOpControlInspection("F");
                    stgWorkOrderOperationSteps.setOpControlManufacturing("F");
                    stgWorkOrderOperationSteps.setOpControlOsp("F");

                    // set the header id
                    stgWorkOrderOperationSteps.setWorkOrderRouteHeaderId(routeHeaderId);

                    response = stgWorkOrderOperationStepsDAO.saveWorkOrderOperationSteps(stgWorkOrderOperationSteps, true, logId, agentInfo, logs);

                    if (hostRecordDate.after(currentDate)) {
                        currentDate = hostRecordDate;
                    }
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                session.close();
                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order Routing", logs);
            }
        }
        return response;
    }

    public Boolean processAgentASL(AgentInfoDTO agentInfo, long logId) throws Exception {
        boolean isSuccessful = false;

        return isSuccessful;

    }

    public Boolean processAgentVendor(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;
        return response;
    }

    public Boolean processAgentProject(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;
        return response;
    }


    public Boolean processAgentCustomer(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;
        return response;
    }

    public Boolean processAgentPoLine(AgentInfoDTO agentInfo, long logId)
            throws Exception {

        Boolean response = false;
        return response;
    }

    public Boolean processAgentRouting(AgentInfoDTO agentInfo, long logId)
            throws  Exception {
        Boolean response = false;
        return response;
    }

    public Boolean processAgentRepairOrder(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;

        return response;
    }


    public Boolean processAgentReceiver(AgentInfoDTO agentInfo, long logId)
            throws Exception{
        Boolean response = false;
        return  response;
    }

}
