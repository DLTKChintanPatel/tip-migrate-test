// LINT_TAG 43C0971D8E4D75D0012851BF28619E0E662BC19155F8C0AF564157D81E5674ED
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.DeltekToQAOptions;
import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.GWorkOrderType;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.IntSnTransTmp;
import com.tiptech.tipqadatamodel.domain.SNAssignTransTypeList;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.StgBomLower;
import com.tiptech.tipqadatamodel.domain.StgBomUpper;
import com.tiptech.tipqadatamodel.domain.StgProject;
import com.tiptech.tipqadatamodel.domain.StgAsl;
import com.tiptech.tipqadatamodel.domain.StgCommCode;
import com.tiptech.tipqadatamodel.domain.StgItemMaster;
import com.tiptech.tipqadatamodel.domain.StgProject;
import com.tiptech.tipqadatamodel.domain.StgReceiver;
import com.tiptech.tipqadatamodel.domain.StgSerialNum;
import com.tiptech.tipqadatamodel.domain.StgVendor;
import com.tiptech.tipqadatamodel.domain.StgVendorSites;
import com.tiptech.tipqadatamodel.domain.StgCustomer;
import com.tiptech.tipqadatamodel.domain.StgCustomerSites;
import com.tiptech.tipqadatamodel.domain.StgRouting;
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
import com.tiptech.tipqadatamodel.util.AgentUtil;
import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import java.io.IOException;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.sql.SQLException;
import java.util.Date;
import java.util.List;
import java.util.ArrayList;
import java.util.StringJoiner;
import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import static java.util.Objects.isNull;

/**
 * @author muntasir
 */
@Repository(value = "InterfaceDeltekToTipQaDAO")
@Transactional
public class InterfaceDeltekToTipQaDAO extends InterfaceERPToTipQaDAO {

    final static Logger logger = LogManager.getLogger(InterfaceDeltekToTipQaDAO.class);

    @Autowired
    private StgRoutingDAO stgRoutingDAO;

    @Autowired
    private StgOperationDAO stgOperationDAO;

    @Autowired
    private InterfaceDAO interfaceDAO;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private StgItemMasterDAO stgItemMasterDAO;

    @Autowired
    private StgCommCodeDAO stgCommCodeDAO;

    @Autowired
    private StgProjectDAO stgProjectDAO;

    @Autowired
    private StgAslDAO stgAslDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private StgWorkOrderDAO stgWorkOrderDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private StgWoPickListDAO stgWoPickListDAO;

    @Autowired
    private StgWorkOrderRouteHeaderDAO stgWorkOrderRouteHeaderDAO;

    @Autowired
    private StgWorkOrderOperationStepsDAO stgWorkOrderOperationStepsDAO;

    @Autowired
    private WorkOrderDAO workOrderDAO;

    @Autowired
    private StgBomDAO stgBomDAO;

    @Autowired
    private StgCustomerDAO stgCustomerDAO;

    @Autowired
    private StgReceiverDAO stgReceiverDAO;

    @Autowired
    private StgSerialNumDAO stgSerialNumDAO;

    @Autowired
    private GSerialAssignDAO serialAssignDAO;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private StgVendorDAO stgVendorDAO;

    private String DEFAULT_LAST_RUN = "1970-01-01 00:00:00";

    private SimpleDateFormat lastRunDateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss.SSS");

    @PostConstruct
    public void getEBSConnection() throws Exception {
        getEBSConnection(MRP_TYPE.DELTEK);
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

            String viewName = "TIPQA_COMM_CODE_V";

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

                    Boolean isMainViewPresent = isViewPresent(sessionFactoryDeltek, viewName, agentInfo);

                    if (!isMainViewPresent) {
                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Commodity View: " + viewName + " is missing", logs);
                        session.close();
                        return false;
                    }

                    SQLQuery query = session.createSQLQuery(sql.toString());
                    if (!isNull(lastRan)) {
                        String lastRanString =  lastRunDateFormat.format(lastRan);
                        query.setParameter("lastRan", lastRanString);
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
                        hostRecordDate = (Date) queryResult[3];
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
        List<AgentLogDTO> logs = new ArrayList<>();

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ItemMaster");
            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;

            String organizationFilter = agentOptions.companyID;
            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "ITEM_MASTER");
            lastRan = hostDateObj.getDateModified();

            StringBuilder sql = new StringBuilder(1024);
            String viewName =  "TIPQA_ITEM_MASTER_V";
            sql.append("select * from ");
            sql.append(viewName);
            sql.append(" WHERE 1=1 ");
            if (!agentOptions.companyID.isEmpty()) {
                sql.append(" AND HOST_ORGANIZATION = :hostOrganizationFilter ");
            }
            if (!isNull(lastRan)) {
                sql.append(" AND (LAST_UPDATE_DATE > :lastRan) ");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            Date hostRecordDate = null;
            Date currentDate = null;

            SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryDel)) {
                Session session = sessionFactoryDel.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());

                    Boolean isMainViewPresent = isViewPresent(sessionFactoryDel, viewName, agentInfo);

                    if (!isMainViewPresent) {
                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Item Master View: " + viewName + " is missing", logs);
                        return false;
                    }

                    if (!agentOptions.companyID.isEmpty()) {
                        query.setParameter("hostOrganizationFilter", organizationFilter);
                    }
                    if (!isNull(lastRan)) {
                        String lastRanString = lastRunDateFormat.format(lastRan);
                        query.setParameter("lastRan", lastRanString);
                    } else {
                        lastRan = DateUtils.getDateFromISOString(DEFAULT_LAST_RUN);
                    }

                    currentDate = lastRan;

                    List<Object[]> hostItemMasters = query.list();
                    for (Object[] queryResult : hostItemMasters) {

                        String partNumber = (String) queryResult[4];
                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "ItemMaster record: " + partNumber, logs);

                        StgItemMaster stgItemMaster = new StgItemMaster();
                        stgItemMaster.setHostOrganization(queryResult[28].toString());
                        stgItemMaster.setPartNumber(partNumber);
                        hostRecordDate = (Date) queryResult[0];
                        int fieldNo = 5;
                        stgItemMaster.setPartPlanner((String) queryResult[fieldNo++]);
                        stgItemMaster.setClassCode((String) queryResult[fieldNo++]);
                        stgItemMaster.setPartRevision((String) queryResult[fieldNo++]);
                        stgItemMaster.setPartDesc((String) queryResult[fieldNo++]);
                        fieldNo++;
                        stgItemMaster.setPartBuyer((String) queryResult[fieldNo++]);
                        stgItemMaster.setProdGroup((String) queryResult[fieldNo++]);

                        stgItemMaster.setCommRefNum((String) queryResult[fieldNo++]);
                        BigDecimal partStdCost = (BigDecimal) queryResult[fieldNo++];
                        stgItemMaster.setPartStdCost(partStdCost);
                        stgItemMaster.setInvCode((String) queryResult[fieldNo++]);
                        stgItemMaster.setFactoryCode((String) queryResult[fieldNo++]);
                        Short selfLife = (Short) queryResult[fieldNo++];
                        stgItemMaster.setShelfLife(selfLife.longValue());
                        stgItemMaster.setTraceBySerialNumber((String) queryResult[fieldNo++]);
                        stgItemMaster.setTraceByLotCode((String) queryResult[fieldNo++]);
                        stgItemMaster.setTraceByDateCode(queryResult[fieldNo++].toString());
                        stgItemMaster.setTraceByShelfLife("F");  // default F
                        stgItemMaster.setTraceByReceiverNumber(queryResult[fieldNo++].toString());
                        stgItemMaster.setUnitOfMeasure(queryResult[fieldNo++].toString());
                        stgItemMaster.setModelNumber((String) queryResult[fieldNo++]);
                        stgItemMaster.setItemMake((String) queryResult[fieldNo++]);
                        stgItemMaster.setItemBuy((String) queryResult[fieldNo++]);
                        stgItemMaster.setInspRequired( (String) queryResult[fieldNo++]);
                        stgItemMaster.setRiPlanningRequired((String) queryResult[fieldNo++]);

                        stgItemMaster.setTransType("A");
                        stgItemMaster.setrStatus("A");
                        stgItemMaster.setTraceByHeatCode("F");
                        stgItemMaster.setTraceByTraceCode("F");
                        stgItemMaster.setAutoGenSerialNumber("O");
                        stgItemMaster.setItemCfeGfe("F");
                        stgItemMaster.setProprietary("F");
                        stgItemMaster.setTraceByUid("F");
                        stgItemMaster.setTraceByWorkOrder("F");
                        stgItemMaster.setConfigurationRequired("F");
                        stgItemMaster.setPrvntWoCloseOpenIp("F");
                        stgItemMaster.setPrvntWoCloseOpenNc("F");
                        stgItemMaster.setPrvntWoCloseMissingConfig("F");
                        stgItemMaster.setPrvntWoCloseIncompConfig("F");
                        stgItemMaster.setPrvntWoCloseDeviceConfig("F");
                        stgItemMaster.setPrvntWoCloseRoutedQty("F");
                        stgItemMaster.setTimeControlledItem("F");
                        stgItemMaster.setSoftwareRequired("F");
                        stgItemMaster.setHazmatControlled("F");
                        stgItemMaster.setItemType("E");
                        stgItemMaster.setSoftwareType("N");
                        stgItemMaster.setLineReplaceableUnit("N");
                        stgItemMaster.setMslLevel("1");
                        stgItemMaster.setCotsItem("F");
                        stgItemMaster.setExternallyManaged("F");
                        stgItemMaster.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgItemMaster.setHostLastImportDate(dateUtils.getDateTime());
                        stgItemMaster.setHostMrpType(agentInfo.getMrpType());
                        stgItemMaster.setHostLastModifiedDate(hostRecordDate);

                        response = stgItemMasterDAO.saveItemMaster(stgItemMaster, true, logId, agentInfo, logs);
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
                    "InterfaceDeltekToTipQaDAO.processAgentItemMaster Exception: " + e.getMessage(), logs);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Item Master");
        }
        return response;
    }

    public Boolean processAgentWorkOrder(AgentInfoDTO agentInfo, long logId, String subAgentWorkOrder)      // subAgentWorkOrder is not null if its run from its subagent
            throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order");
            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);

//            String[] orgCodes = agentOptions.organizationID.split(";");
            String[] orgIds = getOrganizationIDFilters(agentOptions);

            Date lastRan = null;
            Date hostRecordDate = null;
            Date currentDate = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WORK_ORDER");
            lastRan = hostDateObj.getDateModified();

            String mainViewName = "TIPQA_WORK_ORDER_V";
            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * from ");
            sql.append(mainViewName);
            sql.append(" WHERE 1=1 ");

            if (!isNull(subAgentWorkOrder)) {
                sql.append("AND WORK_ORDER = :subAgentWorkOrder ");
            }
            if (!agentOptions.companyID.isEmpty()) {
                sql.append("AND HOST_ORGANIZATION IN (:orgIds) ");
            }
            if (!isNull(lastRan)) {
                sql.append("AND (LAST_UPDATE_DATE > :lastRan) ");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            StringBuilder projectSql = new StringBuilder(1024);
            projectSql.append("select PROJECT from TIPQA_CONTRACT_V ");
            projectSql.append("where PROJECT = :projectId ");
            if (!agentOptions.companyID.isEmpty()) {
                projectSql.append("and HOST_ORGANIZATION in (:orgIds) ");
            }

            StringBuilder contractSql = new StringBuilder(1024);
            contractSql.append("select CONTRACT from G_CONTRACT ");
            contractSql.append("where PROJECT = :project and (BUSINESS_UNIT in (:businessUnit)) ");

            if (!isNull(sessionFactoryDeltek)) {
                Session session = sessionFactoryDeltek.openSession();
                try {
                    boolean mainViewPresent = isViewPresent(sessionFactoryDeltek, mainViewName, agentInfo);
                    if (!mainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "Work Order agent Error: " + mainViewName + " not found");
                        session.close();
                        return false;
                    }
                    SQLQuery query = session.createSQLQuery(sql.toString());
//                    SQLQuery projectQuery = session.createSQLQuery(projectSql.toString());
                    SQLQuery contractQuery = session.createSQLQuery(contractSql.toString());

                    if (!isNull(subAgentWorkOrder)) {
                        query.setParameter("subAgentWorkOrder", subAgentWorkOrder);
                    }

                    if (!agentOptions.companyID.isEmpty()) {
                        query.setParameterList("orgIds", orgIds);
                    }

                    if (!isNull(lastRan)) {
                        String lastRanString = lastRunDateFormat.format(lastRan);
                        query.setParameter("lastRan", lastRanString);
                    } else {
                        lastRan = DateUtils.getDateFromISOString(DEFAULT_LAST_RUN);
                    }
                    currentDate = lastRan;

                    String project = null;
                    String contract = null;

                    SnSetup snSetup = stgWorkOrderDAO.getSnSetup(agentInfo.getBusinessUnit());

                    List<Object[]> hostWorkOrders = query.list();
                    for (Object[] queryResult : hostWorkOrders) {
                        hostRecordDate = (Date) queryResult[9];
                        project = (String) queryResult[3];

//                        if (projectId != null) {
//                            projectQuery.setParameter("projectId", projectId);
//                            projectQuery.setParameter("orgIds", orgIds);
//
//                            project = (String) projectQuery.getSingleResult();
//                        } else {
//                            project = null;
//                        }

                        if (project != null) {
                            contractQuery.setParameter("project", project);
                            contractQuery.setParameter("businessUnit", agentInfo.getBusinessUnit());
                            try {
                                contract = (String) contractQuery.getSingleResult();
                            } catch (Exception e) {
                                contract = null;
                            }
                        } else {
                            contract = null;
                        }

                        StgWorkOrder stgWorkOrder = new StgWorkOrder();

                        stgWorkOrder.setHostLastImportDate(dateUtils.getDateTime());
                        stgWorkOrder.setHostOrganization((String) queryResult[14]);
                        stgWorkOrder.setHostLastModifiedDate(hostRecordDate);
                        stgWorkOrder.setHostMrpType(agentInfo.getMrpType());
                        stgWorkOrder.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgWorkOrder.setrStatus("A");
                        stgWorkOrder.setTransType("A");

                        stgWorkOrder.setWorkOrder((String) queryResult[0]);
                        stgWorkOrder.setPartNumber((String) queryResult[1]);
                        stgWorkOrder.setOrderQty((queryResult[2] != null)? ((BigDecimal) queryResult[2]).longValue(): null);
                        stgWorkOrder.setJobDate((Date) queryResult[4]);
                        stgWorkOrder.setSchCompleteDate((Date) queryResult[5]);
                        stgWorkOrder.setPlanner((String) queryResult[6]);
                        stgWorkOrder.setPartRevision((String) queryResult[7]);
                        stgWorkOrder.setPartStdCost((queryResult[8] != null)? ((BigDecimal) queryResult[8]).longValue() : null);
                        stgWorkOrder.setConfigEffDate((Date) queryResult[12]);
                        stgWorkOrder.setBomConfigId(StringHelper.getStringValueFromQueryResult(queryResult[13]));
                        stgWorkOrder.setWorkSupervisor(StringHelper.getStringValueFromQueryResult(queryResult[16]));
                        stgWorkOrder.setWorkOrderStatus(StringHelper.getStringValueFromQueryResult(queryResult[17], "REL"));
                        stgWorkOrder.setWarehouse((String) queryResult[23]);
                        stgWorkOrder.setWorkOrderType(StringHelper.getStringValueFromQueryResult(queryResult[25], "P"));

                        stgWorkOrder.setProject(project);
                        stgWorkOrder.setContract(contract);

                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "WorkOrder record: " + stgWorkOrder.getWorkOrder(), logs);

                        response = stgWorkOrderDAO.saveWorkOrder(stgWorkOrder, true, logId, agentInfo, logs);

                        // Process WO as LotCode subagent
                        processSubAgentWoAsLotCode(agentInfo, logId, snSetup, stgWorkOrder, logs);
                        //processSubAgentWoSNAssign(agentInfo, logId, snSetup, stgWorkOrder, orgIds, logs);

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
                }


                // WO Pick List
                if (agentOptions.activateWorkOrderPickList != null && agentOptions.activateWorkOrderPickList == true && isNull(subAgentWorkOrder)) {
                    response = processSubAgentWoPicklist(agentInfo, logId, logs);
                }

                // WO Routing
                processSubAgentWoRouting(agentInfo, logId, logs);

                // WO Operations
                processSubAgentWoOperations(agentInfo, logId, logs);

//                if (agentInfo.getInterfaceOptions().getOracleToQAOptionsData() != null && agentInfo.getInterfaceOptions().getOracleToQAOptionsData().snAssignFrom == 1) {
//                    processSerialNumberForWorkOrderWipOperation(agentInfo, logId, logs);
//                }

                /*Work Order BOM*/
                //processAgentWorkOrderBom(agentInfo, logId, agentOptions, logs);
            }
        } catch (Exception ex) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaDAO.processAgentWorkOrder Exception: " + ex.getMessage(), logs);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order");
        }
        return response;
    }

    public Boolean processAgentWorkOrderBom(AgentInfoDTO agentInfo, long logId, DeltekToQAOptions agentOptions, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        try {
            StgBomUpper lastStgUpperProcessed = new StgBomUpper();
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order BOM", logs);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WORK_ORDER");

            Date lastRan = hostDateObj.getDateModified();

            if (agentOptions.companyID == null || agentOptions.companyID.isEmpty()) {
                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Work Order BOM filter 'Company ID' is empty", logs);
                return false;
            }

            Date currentDate = null;
            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            String mainViewName = "TIPQA_WOBOM_V";

            if (!isNull(sessionFactoryDeltek)) {
                Session session = sessionFactoryDeltek.openSession();
                try {
                    Boolean isMainViewPresent = isViewPresent(sessionFactoryDeltek, mainViewName, agentInfo);
                    Boolean isDeletionViewPresent = isViewPresent(sessionFactoryDeltek, "TIPQA_WOBOM_DV", agentInfo);

                    Boolean isRedesViewPresent = false;

                    //@TODO: ask whether explode bom is available in Deltek or not
//                    if (agentOptions.explodeBOM) {
//                        isRedesViewPresent = isViewPresent(sessionFactoryDeltek, "TIPQA_WOBOM_RDES_V");
//                    }

//                    if (!isMainViewPresent || (agentOptions.explodeBOM && !isRedesViewPresent)) {
                    if (!isMainViewPresent ||  !isRedesViewPresent) {
                        String viewName = !isMainViewPresent ? "TIPQA_WOBOM_V" : "TIPQA_WOBOM_RDES_V";
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Work Order BOM View: " + viewName + " is missing");
                        session.close();
                        return false;
                    }

//                    if (!isDeletionViewPresent || (agentOptions.explodeBOM)) {
//                        String viewName = "TIPQA_WOBOM_DV";
//                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING, "Work Order BOM Deletion View: " + viewName + " is missing");
//                    }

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

//                    if (agentOptions.explodeBOM) {
//                        sql.append(" UNION SELECT * from TIPQA_WOBOM_RDES_V ");
//                        sql.append(" WHERE ORGANIZATION_ID IN (:orgIds) ");
//                        sql = appendLastRun(sql, lastRan);
//                    }
                    sql.append(" ) ORDER BY UL_PART_NUMBER, UL_PART_REV, WORK_ORDER, BOM_CONFIG_ID, TYPE_RECORD, TRANS_TYPE ");
                    Date hostRecordDate = null;

                    agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
//                    String organizationID = agentOptions.companyID;
                    String[] orgIds = getOrganizationIDFilters(agentOptions);

                    SQLQuery query = session.createSQLQuery(sql.toString());
                    query.setParameterList("orgIds", orgIds);

                    if (!isNull(lastRan)) {
                        String lastRanString = lastRunDateFormat.format(lastRan);
                        query.setParameter("lastRan", lastRanString);
                    } else {
                        lastRan = DateUtils.getDateFromISOString(DEFAULT_LAST_RUN);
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
        } finally {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Completed Wo Bom", logs);
        }
        return response;
    }

    public Boolean processSubAgentWoSNAssign(AgentInfoDTO agentInfo, long logId, SnSetup snSetup, StgWorkOrder workOrder, String[] orgIds, List<AgentLogDTO> logs) throws Exception {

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
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order SN Assign", logs);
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
                                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                        String.format("This Part Number/Serial Number Combination has already been assigned to an existing Work Order (%s) in TIPQA.",
                                                existingSn.getWorkOrder()), logs);
                            } else if (autoAssignActivate) {
                                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
                                        "TIPQA has been activated to Auto-Assign Serial Numbers. The Serial Number from Oracle will be ignored.", logs);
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
                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order SN Assign", logs);
            } catch (Exception e) {
                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "InterfaceOracleToTipQaDAO.processSubAgentWoSNAssign Exception: " + e.getMessage(), logs);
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
//                List<String> orgFilter = getOrganizationIds(sessionFactoryORA, orgCodes);
                query.setParameter("wipOperation" + i, transType.wipOperation);
                query.setParameter("wipTransType" + i, transType.wipTransType);
//                query.setParameterList("orgFilter" + i, orgFilter);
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

        } catch (Exception e) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processSerialNumberForWorkOrderWipOperation Exception: " + e.getMessage(), logs);
        } finally {
            session.close();
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order SN Assign", logs);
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

        try {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order Picklist", logs);


            Date lastRan = null;
            Date hostRecordDate = null;
            Date currentDate = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WO_PICK_LIST");
            lastRan = hostDateObj.getDateModified();

            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;

            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);

//        String orgCode = agentOptions.organizationID;
//        String[] orgCodes = orgCode.split(";");
            String[] orgIds = getOrganizationIDFilters(agentOptions);

            String mainViewName = "TIPQA_WO_PICK_LIST_V";
            StringBuilder woPicklistSql = new StringBuilder(1024);
            woPicklistSql.append("select * from ");
            woPicklistSql.append(mainViewName);
            woPicklistSql.append(" WHERE 1=1 ");

            if (!agentOptions.companyID.isEmpty()) {
                addHostOrganizationFilter(agentOptions, woPicklistSql);
            }
            if (!isNull(lastRan)) {
                woPicklistSql.append("AND (TIME_STAMP > :lastRan) ");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }
            woPicklistSql.append(" ORDER BY WORK_ORDER ");      // picklist should be processed on WO break;

            if (!isNull(sessionFactoryDeltek)) {
                Session session = sessionFactoryDeltek.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(woPicklistSql.toString());

                    if (!agentOptions.organizationID.isEmpty()) {
                        addOrganizationQueryParamValue(agentOptions, query, orgIds);
                    }
                    if (!isNull(lastRan)) {
                        String lastRanString = lastRunDateFormat.format(lastRan);
                        query.setParameter("lastRan", lastRanString);
                    } else {
                        lastRan = DateUtils.getDateFromISOString(DEFAULT_LAST_RUN);
                    }
                    currentDate = lastRan;

                    String prevWorkOrder = null;
                    String currentWorkOrder = null;

                    List<Object[]> hostWoPickLists = query.list();
                    for (Object[] queryResult : hostWoPickLists) {
                        hostRecordDate = (Date) queryResult[15];

                        currentWorkOrder = (String) queryResult[0];

                        if (!Objects.equals(prevWorkOrder, currentWorkOrder)) {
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
                        stgWoPickList.setHostOrganization(StringHelper.getStringValueFromQueryResult(queryResult[16]));
                        stgWoPickList.setHostLastModifiedDate(hostRecordDate);
                        stgWoPickList.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgWoPickList.setHostMrpType(agentInfo.getMrpType());
                        stgWoPickList.setTransType("A");
                        stgWoPickList.setrStatus("A");

                        stgWoPickList.setWorkOrder(StringHelper.getStringValueFromQueryResult(queryResult[0]));
                        stgWoPickList.setPicklistSeqNo(((Integer) queryResult[1]).longValue());
                        stgWoPickList.setComponent(StringHelper.getStringValueFromQueryResult(queryResult[2]));
                        stgWoPickList.setComponentDesc(StringHelper.getStringValueFromQueryResult(queryResult[3]));
                        stgWoPickList.setComponentRev(StringHelper.getStringValueFromQueryResult(queryResult[4]));
                        stgWoPickList.setWarehouse(StringHelper.getStringValueFromQueryResult(queryResult[5]));
                        stgWoPickList.setOperation(StringHelper.getStringValueFromQueryResult(queryResult[6]));
                        stgWoPickList.setFloorStockCode((queryResult[7] != null) ? queryResult[7].toString() : null);
                        stgWoPickList.setStockLocation(StringHelper.getStringValueFromQueryResult(queryResult[8]));
                        stgWoPickList.setQtyRequired((queryResult[9] != null) ? ((BigDecimal) queryResult[9]).longValue() : 0L);
                        stgWoPickList.setQtyIssued((queryResult[10] != null) ? ((BigDecimal) queryResult[10]).longValue() : 0L);
                        stgWoPickList.setBatchLotCode(StringHelper.getStringValueFromQueryResult(queryResult[11]));
                        stgWoPickList.setDateCode((queryResult[12] != null) ? queryResult[12].toString() : null);
                        stgWoPickList.setReceiverNumber(StringHelper.getStringValueFromQueryResult(queryResult[13]));
                        stgWoPickList.setSerialNumber(StringHelper.getStringValueFromQueryResult(queryResult[14]));

                        response = stgWoPickListDAO.saveWoPickList(stgWoPickList, true, logId, agentInfo, logs);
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
                    "InterfaceDeltekToTipQaDAO.processSubagentWoPickList: " + e.getMessage(), logs);
        } finally {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order PickList", logs);
        }
        return response;
    }

    public Boolean processSubAgentWoAsLotCode(AgentInfoDTO agentInfo, long logId, SnSetup snSetup, StgWorkOrder workOrder, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        try {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order as LotCode", logs);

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

                response = stgWorkOrderDAO.saveIntSnTransTmp(intSnTransTmp, true, logId, agentInfo);
            }
        } catch (Exception e) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaDAO.processSubAgentWoAsLotCode Exception: " + e.getMessage(), logs);
        } finally {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order as LotCode", logs);
        }
        return response;
    }

    public Boolean processSubAgentWoOperations(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws SQLException, IOException {
        // OPERATION
        Boolean response = false;
        try {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Operation Subagent", logs);

            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;

            Date lastRan = null;
            Date hostRecordDate = null;
            Date currentDate = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "OPERATION");
            lastRan = hostDateObj.getDateModified();

            String mainViewName = "TIPQA_WO_OPERATIONS_V";
            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * from  ");
            sql.append(mainViewName);
            sql.append(" WHERE 1=1 ");
            if (!agentOptions.companyID.isEmpty()) {
                sql.append("AND HOST_ORGANIZATION IN (:orgIds) ");
            }
            if (!isNull(lastRan)) {
                sql.append("and (TIME_STAMP > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryDeltek)) {
                Session session = sessionFactoryDeltek.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    String[] orgIds = getOrganizationIDFilters(agentOptions);
                    if (!agentOptions.companyID.isEmpty()) {
                        query.setParameterList("orgIds", orgIds);
                    }
                    if (!isNull(lastRan)) {
                        String lastRanString = lastRunDateFormat.format(lastRan);
                        query.setParameter("lastRan", lastRanString);
                    } else {
                        lastRan = DateUtils.getDateFromISOString(DEFAULT_LAST_RUN);
                    }
                    currentDate = lastRan;

                    List<Object[]> hostOperations = query.list();
                    for (Object[] queryResult : hostOperations) {
                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Operation record: " + (String) queryResult[9], logs);

                        hostRecordDate = (Date) queryResult[0];

                        StgOperation stgOperation = new StgOperation();
                        stgOperation.setTransType("A");
                        stgOperation.setrStatus("A");
                        stgOperation.setBusinessUnit(agentInfo.getBusinessUnit());

                        //@TODO
                        stgOperation.setOrganizationId(0L);  // default not given
                        stgOperation.setOperationCode(StringHelper.getStringValueFromQueryResult(queryResult[9]));
                        //@TODO
                        stgOperation.setDepartmentCode(" ");
                        //@TODO
                        stgOperation.setDepartmentId(0L);  // default not given
                        //@TODO
                        stgOperation.setStandardOperationId(0L);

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
                    "InterfaceDeltekToTipQaDAO.processSubAgentOperation Exception: " + e.getMessage(), logs);
        } finally {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Operation", logs);
        }
        return response;
    }

    public boolean processSubAgentWoRouting(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        boolean response = false;
        try {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order Routing", logs);
            Date lastRan = null;
            Date hostRecordDate = null;
            Date currentDate = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WO_ROUTING");
            lastRan = hostDateObj.getDateModified();

            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;

            String[] orgIds = getOrganizationIDFilters(agentOptions);

            String mainViewName = "TIPQA_WO_ROUTINGS_V";
            StringBuilder woRoutingSql = new StringBuilder(1024);
            woRoutingSql.append("SELECT * FROM ( ");
            woRoutingSql.append("select R.*, ROP.STEP_ORDER, ROP.OPERATION_CODE from ");
            woRoutingSql.append(" TIPQA_ROUTE_OPERATIONS_V ROP, ");
            woRoutingSql.append(mainViewName);
            woRoutingSql.append(" R ");
            woRoutingSql.append(" WHERE 1=1 ");
            woRoutingSql.append(" AND ROP.ROUTE_CODE = R.ROUTE_CODE ");
            woRoutingSql.append(" AND ROP.HOST_ORGANIZATION = R.HOST_ORGANIZATION ");
            if (!agentOptions.companyID.isEmpty()) {
                woRoutingSql.append("AND R.HOST_ORGANIZATION IN (:orgIds) ");
            }
            if (!isNull(lastRan)) {
                woRoutingSql.append("AND (R.TIME_STAMP > :lastRan) ");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryDeltek)) {
                Session session = sessionFactoryDeltek.openSession();
                try {
                    boolean mainViewPresent = isViewPresent(sessionFactoryDeltek, mainViewName, agentInfo);
                    if (!mainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "WO Routing subagent Error: " + mainViewName + " not found");
                        session.close();
                        return false;
                    }
                    Boolean routingDeletionViewPresent = isViewPresent(sessionFactoryDeltek, "TIPQA_WO_ROUTING_DV", agentInfo);

                    if (routingDeletionViewPresent) {
                        woRoutingSql.append(" union select * from TIPQA_WO_ROUTING_DV ");
                    }

                    woRoutingSql.append(") T ");
                    woRoutingSql.append("ORDER BY T.HOST_ORGANIZATION, T.ROUTE_CODE, T.WORK_ORDER ");

                    SQLQuery query = session.createSQLQuery(woRoutingSql.toString());

                    if (!agentOptions.companyID.isEmpty()) {
                        query.setParameterList("orgIds", orgIds);
                    }
                    if (!isNull(lastRan)) {
                        String lastRanString = lastRunDateFormat.format(lastRan);
                        query.setParameter("lastRan", lastRanString);
                    } else {
                        lastRan = DateUtils.getDateFromISOString(DEFAULT_LAST_RUN);
                    }
                    currentDate = lastRan;

                    Object[] prevHeader = {null, null, null};
                    Object[] curHeader = new Object[3];

                    long routeHeaderId = 0;

                    List<Object[]> hostWoRouting = query.list();
                    for (Object[] queryResult : hostWoRouting) {
                        hostRecordDate = (Date) queryResult[0];

                        String organizationId = StringHelper.getStringValueFromQueryResult(queryResult[1]);
                        String routeCode = StringHelper.getStringValueFromQueryResult(queryResult[4]);
                        String workOrder = StringHelper.getStringValueFromQueryResult(queryResult[3]);
                        curHeader[0] = organizationId;
                        curHeader[1] = routeCode;
                        curHeader[2] = workOrder;

                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Work Order Routing record: " + queryResult[3].toString(), logs);

                        StgWorkOrderRouteHeader stgWoRouteHeader = new StgWorkOrderRouteHeader();

                        if (!Arrays.equals(prevHeader, curHeader)) {
                            stgWoRouteHeader.setHostLastImportDate(dateUtils.getDateTime());
                            stgWoRouteHeader.setHostOrganization(organizationId);
                            stgWoRouteHeader.setHostLastModifiedDate(hostRecordDate);
                            stgWoRouteHeader.setHostMrpType(agentInfo.getMrpType());
                            stgWoRouteHeader.setBusinessUnit(agentInfo.getBusinessUnit());
                            stgWoRouteHeader.setrStatus("A");
                            stgWoRouteHeader.setTransType("A");

                            stgWoRouteHeader.setWorkOrder(workOrder);
                            stgWoRouteHeader.setMrpRouteRev(StringHelper.getStringValueFromQueryResult(queryResult[5]));

                            stgWoRouteHeader.setTemplateRouteNumberUsed(1L);
                            stgWoRouteHeader.setWorkOrderStatus("REL");

                            response = stgWorkOrderRouteHeaderDAO.saveWorkOrderRouteHeader(stgWoRouteHeader, true, logId, agentInfo, logs);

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
                        stgWorkOrderOperationSteps.setTransType("A");

                        stgWorkOrderOperationSteps.setStepOrder(((Short) queryResult[12]).longValue());
                        //@TODO: Question what will be the value of Operation Code
                        stgWorkOrderOperationSteps.setOperationCode(StringHelper.getStringValueFromQueryResult(queryResult[13]));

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
                }
            }
        } catch (Exception e) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaDAO.processSubagentWoRouting Exception: " + e.getMessage(), logs);
        } finally {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Wo Routing", logs);
        }
        return response;
    }

    public Boolean processAgentASL(AgentInfoDTO agentInfo, long logId) throws Exception {
        boolean isSuccessful = false;

        Date lastRan;
        Date hostRecordDate;
        Date currentDate = null;

        DeltekToQAOptions agentOptions;
        GHostTableDates hostDate;

        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ASL Agent", logs);

            String viewName = "TIPQA_APPROVED_SUPPLIER_LIST_V";
            StringJoiner b = new StringJoiner(" ");
            b.add("SELECT [SUPPLIER_NUMBER], [PART_NUMBER], [SUPPLIER_STATUS], [SITE_CODE], [LAST_UPDATE_DATE], [HOST_ORGANIZATION]")
                    .add("FROM ")
                    .add(viewName)
                    .add("WHERE 1=1");

            agentOptions = getDeltekOptions(agentInfo);
            String[] organizationFilter = getOrganizationIDFilters(agentOptions);

            addHostOrganizationFilter(agentOptions, b);

            hostDate = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "ASL");
            lastRan = hostDate.getDateModified();
            setLastUpdateDateFilter(lastRan, b);

            SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryDel)) {

                Session session = sessionFactoryDel.openSession();
                try {
                    Boolean isMainViewPresent = isViewPresent(sessionFactoryDel, viewName, agentInfo);

                    if (!isMainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "ASL View: " + viewName + " is missing");
                        session.close();
                        return false;
                    }

                    SQLQuery query = session.createSQLQuery(b.toString());

                    addOrganizationQueryParamValue(agentOptions, query, organizationFilter);

                    lastRan = AgentUtil.setLastRanQueryParam(query, lastRan);
                    currentDate = lastRan;

                    List<Object[]> hostASLs = query.list();

                    if (hostASLs.size() < 1) {
                        session.close();
                        return true;
                    }

                    for (Object[] queryResult : hostASLs) {

                        hostRecordDate = DateUtils.getDateFromISOString(String.valueOf(queryResult[4]));

                        StgAsl asl = new StgAsl();
                        asl.setSupplierNumber(StringHelper.getStringValueFromQueryResult(queryResult[0]));
                        asl.setPartNumber(StringHelper.getStringValueFromQueryResult(queryResult[1]));
                        asl.setStatus((StringHelper.getStringValueFromQueryResult(queryResult[2])));
                        asl.setSiteCode(StringHelper.getStringValueFromQueryResult(queryResult[3], "N/A"));
                        asl.setHostOrganization(StringHelper.getStringValueFromQueryResult(queryResult[5]));
                        asl.generateDefaultValues(agentInfo);

                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, String.format("ASL Record: (%s, %s, %s, %s)",
                                asl.getSiteCode(),
                                asl.getCommodityCode(),
                                asl.getPartNumber(),
                                asl.getSupplierNumber()
                        ), logs);

                        isSuccessful = stgAslDAO.saveASL(asl, true, logId, agentInfo, logs);

                        if (isSuccessful && hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } catch (Exception e) {
                    agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "Error in ASL Agent: " + e.getMessage(), logs);
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDate, currentDate, lastRan);
                    session.close();
                }
            }
        } catch (Exception ex) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Error in ASL Agent: " + ex.getMessage(), logs);
        } finally {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed ASL Agent", logs);
            agentLog.pushAgentLog(logs, true);
        }
        return isSuccessful;
    }

    private StringBuilder getVendorViewSql(String viewName, Date lastRan) {
        StringBuilder sql = new StringBuilder(1024);

        sql.append("select * from " );
        sql.append(viewName);
        sql.append(" where ( upper(HOST_ORGANIZATION) in :hostOrganizations or  upper(HOST_ORGANIZATION) is NULL ) ");
        if(!isNull(lastRan)) {
            sql.append("and (LAST_UPDATE_DATE > :lastRan ) ");
        }
        return sql;
    }

    public Boolean processAgentVendor(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;
        try {
            response = processVendor(agentInfo, logId);
            response = processSubAgentVendorSites(agentInfo, logId) && response;
        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaDAO.processAgentVendor Exception: " + e.getMessage());
        }
        return response;
    }

    private Boolean processVendor(AgentInfoDTO agentInfo, long logId) throws Exception {
        List<AgentLogDTO> logs = new ArrayList<>();
        Boolean response = false;
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Vendor");
        Date lastRan = null;
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "VENDOR");
        lastRan = hostDateObj.getDateModified();
        Date hostRecordDate = null;
        Date currentDate = null;
        DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
        SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);
        final String viewName = "TIPQA_VENDOR_V";
        if(!isNull(sessionFactoryDel)) {
            Session session = sessionFactoryDel.openSession();
            try {
                StringBuilder sql = getVendorViewSql(viewName, lastRan);
                Boolean isMainViewPresent = isViewPresent(sessionFactoryDel, viewName, agentInfo);
                if(!isMainViewPresent) {
                    agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Vendor View: " + viewName + " is missing", logs);
                    return false;
                }

                SQLQuery query = session.createSQLQuery(sql.toString());
                String[] hostOrganizations = agentOptions.organizationID.split(";");
                query.setParameterList("hostOrganizations" ,hostOrganizations);
                if (!isNull(lastRan)) {
                    String lastRanString = lastRunDateFormat.format(lastRan);
                    query.setParameter("lastRan", lastRanString);
                } else {
                    lastRan = DateUtils.getDateFromISOString(DEFAULT_LAST_RUN);
                }
                currentDate = lastRan;
                List<Object[]> hostVendor = query.list();
                for (Object[] queryResult : hostVendor) {
                    hostRecordDate = (Date) queryResult[0];
                    String vNumber = (String) queryResult[1];
                    String vType = (String) queryResult[3];
                    String vName = (String) queryResult[2];
                    agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Vendor record: vNumber " + vNumber,logs);
                    StgVendor stgVendor = new StgVendor();
                    stgVendor.setTransType("A");
                    stgVendor.setvNumber(vNumber);
                    stgVendor.setBusinessUnit(agentInfo.getBusinessUnit());
                    stgVendor.setvName(vName);
                    stgVendor.setvType(vType);
                    stgVendor.setSubtierType("P");
                    stgVendor.setrStatus("A");
                    stgVendor.setHostLastModifiedDate(hostRecordDate);
                    stgVendor.setHostLastImportDate(dateUtils.getDateTime());
                    stgVendor.setHostMrpType(agentInfo.getMrpType());
                    stgVendor.setHostOrganization(queryResult[7].toString());
                    response = stgVendorDAO.saveVendor(stgVendor, true, logId, agentInfo, logs);
                    if (hostRecordDate.after(currentDate)) {
                        currentDate = hostRecordDate;
                    }
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                session.close();
                agentLog.pushAgentLog(logs, true);
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Vendor");

            }
        }
        return response;
    }

    private Boolean processSubAgentVendorSites(AgentInfoDTO agentInfo, long logId) throws Exception {
        List<AgentLogDTO> logs = new ArrayList<>();
        Boolean response = false;
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Vendor Sites");
        Date lastRan = null;
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "VENDOR_SITE");
        lastRan = hostDateObj.getDateModified();
        Date hostRecordDate = null;
        Date currentDate = null;
        DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
        SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);
        final String viewName = "TIPQA_VENDOR_SITES_V";
        if (!isNull(sessionFactoryDel)) {
            Session session = sessionFactoryDel.openSession();
            try {
                StringBuilder sql = getVendorViewSql(viewName, lastRan);
                Boolean viewPresent = isViewPresent(sessionFactoryDel, viewName, agentInfo);
                if (!viewPresent) {
                    agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Vendor Sites View: " + viewName + " is missing", logs);
                    return false;
                }
                SQLQuery query = session.createSQLQuery(sql.toString());
                String[] hostOrganizations = agentOptions.organizationID.split(";");
                query.setParameterList("hostOrganizations", hostOrganizations);
                if (!isNull(lastRan)) {
                    String lastRanString = lastRunDateFormat.format(lastRan);
                    query.setParameter("lastRan", lastRanString);
                } else {
                    lastRan = DateUtils.getDateFromISOString(DEFAULT_LAST_RUN);
                }
                currentDate = lastRan;
                List<Object[]> hostVendorSites = query.list();
                for (Object[] queryResult : hostVendorSites) {
                    hostRecordDate = (Date) queryResult[22];
                    StgVendorSites vendorSites = new StgVendorSites();
                    vendorSites.setTransType("A");
                    int index = 0;
                    String vNumber = (String) queryResult[index++];
                    String siteCode = (String) queryResult[index++];
                    vendorSites.setvNumber(vNumber);
                    vendorSites.setSiteCode(siteCode);
                    vendorSites.setAdd1((String) queryResult[index++]);
                    vendorSites.setAdd2((String) queryResult[index++]);
                    vendorSites.setAdd3((String) queryResult[index++]);
                    vendorSites.setCity((String) queryResult[index++]);
                    vendorSites.setState((String) queryResult[index++]);
                    vendorSites.setZip((String) queryResult[index++]);
                    vendorSites.setProvince((String) queryResult[index++]);
                    vendorSites.setCounty((String) queryResult[index++]);
                    vendorSites.setCountry((String) queryResult[index++]);
                    vendorSites.setPhone((String) queryResult[index++]);
                    vendorSites.setFax((String) queryResult[index++]);
                    vendorSites.setWww((String) queryResult[index++]);
                    vendorSites.setContact1((String) queryResult[index++]);
                    vendorSites.setContact1Phone((String) queryResult[index++]);
                    vendorSites.setContact1Email((String) queryResult[index++]);
                    vendorSites.setContact2((String) queryResult[index++]);
                    vendorSites.setContact2Phone((String) queryResult[index++]);
                    vendorSites.setContact2Email((String) queryResult[index++]);
                    String usageForReport = (String) queryResult[index++];
                    vendorSites.setUseForReports(isNull(usageForReport) ? "F" : usageForReport);
                    vendorSites.setBusinessUnit(agentInfo.getBusinessUnit());
                    vendorSites.setTransType("A");
                    agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Vendor Site Record: vNumber :" + vNumber + " Site Code : " + siteCode, logs);

                    vendorSites.setrStatus("A");
                    response = stgVendorDAO.saveVendorSites(vendorSites, true, logId, agentInfo, logs);
                    if (hostRecordDate.after(currentDate)) {
                        currentDate = hostRecordDate;
                    }
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                session.close();
                agentLog.pushAgentLog(logs, true);
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Vendor Sites");
            }
        }
        return  response;
    }

    public Boolean processAgentProject(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Project");

            Date lastRan = null;
            Date hostRecordDate = null;
            Date currentDate = null;

            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "PROJECT");
            lastRan = hostDateObj.getDateModified();

            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            String mainViewName = "TIPQA_PROJECT_V";
            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * from ");
            sql.append(mainViewName);
            if (!isNull(lastRan)) {
                sql.append(" where (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            if (!isNull(sessionFactoryDeltek)) {
                Session session = sessionFactoryDeltek.openSession();
                try {
                    boolean mainViewExists = isViewPresent(sessionFactoryDeltek, mainViewName, agentInfo);
                    if (!mainViewExists) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Project View:" + mainViewName + " is missing");
                        session.close();
                        return false;
                    }
                    String lastRanString =  lastRunDateFormat.format(lastRan);
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRanString);
                    } else {
                        lastRan = DateUtils.getDateFromISOString(DEFAULT_LAST_RUN);
                    }

                    currentDate = lastRan;

                    List<Object[]> hostProjects = query.list();
                    for (Object[] queryResult : hostProjects) {
                        hostRecordDate = (Date) queryResult[0];
                        String project = (String) queryResult[3];
                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Project record: " + project, logs);
                        StgProject stgProject = new StgProject();
                        stgProject.setTransType("A");
                        stgProject.setrStatus("A");
                        stgProject.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgProject.setHostOrganization(queryResult[7].toString());
                        stgProject.setHostLastImportDate(dateUtils.getDateTime());
                        stgProject.setHostMrpType(agentInfo.getMrpType());
                        stgProject.setHostLastModifiedDate(hostRecordDate);

                        stgProject.setProject(project);
                        stgProject.setContract((String) queryResult[4]);
                        stgProject.setPriorityRating((String) queryResult[5]);
                        stgProject.setProjectDesc((String) queryResult[8]);

                        stgProject.setUseProjMrbAppr("F");

                        response = stgProjectDAO.saveProject(stgProject, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }

                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }
        }
        catch (Exception e) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaDAO.processAgentProject Exception: " + e.getMessage(), logs);
        }
        finally{
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Project");
        }
        return response;
    }


    public Boolean processAgentCustomer(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;

        Date lastRan;
        Date hostRecordDate;
        Date currentDate = null;

        DeltekToQAOptions agentOptions;
        GHostTableDates hostDate;

        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Customer");
            String customerViewName = "TIPQA_CUSTOMER_V";
            String customerSiteViewName = "TIPQA_CUSTOMER_SITES_V";

            StringJoiner customerSql = new StringJoiner(" ");
            customerSql.add("SELECT [CUSTOMER_NUMBER], [HOST_CUSTOMER_ID], [CUSTOMER_NAME], [HOST_ORGANIZATION], [LAST_UPDATE_DATE]")
                    .add("FROM")
                    .add(customerViewName)
                    .add("WHERE 1=1");


            agentOptions = getDeltekOptions(agentInfo);
            String[] organizationFilter = getOrganizationIDFilters(agentOptions);
            addHostOrganizationFilter(agentOptions, customerSql);


            hostDate = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "CUSTOMER");
            lastRan = hostDate.getDateModified();
            setLastUpdateDateFilter(lastRan, customerSql);

            SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryDel)) {
                Session session = sessionFactoryDel.openSession();
                try {
                    Boolean isCustomerViewPresent = isViewPresent(sessionFactoryDel, customerViewName, agentInfo);
                    Boolean isCustomerSiteViewPresent = isViewPresent(sessionFactoryDel, customerSiteViewName, agentInfo);

                    if (!isCustomerViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Customer View: " + customerViewName + " is missing");
                        session.close();
                        return false;
                    }

                    if (!isCustomerSiteViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Customer Site View: " + customerSiteViewName + " is missing");
                        session.close();
                        return false;
                    }

                    SQLQuery query = session.createSQLQuery(customerSql.toString());

                    addOrganizationQueryParamValue(agentOptions, query, organizationFilter);

                    lastRan = AgentUtil.setLastRanQueryParam(query, lastRan);
                    currentDate = lastRan;

                    List<Object[]> hostCustomers = query.list();

                    if (hostCustomers.size() < 1) {
                        session.close();
                        return true;
                    }

                    for (Object[] queryResult : hostCustomers) {
                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Customer record: " + queryResult[0], logs);

                        hostRecordDate = DateUtils.getDateFromISOString(String.valueOf(queryResult[4]));

                        StgCustomer stgCustomer = new StgCustomer();
                        stgCustomer.generateDefaultValues(agentInfo);
                        stgCustomer.setHostLastModifiedDate(hostRecordDate);
                        stgCustomer.setHostOrganization(StringHelper.getStringValueFromQueryResult(queryResult[3], ""));
                        stgCustomer.setCustomerNumber(StringHelper.getStringValueFromQueryResult(queryResult[0], ""));
                        stgCustomer.setHostCustomerId(StringHelper.getStringValueFromQueryResult(queryResult[1], ""));
                        stgCustomer.setCustomerName(StringHelper.getStringValueFromQueryResult(queryResult[2], ""));

                        response = stgCustomerDAO.saveCustomer(stgCustomer, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } catch (Exception e) {
                    agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "InterfaceOracleToTipQaDAO.processAgentCustomer Exception: " + e.getMessage(), logs);
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDate, currentDate, lastRan);
                    session.close();
                }
            }

            // CUSTOMER SITES
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Customer Sites", logs);

            lastRan = null;
            hostRecordDate = null;
            currentDate = null;

            StringJoiner customerSiteSql = new StringJoiner(" ");
            customerSiteSql.add("SELECT [CUSTOMER_NUMBER], [HOST_ADDRESS_ID], [ADDRESS1], [ADDRESS2], [ADDRESS3], [ADDRESS4], [CITY], [STATE]")
                    .add(", [COUNTY], [PROVINCE], [COUNTRY], [POSTAL_CODE], [LOCATION], [PHONE_NUMBER], [FAX_NUMBER], [EMAIL_ADDRESS], [INSTITUTION]")
                    .add(", [USE_FOR_COMPLAINT_REPORT], [HOST_ORGANIZATION], [LAST_UPDATE_DATE]")
                    .add("FROM")
                    .add(customerSiteViewName)
                    .add("WHERE 1=1");

            hostDate = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "CUSTOMER_SITE");
            lastRan = hostDate.getDateModified();
            addHostOrganizationFilter(agentOptions, customerSiteSql);
            setLastUpdateDateFilter(lastRan, customerSiteSql);

            if (!isNull(sessionFactoryDel)) {
                Session session = sessionFactoryDel.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(customerSiteSql.toString());

                    addOrganizationQueryParamValue(agentOptions, query, organizationFilter);

                    lastRan = AgentUtil.setLastRanQueryParam(query, lastRan);
                    currentDate = lastRan;

                    List<Object[]> hostCustomerSites = query.list();

                    if (hostCustomerSites.size() < 1) {
                        session.close();
                        return true;
                    }

                    for (Object[] queryResult : hostCustomerSites) {
                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Customer Sites record: " + queryResult[0], logs);

                        hostRecordDate = DateUtils.getDateFromISOString(String.valueOf(queryResult[19]));

                        StgCustomerSites stgCustomerSites = new StgCustomerSites();
                        stgCustomerSites.generateDefaultValues(agentInfo);
                        stgCustomerSites.setUseForComplaintReport("F");

                        stgCustomerSites.setCustomerNumber(StringHelper.getStringValueFromQueryResult(queryResult[0], ""));
                        stgCustomerSites.setHostAddressId(StringHelper.getStringValueFromQueryResult(queryResult[1], ""));
                        stgCustomerSites.setAddress1(StringHelper.getStringValueFromQueryResult(queryResult[2]));
                        stgCustomerSites.setAddress2(StringHelper.getStringValueFromQueryResult(queryResult[3]));
                        stgCustomerSites.setAddress3(StringHelper.getStringValueFromQueryResult(queryResult[4]));
                        stgCustomerSites.setAddress4(StringHelper.getStringValueFromQueryResult(queryResult[5]));
                        stgCustomerSites.setCity(StringHelper.getStringValueFromQueryResult(queryResult[6]));
                        stgCustomerSites.setState(StringHelper.getStringValueFromQueryResult(queryResult[7]));
                        stgCustomerSites.setCounty(StringHelper.getStringValueFromQueryResult(queryResult[8]));
                        stgCustomerSites.setProvince(StringHelper.getStringValueFromQueryResult(queryResult[9]));
                        stgCustomerSites.setCountry(StringHelper.getStringValueFromQueryResult(queryResult[10]));
                        stgCustomerSites.setPostalCode(StringHelper.getStringValueFromQueryResult(queryResult[11]));
                        stgCustomerSites.setLocation(StringHelper.getStringValueFromQueryResult(queryResult[12]));
                        stgCustomerSites.setPhoneNumber(StringHelper.getStringValueFromQueryResult(queryResult[13]));
                        stgCustomerSites.setFaxNumber(StringHelper.getStringValueFromQueryResult(queryResult[14]));
                        stgCustomerSites.setEmailAddress(StringHelper.getStringValueFromQueryResult(queryResult[15]));
                        stgCustomerSites.setInstitution(StringHelper.getStringValueFromQueryResult(queryResult[16]));

                        response = stgCustomerDAO.saveCustomerSites(stgCustomerSites, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } catch (Exception e) {
                    agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "InterfaceOracleToTipQaDAO.processAgentCustomer Exception: " + e.getMessage(), logs);
                } finally {
                    agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Customer Sites", logs);

                    interfaceDAO.setAgentHostTableDate(hostDate, currentDate, lastRan);
                    session.close();
                }
            }

        } catch (Exception e) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processAgentCustomer Exception: " + e.getMessage(), logs);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Completed Customer");
        }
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
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Routing");

            SessionFactory sessionFactoryDEL = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            DeltekToQAOptions agentOptions = getDeltekOptions(agentInfo);

            if (agentOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Routing filter 'Company ID' is empty");
                return false;
            }

            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "ROUTING");
            lastRan = hostDateObj.getDateModified();

            StringBuilder sql = new StringBuilder(1024);

            sql.append("SELECT R.*, ROP.STEP_ORDER, ROP.OPERATION_CODE ");
            sql.append(" FROM TIPQA_ROUTINGS_V R ");
            sql.append(" JOIN TIPQA_ROUTE_OPERATIONS_V ROP ");
            sql.append(" ON (ROP.ROUTE_CODE = R.ROUTE_CODE ");
            sql.append(" AND ROP.HOST_ORGANIZATION = R.HOST_ORGANIZATION) ");
            sql.append(" WHERE (R.HOST_ORGANIZATION in (:orgIds)) ");

            if (!isNull(lastRan)) {
                sql.append("AND (R.LAST_UPDATE_DATE > :lastRan) ");
            }

            Date hostRecordDate = null;
            Date currentDate = null;

            if (!isNull(sessionFactoryDEL)) {
                Session session = sessionFactoryDEL.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());

                    String[] organizationIds = getOrganizationIDFilters(agentOptions);
                    query.setParameterList("orgIds", organizationIds);

                    lastRan = AgentUtil.setLastRanQueryParam(query, lastRan);
                    currentDate = lastRan;

                    List<Object[]> hostRouting = query.list();

                    for (Object[] queryResult : hostRouting) {
                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Routing record: " + (String) queryResult[4], logs);

                        hostRecordDate = (Date) queryResult[0];

                        StgRouting stgRouting = new StgRouting();
                        stgRouting.generateDefaultValues(agentInfo);
                        stgRouting.setHostLastModifiedDate(hostRecordDate);
                        stgRouting.setHostOrganization((queryResult[1] != null)? queryResult[1].toString() : "");

                        stgRouting.setRouteCode((String) queryResult[3]);
                        stgRouting.setRouteDesc((String) queryResult[4]);
                        stgRouting.setMrpRouteRev((String) queryResult[5]);
                        stgRouting.setRouteType((String) queryResult[6]);
                        stgRouting.setRouteReleased((String) queryResult[7]);

                        stgRouting.setStepOrder((queryResult[11] != null)? ((Number)queryResult[11]).longValue() : 0L); // default not given

                        stgRouting.setOperationCode((queryResult[12] != null)? (String) queryResult[12] : "  ");

                        /*TODO set sequenceId accroding to jira answer*/
                        stgRouting.setRoutingSequenceId(stgRouting.getRouteCodeId());

                        stgRouting.setSupersedePrev("F");
                        stgRouting.setLaunchExternalType("N");
                        stgRouting.setAltOperation("F");

                        response = stgRoutingDAO.saveRouting(stgRouting, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }

            // process Operations SubAgent
            processSubAgentOperations(agentInfo, logId, logs);

        } catch (Exception e) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processAgentRouting Exception: " + e.getMessage(), logs);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Routing");
        }
        return response;
    }


    public Boolean processSubAgentOperations(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws SQLException, IOException {
        // OPERATION
        Boolean response = false;
        try {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Operation Subagent", logs);

            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;

            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "OPERATION");
            lastRan = hostDateObj.getDateModified();

            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_OPERATION_V ");
            sql.append("WHERE 1=1 ");
            if (!agentOptions.companyID.isEmpty()) {
                sql.append("AND HOST_ORGANIZATION IN (:orgIds) ");
            }
            if (!isNull(lastRan)) {
                sql.append("and (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            Date hostRecordDate = null;
            Date currentDate = null;

            String[] orgIds;

            SessionFactory sessionFactoryDEL = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryDEL)) {
                Session session = sessionFactoryDEL.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    orgIds = getOrganizationIDFilters(agentOptions);
                    query.setParameterList("orgIds", orgIds);

                    lastRan = AgentUtil.setLastRanQueryParam(query, lastRan);

                    currentDate = lastRan;
                    List<Object[]> hostOperations = query.list();
                    for (Object[] queryResult : hostOperations) {
                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Operation record: " + (String) queryResult[2], logs);

                        hostRecordDate = (Date) queryResult[0];

                        StgOperation stgOperation = new StgOperation();
                        stgOperation.setrStatus("A");
                        stgOperation.setTransType("A");
                        stgOperation.setBusinessUnit(agentInfo.getBusinessUnit());

                        stgOperation.setOrganizationId((queryResult[1] != null) ? Long.parseLong((String) queryResult[1]) : 0L);  // default not given
                        stgOperation.setOperationCode((String) queryResult[2]);
                        stgOperation.setOperationDesc((queryResult[3] != null) ? queryResult[3].toString() : "");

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


    public Boolean processAgentRepairOrder(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;

        return response;
    }


    public Boolean processAgentReceiver(AgentInfoDTO agentInfo, long logId)
            throws Exception{
        Boolean response = false;
        final String viewName = "TIPQA_RECEIVER_V";
        final String tableName = "RECEIVER";
        List<AgentLogDTO> logs = new ArrayList<>();
        DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
        if(agentOptions.companyID.isEmpty()) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Receiver filter 'companyID' is empty");
            return false;
        }
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Sub Agent Receiver");
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), tableName);
        Date lastRan = null;
        lastRan = hostDateObj.getDateModified();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select * from ");
        sql.append(viewName);
        sql.append(" where HOST_ORGANIZATION = :companyIdFilter ");
        if(!isNull(lastRan)) {
            sql.append(" and (LAST_UPDATE_DATE > :lastRan)  ");
        }
        Date hostRecordDate = null;
        Date currentDate = null;
        SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);


        if(!isNull(sessionFactoryDel)) {
            Session session = sessionFactoryDel.openSession();
            try {
                SQLQuery query = session.createSQLQuery(sql.toString());

                Boolean isMainViewPresent = isViewPresent(sessionFactoryDel, viewName,agentInfo);

                if (!isMainViewPresent) {
                    agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Receiver View: " + viewName + " is missing", logs);
                    return false;
                }

                query.setParameter("companyIdFilter", agentOptions.companyID);
                if (!isNull(lastRan)) {
                    String lastRanString = lastRunDateFormat.format(lastRan);
                    query.setParameter("lastRan", lastRanString);
                } else {
                    lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                }
                currentDate = lastRan;
                List<Object[]> hostReceivers = query.list();
                for(Object[] queryResult : hostReceivers) {
                    StgReceiver stgReceiver = new StgReceiver();
                    InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(agentInfo);
                    stgReceiver.setrStatus("A");
                    hostRecordDate = (Date) queryResult[0];
                    if (interfaceProfile.getInterfaceDbType().equals(EnumTypes.INTERFACE_DB_TYPE.ORACLE.getValue())){
                        BigDecimal releaseNum = (BigDecimal) queryResult[17];
                        BigDecimal lineNumber = (BigDecimal) queryResult[16];
                        stgReceiver.setReleaseNum(releaseNum.longValue());
                        stgReceiver.setLineNumber( isNull(lineNumber) ? null : lineNumber.longValue());
                        BigDecimal shipmentNum = (BigDecimal) queryResult[18];
                        stgReceiver.setShipmentNum(isNull(shipmentNum)? null : shipmentNum.longValue());
                        BigDecimal receiptLine = (BigDecimal) queryResult[6];
                        stgReceiver.setReceiptLine( isNull(receiptLine) ? null : receiptLine.longValue());
                    } else if(interfaceProfile.getInterfaceDbType().equals(EnumTypes.INTERFACE_DB_TYPE.MSSQL.getValue())){
                        Short releaseNum = (Short) queryResult[17];
                        Integer lineNumber = (Integer) queryResult[16];
                        stgReceiver.setReleaseNum(releaseNum.longValue());
                        stgReceiver.setLineNumber( isNull(lineNumber) ? null : lineNumber.longValue());
                        Integer shipmentNum = (Integer) queryResult[18];
                        stgReceiver.setShipmentNum(isNull(shipmentNum)? null : shipmentNum.longValue());
                        Integer receiptLine = (Integer) queryResult[6];
                        stgReceiver.setReceiptLine( isNull(receiptLine) ? null : receiptLine.longValue());
                    }
                    stgReceiver.setWarehouse((String) queryResult[35]);
                    stgReceiver.setPoNumber((String) queryResult[15]);
                    stgReceiver.setReceiverNum((String) queryResult[7]);
                    stgReceiver.setHostOrderNumber(queryResult[23].toString());

                    agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Receiver Record: Receiver Number: " + stgReceiver.getReceiverNum(),logs);

                    stgReceiver.setLocation((String) queryResult[33]);
                    String partNumber = (String) queryResult[9];
                    BigDecimal lotQty = (BigDecimal) queryResult[25];
                    stgReceiver.setLotQty(lotQty);
                    if(isNull(partNumber) && BigDecimal.ZERO.compareTo(lotQty) < 0) {
                        partNumber = agentOptions.substitutePartNumber;
                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
                                "Receiver came with NULL Part Number, replaced with "+partNumber,logs);
                    }
                    stgReceiver.setPartNumber(partNumber);
                    stgReceiver.setCommRefNum((String) queryResult[22]);
                    stgReceiver.setPartBuyer((String) queryResult[37]);
                    stgReceiver.setPartRevision((String) queryResult[10]);
                    stgReceiver.setProject((String) queryResult[14]);
                    stgReceiver.setDateRec((Date) queryResult[28]);
                    stgReceiver.setSupplier((String) queryResult[11]);
                    stgReceiver.setSiteCode((String) queryResult[12]);
                    stgReceiver.setStepOrder(BigDecimal.ONE.longValue());
                    stgReceiver.setDueDate((Date) queryResult[29]);
                    stgReceiver.setManufacturer((String) queryResult[13]);
                    stgReceiver.setFactoryCode((String) queryResult[32]);
                    stgReceiver.setDateCompleted((Date)queryResult[36]);
                    stgReceiver.setUnitOfMeasure((String) queryResult[41]);
                    if(BigDecimal.ZERO.compareTo(lotQty)==0) {
                        stgReceiver.setrStatus("I");
                    }
                    stgReceiver.setInspOrigin("R");
                    stgReceiver.setTransactionType("RECEIVE");
                    stgReceiver.setBusinessUnit(agentInfo.getBusinessUnit());
                    stgReceiver.setHostLastImportDate(dateUtils.getDateTime());
                    stgReceiver.setHostLastModifiedDate(hostRecordDate);
                    stgReceiver.setHostOrganization(queryResult[40].toString());
                    stgReceiver.setHostMrpType(agentInfo.getMrpType());
                    stgReceiver.setAttachmentGrp(0);
                    stgReceiver.setAttachmentOnlyUpdate("F");
                    stgReceiver.setTransType("A");
                    stgReceiver.setInspRequired((String) queryResult[24]);
                    response = stgReceiverDAO.saveReceiver(stgReceiver,true,logId, agentInfo, logs);
                    if(hostRecordDate.after(currentDate)) {
                        currentDate = hostRecordDate;
                    }
                    processSubAgentSerialNum(stgReceiver, agentInfo, sessionFactoryDel, logId, logs);
                }
            } catch (Exception e) {
                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "InterfaceDeltekToTipQaDAO.processAgentReceiver Exception: " + e.getMessage(),logs);
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                agentLog.pushAgentLog(logs, true);
                session.close();
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Receiver");
            }
        }
        return  response;
    }

    private void processSubAgentSerialNum(StgReceiver stgReceiver, AgentInfoDTO agentInfo, SessionFactory sessionFactoryDel,
                                           long logId, List<AgentLogDTO> logs) throws Exception {
        final  String viewName = "TIPQA_RECEIVER_TRANSACT_V";
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select * from ");
        sql.append(viewName);
        sql.append(" where RECEIVER_NUM = :receiverNum ");
        sql.append(" and HOST_ORGANIZATION = :hostOrganization ");
        sql.append(" and R_STATUS = 'A' ");
        Session session = sessionFactoryDel.openSession();
        try {
            SQLQuery query = session.createSQLQuery(sql.toString());
            Boolean isMainViewPresent = isViewPresent(sessionFactoryDel, viewName, agentInfo);
            if (!isMainViewPresent) {
                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Receiver Sub Agent  View: " + viewName + " is missing", logs);
                return;
            }
            query.setParameter("receiverNum", stgReceiver.getReceiverNum());
            query.setParameter("hostOrganization", stgReceiver.getHostOrganization());
            List<Object[]> hostSerialNumbers = query.list();
            for(Object[] queryResult : hostSerialNumbers) {
                StgSerialNum serialNum = new StgSerialNum();
                serialNum.setReceiverNum(stgReceiver.getReceiverNum());
                serialNum.setDateCode((String) queryResult[1]);
                BigDecimal quantity = (BigDecimal) queryResult[2];
                serialNum.setQuantity(quantity);
                serialNum.setLotCode( (String) queryResult[6]);
                serialNum.setAction((String) queryResult[7]);
                serialNum.setSerialNumber((String) queryResult[5]);
                serialNum.setHostOrganization(stgReceiver.getHostOrganization());
                serialNum.setHostOrderNumber(stgReceiver.getHostOrderNumber());
                serialNum.setrStatus("A");
                serialNum.setBusinessUnit(stgReceiver.getBusinessUnit());
                serialNum.setHostMrpType(stgReceiver.getHostMrpType());
                serialNum.setHostLastImportDate(stgReceiver.getHostLastImportDate());
                serialNum.setTransType("A");
                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Serial Number Record: Receiver Number: " + serialNum.getReceiverNum(),logs);
                stgSerialNumDAO.saveSerialNum(serialNum, true, logId, agentInfo, logs);

            }
        } finally {
            session.close();
        }
    }

    private String[] getOrganizationIDFilters(DeltekToQAOptions agentOptions) {
        String organizationID = agentOptions.companyID;
        return organizationID.split(";");
    }

    private DeltekToQAOptions getDeltekOptions(AgentInfoDTO agentInfo) {
        return agentInfo.getInterfaceOptions().deltekToQAOptions;
    }

    private void setLastUpdateDateFilter(Date lastRan, StringJoiner str) {
        if (!isNull(lastRan)) {
            str.add("AND (LAST_UPDATE_DATE > :lastRan)");
        }
    }

    private void addHostOrganizationFilter(DeltekToQAOptions agentOptions, StringJoiner str) {
        if (!StringHelper.isNullorEmpty(agentOptions.companyID)) {
            str.add("AND HOST_ORGANIZATION IN :hostOrganizationFilter");
        }
    }

    private void addHostOrganizationFilter(DeltekToQAOptions agentOptions, StringBuilder str) {
        if (!StringHelper.isNullorEmpty(agentOptions.companyID)) {
            str.append(" AND HOST_ORGANIZATION IN (:hostOrganizationFilter) ");
        }
    }

    private void addOrganizationQueryParamValue(DeltekToQAOptions agentOptions, SQLQuery query, String[] organizationFilter) {
        if (!StringHelper.isNullorEmpty(agentOptions.companyID)) {
            query.setParameterList("hostOrganizationFilter", organizationFilter);
        }
    }

}
