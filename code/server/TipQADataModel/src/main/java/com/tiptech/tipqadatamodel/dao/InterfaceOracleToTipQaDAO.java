// LINT_TAG 1E0711B33504BC3635286CC974423D06E506535D5D58EDEAFC2BA10ABD07BA9F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.IntSnTransTmp;
import com.tiptech.tipqadatamodel.domain.OracleToQAOptions;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.StgAsl;
import com.tiptech.tipqadatamodel.domain.StgClauseCode;
import com.tiptech.tipqadatamodel.domain.StgCommCode;
import com.tiptech.tipqadatamodel.domain.StgCustomer;
import com.tiptech.tipqadatamodel.domain.StgCustomerSiteContacts;
import com.tiptech.tipqadatamodel.domain.StgCustomerSites;
import com.tiptech.tipqadatamodel.domain.StgItemMaster;
import com.tiptech.tipqadatamodel.domain.StgOperation;
import com.tiptech.tipqadatamodel.domain.StgPoLineItem;
import com.tiptech.tipqadatamodel.domain.StgPoLineItemClause;
import com.tiptech.tipqadatamodel.domain.StgProject;
import com.tiptech.tipqadatamodel.domain.StgRouting;
import com.tiptech.tipqadatamodel.domain.StgVendor;
import com.tiptech.tipqadatamodel.domain.StgVendorSites;
import com.tiptech.tipqadatamodel.domain.StgWoPickList;
import com.tiptech.tipqadatamodel.domain.StgWorkOrder;
import com.tiptech.tipqadatamodel.domain.StgWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.StgWorkOrderRouteHeader;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.MRP_TYPE;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import java.io.IOException;
import java.math.BigDecimal;
import java.sql.Blob;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.Date;
import java.util.List;
import java.util.StringJoiner;
import static java.util.Objects.isNull;
import java.util.Arrays;


/**
 * @author mob
 */
@Repository(value = "InterfaceOracleToTipQaDAO")
@Transactional
public class InterfaceOracleToTipQaDAO {

    final static Logger logger = LogManager.getLogger(InterfaceOracleToTipQaDAO.class);

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private InterfaceDAO interfaceDAO;

    @Autowired
    private StgCommCodeDAO stgCommCodeDAO;

    @Autowired
    private StgItemMasterDAO stgItemMasterDAO;

    @Autowired
    private StgProjectDAO stgProjectDAO;

//    @Autowired
//    private GProjectTaskDAO gProjectTaskDAO;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private StgWorkOrderDAO stgWorkOrderDAO;

    @Autowired
    private StgAslDAO stgAslDAO;

    @Autowired
    private StgVendorDAO stgVendorDAO;

    @Autowired
    private StgCustomerDAO stgCustomerDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    private List<String> organizationIds;
    private List<String> operatingUnits;

    @Autowired
    private StgPoLineDAO stgPoLineDAO;
    
    @Autowired
    private StgRoutingDAO stgRoutingDAO;
    
    @Autowired
    private StgOperationDAO stgOperationDAO;
    
    @Autowired
    private StgWoPickListDAO stgWoPickListDAO;
    
    @Autowired
    private StgWorkOrderRouteHeaderDAO stgWorkOrderRouteHeaderDAO;
    
    @Autowired
    private StgWorkOrderOperationStepsDAO stgWorkOrderOperationStepsDAO;
    
    @PostConstruct
    public void getOracleEBSConnection() throws SQLException {

        List<InterfaceProfileToBuDTO> interfaceProfiles = interfaceDAO.getInterfaceProfilesByMrp(MRP_TYPE.ORACLE);

        for (InterfaceProfileToBuDTO interfaceProfile : interfaceProfiles) {
            if (!HostConnectionUtils.generateConnectionFactories(interfaceProfile)) {
                logger.error("Error generating connection factory for " + interfaceProfile.getSchemaName());
            }
        }
    }

    public List<String> getOrganizationIds(SessionFactory sessionFactoryORA, String[] orgCodes) {
        if (!isNull(organizationIds)) {
            return organizationIds;
        }

        Session s;
        SQLQuery q;

        try {
            getOracleEBSConnection();
        } catch (SQLException e) {
        }
//        if (isNull(sessionFactoryORA)) {
//            s = sessionFactoryORA.getCurrentSession();
//        } else {
        s = sessionFactoryORA.openSession();
//        }

        StringJoiner b = new StringJoiner(" ");

        b.add("SELECT ORGANIZATION_ID FROM INV.MTL_PARAMETERS WHERE ORGANIZATION_CODE IN :orgCodes");
        q = s.createSQLQuery(b.toString());
        q.setParameterList("orgCodes", orgCodes);

        organizationIds = (List<String>) q.list();
        return organizationIds;
    }

    public List<String> getOperatingUnits(SessionFactory sessionFactoryORA, String[] orgCodes) {
        if (!isNull(operatingUnits)) {
            return operatingUnits;
        }

        Session s;
        SQLQuery q;
//        if (isNull(sessionFactoryORA)) {
//            s = sessionFactoryORA.getCurrentSession();
//        } else {
            s = sessionFactoryORA.openSession();
//        }

        StringJoiner b = new StringJoiner(" ");

        b.add("select OPERATING_UNIT from APPS.ORG_ORGANIZATION_DEFINITIONS where ORGANIZATION_CODE in :orgCodes");
        q = s.createSQLQuery(b.toString());
        q.setParameterList("orgCodes", orgCodes);

        operatingUnits = (List<String>) q.list();
        return operatingUnits;
    }

    @PreDestroy
    public void destroy() {
        HostConnectionUtils.destroyConnectionFactories();
    }

    public Boolean processAgentCommodity(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Commodity");
            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;

            if (agentOptions.commCode.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Commodity filter 'Commodity Category Set' is empty");
                return false;
            }


            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "COMMODITY");
            lastRan = hostDateObj.getDateModified();

            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_CATEGORIES_V ");
            sql.append("where upper(CATEGORY_SET_NAME) = :categorySetName ");
            if (!isNull(lastRan)) {
                sql.append("and (LAST_UPDATE_DATE > :lastRan)");
            }

            Date hostRecordDate = null;
            Date currentDate = null;

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    query.setParameter("categorySetName", agentOptions.commCode);  //eg. "PURCHASING"
                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }

                    currentDate = lastRan;

                    List<Object[]> hostCommodities = query.list();
                    for (Object[] queryResult : hostCommodities) {
                        String commRefNum = (String) queryResult[3];
                        hostRecordDate = (Date) queryResult[0];
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Commodity record: " + commRefNum);

                        StgCommCode stgCommodity = new StgCommCode();
                        stgCommodity.setTransType("A");
                        stgCommodity.setrStatus("A");
                        stgCommodity.setCommRefNum(commRefNum);
                        stgCommodity.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgCommodity.setHostLastImportDate(dateUtils.getDateTime());
                        stgCommodity.setHostMrpType(agentInfo.getMrpType());

                        stgCommodity.setHostLastModifiedDate(hostRecordDate);
                        stgCommodity.setCommDesc((String) queryResult[4]);
                        stgCommodity.setHostOrganization((String) queryResult[8]);

                        response = stgCommCodeDAO.saveCommodityCode(stgCommodity, true, logId, agentInfo);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Commodity");

        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processAgentCommodity Exception: " + e.getMessage());
        }
        return response;
    }

    public Boolean processAgentItemMaster(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ItemMaster");
            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;

            String organizationID = agentOptions.organizationID;
            String[] warehouseFilters = organizationID.split(";");


            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "ITEM_MASTER");
            lastRan = hostDateObj.getDateModified();


            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_ITEM_MASTER_V ");
            sql.append("WHERE 1=1 ");

            if (!agentOptions.organizationID.isEmpty()) {
                sql.append("AND WAREHOUSE IN (:warehouseFilters) ");
            }


            if (!isNull(lastRan)) {
                sql.append("AND (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            Date hostRecordDate = null;
            //Date hostRecordDateSets = null;
            Date currentDate = null;

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());

                    if (!agentOptions.organizationID.isEmpty()) {
                        query.setParameterList("warehouseFilters", warehouseFilters);
                    }

                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }

                    currentDate = lastRan;

                    List<Object[]> hostItemMasters = query.list();
                    for (Object[] queryResult : hostItemMasters) {

                        String partNumber = (String) queryResult[4];

                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "ItemMaster record: " + partNumber);

                        StgItemMaster stgItemMaster = new StgItemMaster();
                        stgItemMaster.setHostOrganization(queryResult[0].toString());
                        stgItemMaster.setWarehouse((String) queryResult[1]);
                        stgItemMaster.setPartNumber(partNumber);

                        hostRecordDate = (Date) queryResult[3];

                        int fieldNo = 5;
                        stgItemMaster.setPartPlanner((String) queryResult[fieldNo++]);
                        stgItemMaster.setClassCode((String) queryResult[fieldNo++]);
                        stgItemMaster.setPartRevision((String) queryResult[fieldNo++]);
                        stgItemMaster.setPartDesc((String) queryResult[fieldNo++]);
                        if (queryResult[fieldNo] != null) {
                            stgItemMaster.setPartBuyer((queryResult[fieldNo]).toString());
                        }
                        fieldNo++;

                        stgItemMaster.setPartGroup((String) queryResult[fieldNo++]);
                        stgItemMaster.setCommRefNum((String) queryResult[fieldNo++]);
                        stgItemMaster.setInvCode((String) queryResult[fieldNo++]);
                        stgItemMaster.setFactoryCode((String) queryResult[fieldNo++]);

                        if (queryResult[fieldNo] != null) {
                            BigDecimal selfLife = (BigDecimal) queryResult[fieldNo];
                            stgItemMaster.setShelfLife(selfLife.longValue());
                        }

                        fieldNo = 16;
                        stgItemMaster.setTraceBySerialNumber(queryResult[fieldNo++].toString());
                        stgItemMaster.setTraceByLotCode((String) queryResult[fieldNo++]);
                        stgItemMaster.setTraceByDateCode((String) queryResult[fieldNo++].toString());
                        stgItemMaster.setTraceByShelfLife((String) queryResult[fieldNo++]);
                        stgItemMaster.setTraceByReceiverNumber((String) queryResult[fieldNo++].toString());
                        stgItemMaster.setUnitOfMeasure((String) queryResult[fieldNo++]);
                        stgItemMaster.setModelNumber((String) queryResult[fieldNo++]);
                        stgItemMaster.setItemMake((String) queryResult[fieldNo++]);
                        stgItemMaster.setItemBuy((String) queryResult[fieldNo++]);
                        stgItemMaster.setInspRequired(queryResult[fieldNo++].toString());
                        stgItemMaster.setRiPlanningRequired((String) queryResult[fieldNo++].toString());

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
                        stgItemMaster.setTraceByShelfLife("F");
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

                        response = stgItemMasterDAO.saveItemMaster(stgItemMaster, true, logId, agentInfo);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }


            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Item Master");
        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processAgentItemMaster Exception: " + e.getMessage());
        }
        return response;
    }

    public Boolean processAgentWorkOrder(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order");
            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;

            String organizationID = agentOptions.attachmentOrganization;
            String[] orgIds = organizationID.split(";");

            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WORK_ORDER");
            lastRan = hostDateObj.getDateModified();

            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_WORK_ORDER_V ");
            sql.append("WHERE 1=1 ");

            if (!agentOptions.attachmentOrganization.isEmpty()) {
                sql.append("AND ORGANIZATION_ID IN (:orgIds) ");
            }

            if (!isNull(lastRan)) {
                sql.append("AND (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            Date hostRecordDate = null;
            Date currentDate = null;

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            
            StringBuilder projectSql = new StringBuilder(1024);
            sql.append("select PROJECT from TIPQA_CONTRACT_V ");
            sql.append("where PROJECT_ID = :projectId ");
            if (!agentOptions.attachmentOrganization.isEmpty()) {
                sql.append("and ORGANIZATION_ID in (:orgIds) ");
            }
            
            StringBuilder contractSql = new StringBuilder(1024);
            sql.append("select CONTRACT from G_CONTRACT ");
            sql.append("where PROJECT = :project and (BUSINESS_UNIT in (:businessUnit)) ");

            if (!isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    SQLQuery projectQuery = session.createSQLQuery(projectSql.toString());
                    SQLQuery contractQuery = session.createSQLQuery(contractSql.toString());

                    if (!agentOptions.attachmentOrganization.isEmpty()) {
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

                    List<Object[]> hostItemMasters = query.list();
                    for (Object[] queryResult : hostItemMasters) {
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
                        
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Work Order record: " + (String) queryResult[3]);

                        StgWorkOrder stgWorkOrder = new StgWorkOrder();
                        
                        stgWorkOrder.setHostLastImportDate(dateUtils.getDateTime());
                        stgWorkOrder.setHostOrganization((String) queryResult[1]);
                        stgWorkOrder.setHostLastModifiedDate(hostRecordDate);
                        
                        stgWorkOrder.setWorkOrder((String) queryResult[3]);
                        stgWorkOrder.setOrderQty((queryResult[5] != null)? ((BigDecimal)queryResult[5]).longValue(): null);
                        stgWorkOrder.setJobDate((Date) queryResult[6]);
                        stgWorkOrder.setSchCompleteDate((Date) queryResult[7]);
                        stgWorkOrder.setPartNumber((String) queryResult[10]);
                        stgWorkOrder.setPlanner((String) queryResult[11]);
                        stgWorkOrder.setPartRevision((String) queryResult[12]);
                        stgWorkOrder.setWorkOrderType((queryResult[13] != null)? (String) queryResult[13] : "P");
                        stgWorkOrder.setWorkOrderStatus((queryResult[14] != null)? (String) queryResult[14] : "REL");
                        stgWorkOrder.setAcctClassCode((String) queryResult[15]);
                        stgWorkOrder.setWarehouse((String) queryResult[16]);
                        
                        stgWorkOrder.setProject(project);
                        stgWorkOrder.setContract(contract);

                        response = stgWorkOrderDAO.saveWorkOrder(stgWorkOrder, true, logId, agentInfo);
                        
                        processSubAgentWoAsLotCode(agentInfo, logId, snSetup, stgWorkOrder);
                        
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order");
            
            
            // WO Pick List
            if (agentOptions.activateWorkOrderPickList != null && agentOptions.activateWorkOrderPickList == true) {
                lastRan = null;
                hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WO_PICK_LIST");
                lastRan = hostDateObj.getDateModified();

                sql = new StringBuilder(1024);
                sql.append("select * from TIPQA_WO_PICK_LIST_V ");
                sql.append("WHERE 1=1 ");

                if (!agentOptions.attachmentOrganization.isEmpty()) {
                    sql.append("AND ORGANIZATION_ID IN (:orgIds) ");
                }
                if (!isNull(lastRan)) {
                    sql.append("AND (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
                }

                hostRecordDate = null;
                currentDate = null;

                if (!isNull(sessionFactoryORA)) {
                    Session session = sessionFactoryORA.openSession();
                    try {
                        SQLQuery query = session.createSQLQuery(sql.toString());

                        if (!agentOptions.attachmentOrganization.isEmpty()) {
                            query.setParameterList("orgIds", orgIds);
                        }
                        if (!isNull(lastRan)) {
                            query.setParameter("lastRan", lastRan);
                        } else {
                            lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                        }
                        currentDate = lastRan;

                        List<Object[]> hostWoPickLists = query.list();
                        for (Object[] queryResult : hostWoPickLists) {
                            hostRecordDate = (Date) queryResult[0];

                            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Work Order record: " + (String) queryResult[3]);

                            StgWoPickList stgWoPickList = new StgWoPickList();

                            stgWoPickList.setHostLastImportDate(dateUtils.getDateTime());
                            stgWoPickList.setHostOrganization((String) queryResult[3]);
                            stgWoPickList.setHostLastModifiedDate(hostRecordDate);

                            stgWoPickList.setWorkOrder((String) queryResult[1]);
                            stgWoPickList.setComponent((String) queryResult[6]);
                            stgWoPickList.setComponentDesc((String) queryResult[7]);
                            stgWoPickList.setComponentRev((String) queryResult[8]);
                            stgWoPickList.setOperation((String) queryResult[9]);
                            stgWoPickList.setQtyRequired((queryResult[10] != null)? ((BigDecimal) queryResult[10]).longValue() : 0L);
                            stgWoPickList.setQtyIssued((queryResult[11] != null)? ((BigDecimal) queryResult[11]).longValue() : 0L);
                            stgWoPickList.setBatchLotCode((String) queryResult[14]);
                            stgWoPickList.setSerialNumber((String) queryResult[15]);
                            stgWoPickList.setLlComponentBomConfigId((String) queryResult[16]);

                            Long transQty = (queryResult[12] != null )? ((BigDecimal) queryResult[12]).longValue() : null;

                            if (transQty != null && transQty < 0 ) {
                                stgWoPickList.setrStatus("P");
                            } else {
                                stgWoPickList.setrStatus(("I"));
                            }

                            response = stgWoPickListDAO.saveWoPickList(stgWoPickList, true, logId, agentInfo);
                            if (hostRecordDate.after(currentDate)) {
                                currentDate = hostRecordDate;
                            }
                        }
                    } finally {
                        interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                        session.close();
                    }
                }
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order");
            }
            
            // WO Routing
            if (agentOptions.activateWORouting != null && agentOptions.activateWORouting == true) {
                lastRan = null;
                hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WO_ROUTING");
                lastRan = hostDateObj.getDateModified();

                sql = new StringBuilder(1024);
                sql.append("select * from TIPQA_WO_ROUTING_V ");
                sql.append("WHERE 1=1 ");

                if (!agentOptions.attachmentOrganization.isEmpty()) {
                    sql.append("AND ORGANIZATION_ID IN (:orgIds) ");
                }
                if (!isNull(lastRan)) {
                    sql.append("AND (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
                }

                hostRecordDate = null;
                currentDate = null;

                if (!isNull(sessionFactoryORA)) {
                    Session session = sessionFactoryORA.openSession();
                    try {
                        StringBuilder deletionCheckSql = new StringBuilder(1024);
                        deletionCheckSql.append("SELECT count(*) FROM user_views WHERE view_name = TIPQA_WO_ROUTING_DV");
                        SQLQuery deletionCheckQuery = session.createSQLQuery(deletionCheckSql.toString());
                        long totalViews = (long) deletionCheckQuery.uniqueResult();

                        if (totalViews > 0) {
                            sql.append(" union select * from TIPQA_WO_ROUTING_DV ");
                        }
                        SQLQuery query = session.createSQLQuery(sql.toString());

                        if (!agentOptions.attachmentOrganization.isEmpty()) {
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
                            
                            String organizationId = (String) queryResult[2];
                            String routeCode = (String) queryResult[4];
                            String workOrder = (String) queryResult[5];
                            curHeader[0] = organizationID;
                            curHeader[1] = routeCode;
                            curHeader[2] = workOrder;

                            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Work Order Routing record: " + (String) queryResult[3]);

                            StgWorkOrderRouteHeader stgWoRouteHeader = new StgWorkOrderRouteHeader();
                            
                            if (! Arrays.equals(prevHeader, curHeader)) {
                                stgWoRouteHeader.setHostLastImportDate(dateUtils.getDateTime());
                                stgWoRouteHeader.setHostOrganization((String) organizationID);
                                stgWoRouteHeader.setHostLastModifiedDate(hostRecordDate);
                                stgWoRouteHeader.setrStatus("A");
                                stgWoRouteHeader.setTransType("A");

                                stgWoRouteHeader.setWorkOrder((String) queryResult[5]);
                                
                                response = stgWorkOrderRouteHeaderDAO.saveWorkOrderRouteHeader(stgWoRouteHeader, true, logId, agentInfo);
                                
                                prevHeader = Arrays.copyOf(curHeader, curHeader.length);
                                
                                StgWorkOrderRouteHeader savedStgRouteHeader = stgWorkOrderRouteHeaderDAO.getStgRouteHeader(organizationId, workOrder, agentInfo.getBusinessUnit());
                                if (savedStgRouteHeader != null) {
                                    routeHeaderId = savedStgRouteHeader.getWorkOrderRouteHeaderId();
                                }
                            }
                            
                            StgWorkOrderOperationSteps stgWorkOrderOperationSteps = new StgWorkOrderOperationSteps();
                            
                            stgWorkOrderOperationSteps.setHostLastImportDate(dateUtils.getDateTime());
                            stgWorkOrderOperationSteps.setrStatus("A");
                            stgWorkOrderOperationSteps.setTransType("A");
                            
                            stgWorkOrderOperationSteps.setStepOrder((queryResult[6] != null)? ((BigDecimal)queryResult[6]).longValue() : 0L);
                            stgWorkOrderOperationSteps.setStepOrderDesc((String) queryResult[7]);
                            stgWorkOrderOperationSteps.setOperationCode((String) queryResult[8]);
                            stgWorkOrderOperationSteps.setDeptCode((String) queryResult[11]);
                            
                            // set the header id
                            stgWorkOrderOperationSteps.setWorkOrderRouteHeaderId(routeHeaderId);
                             
                            response = stgWorkOrderOperationStepsDAO.saveWorkOrderOperationSteps(stgWorkOrderOperationSteps, true, logId, agentInfo);
                            
                            if (hostRecordDate.after(currentDate)) {
                                currentDate = hostRecordDate;
                            }
                        }
                    } finally {
                        interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                        session.close();
                    }
                }
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order");
            }
            
        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processAgentWorkOrder Exception: " + e.getMessage());
        }
        return response;
    }
    
    public Boolean processSubAgentWoAsLotCode(AgentInfoDTO agentInfo, long logId, SnSetup snSetup, StgWorkOrder workOrder) throws Exception {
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
            if (snSetup.getDfltLabelOpCode() != null) {
                intSnTransTmp.setOperation(snSetup.getDfltLabelOpCode());
            } else {
                intSnTransTmp.setOperation(EnumTypes.WO_SUBAGENT_LOTCODE.DEFAULT_ASSIGN_OPERATION.getValue());
            }
            
            stgWorkOrderDAO.saveIntSnTransTmp(intSnTransTmp, true, logId, agentInfo);
        }
        
        return true;
    }

    public Boolean processAgentASL(AgentInfoDTO agentInfo, long logId) throws Exception {
        boolean isHostASLEnabled;
        boolean isSuccessful;

        List<String> orgIds;
        List<String> opUnits;
        Date lastRan;
        Date hostRecordDate;
        Date currentDate = null;

        OracleToQAOptions agentOptions;
        GHostTableDates hostDate;
        GBusinessUnit businessUnit1;

//        getOracleEBSConnection();
        // 1
//        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
//                "Started ASL");

        isHostASLEnabled = "T".equals(
                businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit()).
                        getHostOrganizationAslEnabled()
        );
        isSuccessful = false;

        StringJoiner b = new StringJoiner(" ");
        if (isHostASLEnabled) {
            // orgIds
            b.add("SELECT *")
                    .add("FROM TIPQA_APPROVED_SUPPLIER_LIST_V ASL")
                    .add("WHERE (OWNING_ORGANIZATION_ID IN :orgIds)")
                    .add("AND ((ITEM_ID IS NOT NULL) OR (CATEGORY_ID IS NOT NULL))");
        } else {
            // orgIds, operatingIds
            b.add("SELECT *")
                    .add("FROM TIPQA_APPROVED_SUPPLIER_LIST_V")
                    .add("WHERE (((ITEM_ORGANIZATION_ID IN :orgIds) AND (USING_ORGANIZATION_ID = -1) AND (ITEM_ID IS NOT NULL))")
                    .add("OR ((OPERATING_UNIT IN :operatingIds AND (USING_ORGANIZATION_ID = -1) AND (CATEGORY_ID IS NOT NULL))")
                    .add("OR (USING_ORGANIZATION_ID IN :orgIds)))");
        }

        hostDate = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "ASL");
        lastRan = hostDate.getDateModified();
        if (!isNull(lastRan)) {
            // lastRan

            b.add("AND (LAST_UPDATE_DATE > :lastRan)");
        }

        b.add("ORDER BY USING_ORGANIZATION_ID DESC");

        SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

        agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
        orgIds = getOrganizationIds(sessionFactoryORA, agentOptions.organizationID.split(";"));
        opUnits = getOperatingUnits(sessionFactoryORA, agentOptions.organizationID.split(";"));

        businessUnit1 = businessUnitDAO.getMaxRevBusinessUnit(agentInfo.getBusinessUnit());

        if (!isNull(sessionFactoryORA)) {

            Session session = sessionFactoryORA.openSession();
//            Session session1 = sessionFactory.openSession();
            try {
                SQLQuery q = session.createSQLQuery(b.toString());

                // orgIds
                if (!isHostASLEnabled) {
                    q.setParameterList("operatingIds", opUnits);
                }

                q.setParameterList("orgIds", orgIds);

                // TODO operatingIds
                // lastRan
                if (!isNull(lastRan)) {
                    q.setParameter("lastRan", lastRan);
                } else {
                    lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                }

                currentDate = lastRan;


                List<Object[]> host = q.list();
//                session.close();

                try {

//                    Transaction transaction =
//                            session1.beginTransaction();

                    if(host.size() < 1){
                        session.close();
                        return true;
                    }
                    for (Object[] queryResult : host) {
                        StringJoiner b1 = new StringJoiner(" ");
                        // CATEGORY_ID
                        if (isNull(queryResult[7])) {
                            continue;
                        }

                        b1.add("SELECT CATEGORY FROM TIPQA_CATEGORIES_V")
                                .add("WHERE CATEGORY_ID = :aslCategoryId")
                                .add("AND")
                                .add("UPPER(CATEGORY_SET_NAME) = :categorySetName");

                        SQLQuery q1 = session.createSQLQuery(b1.toString());
                        q1.setParameter("aslCategoryId", queryResult[7]);
                        q1.setParameter("categorySetName", agentOptions.asl);
                        String category = (String) q1.uniqueResult();
                        System.out.println(category);

                        String targetOrgId = null;
                        //if BusinessUnitSettings.HostOrgASLEnabled
                        //			TargetOrgId = OWNING_ORGANIZATION_ID
                        if ("T".equals(businessUnit1.getHostOrganizationAslEnabled())) {
//                            OWNING_ORGANIZATION_ID
                            targetOrgId = (String) queryResult[2];
                        } else {
                            //if PART_NUMBER is not null
                            //				TargetOrgId = OWNING_ORGANIZATION_ID
                            if (!isNull(queryResult[13])) {
//                                OWNING_ORGANIZATION_ID
                                targetOrgId = String.valueOf(queryResult[2]);
                            } else {
                                //else if COMM_REF_NUM is not null
                                //				TargetOrgId = OPERATING_UNIT

//                            Get the COMMODITY = CATEGORY from the view below:
                                if (!isNull(category)) {
//                                    OPERATING_UNIT
                                    targetOrgId = String.valueOf(queryResult[1]);
                                }
                            }
                        }

//                        LAST_UPDATE_DATE

                        hostRecordDate = DateUtils.getDateFromISOString(String.valueOf(queryResult[4]));

                        StgAsl asl = new StgAsl();
                        asl.setId(Long.parseLong(String.valueOf(queryResult[0])));
                        asl.setHostOrganization(targetOrgId);
                        asl.setBusinessUnit(agentInfo.getBusinessUnit());
                        asl.setHostImportedAt(new Date());
                        asl.setHostMrpType(agentInfo.getMrpType());
                        asl.setrStatus("A");
                        asl.setTransactionType("A");
//                        asl.setSupplierStatus((String) queryResult[10]);
//                        VENDOR_NUMBER
                        asl.setSupplierNumber(String.valueOf(queryResult[11]));
//                        SITE_CODE
                        asl.setSiteCode(String.valueOf(queryResult[12]));
//                        PART_NUMBER
                        asl.setPartNumber((String.valueOf(queryResult[13])));
//                    Get the COMMODITY = CATEGORY from the view below:
                        asl.setCommodityCode(category);

                        isSuccessful = stgAslDAO.saveASL(asl, true, logId, agentInfo);

                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }

//                        i++;
//                        if (0 == i % 5) {
//                            session1.flush();
//                            session1.clear();
//                        }
                    }

                    //transaction.commit();



                } catch (Exception e) {
                    logger.error(e);
                }
            } catch (Exception e) {
                logger.error(e);
            } finally {

                interfaceDAO.setAgentHostTableDate(hostDate, currentDate, lastRan);

            }
            session.close();
//            session1.close();

            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed ASL STATUS");

        }

        return isSuccessful;

    }

    public Boolean processAgentVendor(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;



        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Vendor");
            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "VENDOR");
            lastRan = hostDateObj.getDateModified();

            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_VENDOR_V ");
            if (!isNull(lastRan)) {
                sql.append("where (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            Date hostRecordDate = null;
            //Date hostRecordDateSets = null;
            Date currentDate = null;

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }

                    currentDate = lastRan;

                    List<Object[]> hostVendor = query.list();
                    for (Object[] queryResult : hostVendor) {
                        hostRecordDate = (Date) queryResult[2];
                        String vNumber = (String) queryResult[4];
                        String vType = (String) queryResult[6];
                        String vName = (String) queryResult[5];
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Vendor record: " + vNumber);
                        StgVendor stgVendor = new StgVendor();
                        stgVendor.setTransType("A");
                        stgVendor.setrStatus("A");
                        stgVendor.setvNumber(vNumber);
                        stgVendor.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgVendor.setvName(vName);
                        stgVendor.setvType(vType);
                        stgVendor.setSubtierType("P");


                        stgVendor.setHostLastModifiedDate(hostRecordDate);
                        stgVendor.setHostLastImportDate(dateUtils.getDateTime());
                        stgVendor.setHostMrpType(agentInfo.getMrpType());
                        stgVendor.setHostOrganization(queryResult[0].toString());


                        response = stgVendorDAO.saveVendor(stgVendor, true, logId, agentInfo);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                        //if (hostRecordDateSets.after(currentDate)) {
                        //    currentDate = hostRecordDateSets;
                        //}
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Vendor");


            lastRan = null;
            hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "VENDOR_SITES");
            lastRan = hostDateObj.getDateModified();

            sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_VENDOR_SITES_V ");
            if (!isNull(lastRan)) {
                sql.append("where (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            hostRecordDate = null;
            currentDate = null;

            if (!isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }
                    currentDate = lastRan;
                    List<Object[]> hostVendorSites = query.list();
                    for (Object[] queryResult : hostVendorSites) {
                        hostRecordDate = (Date) queryResult[2];
                        StgVendorSites vendorSites = new StgVendorSites();
                        vendorSites.setTransType("A");
                        vendorSites.setrStatus("A");
                        vendorSites.setvNumber((String) queryResult[3]);
                        vendorSites.setSiteCode((String) queryResult[6]);
                        vendorSites.setAdd1((String) queryResult[7]);
                        vendorSites.setAdd2((String) queryResult[8]);
                        vendorSites.setAdd3((String) queryResult[9]);
                        vendorSites.setCity((String) queryResult[10]);
                        vendorSites.setState((String) queryResult[11]);
                        vendorSites.setZip((String) queryResult[12]);
                        vendorSites.setProvince((String) queryResult[13]);
                        vendorSites.setCounty((String) queryResult[14]);
                        vendorSites.setCountry((String) queryResult[15]);
                        vendorSites.setPhone((String) queryResult[16]);
                        vendorSites.setFax((String) queryResult[17]);
                        vendorSites.setWww((String) queryResult[18]);
                        vendorSites.setUseForReports("F");

                        vendorSites.setBusinessUnit(agentInfo.getBusinessUnit());
                        vendorSites.setTransType("A");
                        vendorSites.setrStatus("A");

                        response = stgVendorDAO.saveVendorSites(vendorSites, true, logId, agentInfo);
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
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processAgentVendor Exception: " + e.getMessage());

        }
        return response;
    }

    public Boolean processAgentProject(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Project");


            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "PROJECT");
            lastRan = hostDateObj.getDateModified();

            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_PROJECT_V ");
            //sql.append("where upper(PROJECT_CATEGORY_SET) = :projectCategorySet ");
            if (!isNull(lastRan)) {
                sql.append("where (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            Date hostRecordDate = null;
            //Date hostRecordDateSets = null;
            Date currentDate = null;

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    //@TODO add filter
                    //query.setParameter("categorySetName", agentOptions.project);  //"PURCHASING"
                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }

                    currentDate = lastRan;

                    List<Object[]> hostProjects = query.list();
                     for (Object[] queryResult : hostProjects) {
                        hostRecordDate = (Date) queryResult[0];
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Project record: ");
 
                        StgProject stgProject = new StgProject();
                        stgProject.setTransType("A");
                        stgProject.setrStatus("A");
                        stgProject.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgProject.setHostOrganization(queryResult[1].toString());
                        stgProject.setHostProjectId(((BigDecimal)queryResult[2]).longValue());
                        stgProject.setProject((String)queryResult[3]);
                        stgProject.setProjectDesc((String)queryResult[4]);
                        stgProject.setTaskId(((BigDecimal)queryResult[5]).longValue());
                        stgProject.setTaskNumber((String)queryResult[6]);
                        stgProject.setTaskName((String)queryResult[7]);            
                        stgProject.setContract((String)queryResult[8]);
                        stgProject.setPriorityRating((String)queryResult[9]);
                        stgProject.setUseProjMrbAppr(String.valueOf(queryResult[10]));
                        stgProject.setHostLastImportDate(dateUtils.getDateTime());
                        stgProject.setHostMrpType(agentInfo.getMrpType());
                        stgProject.setHostLastModifiedDate(hostRecordDate);

                        response = stgProjectDAO.saveProject(stgProject, true, logId, agentInfo);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }

                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Project");
        }
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, 
                    "InterfaceOracleToTipQaDAO.processAgentProject Exception: " + e.getMessage());
        }
        return response;
    }


    public Boolean processAgentCustomer(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Customer");
            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
//            if (agentOptions.custSitePhoneType.isEmpty()) {
//                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Customer filter 'Customer Site Phone Type' is empty");
//                return false;
//            }
//            if (agentOptions.custSiteFaxType.isEmpty()) {
//                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Customer Sites filter 'Customer Site Fax Type' is empty");
//                return false;
//            }
//            if (agentOptions.custSiteContactPhoneType.isEmpty()) {
//                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Customer Site Contacts filter 'Customer Site Contacts Phone Type' is empty");
//                return false;
//            }
//            if (agentOptions.custSiteContactFaxType.isEmpty()) {
//                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Customer Site Contacts filter 'Customer Site Contacts Fax Type' is empty");
//                return false;
//            }

            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "CUSTOMER");
            lastRan = hostDateObj.getDateModified();

            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_CUSTOMER_V ");
            sql.append("where 1=1 ");
            //TODO Set filter
            if (!isNull(lastRan)) {
                sql.append("and (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            Date hostRecordDate = null;
            Date currentDate = null;

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    //TODO Set filter
                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }

                    currentDate = lastRan;

                    List<Object[]> hostCustomer = query.list();
                    for (Object[] queryResult : hostCustomer) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Customer record: " + queryResult[1]);
                        hostRecordDate = (Date) queryResult[6];

                        StgCustomer stgCustomer = new StgCustomer();
                        stgCustomer.setTransType("A");
                        stgCustomer.setrStatus("A");
                        stgCustomer.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgCustomer.setHostLastModifiedDate(hostRecordDate);
                        stgCustomer.setHostLastImportDate(dateUtils.getDateTime());
                        stgCustomer.setHostMrpType(agentInfo.getMrpType());
                        stgCustomer.setHostOrganization( (queryResult[0] != null)? queryResult[0].toString() : "");

                        stgCustomer.setCustomerNumber((String) queryResult[1]);
                        stgCustomer.setHostCustomerId( (queryResult[2] != null)? queryResult[2].toString() : "");
                        stgCustomer.setCustomerName( (String) queryResult[3] );

                        response = stgCustomerDAO.saveCustomer(stgCustomer, true, logId, agentInfo);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Customers");

            // CUSTOMER SITES
            lastRan = null;
            hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "CUSTOMER_SITE");
            lastRan = hostDateObj.getDateModified();

            sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_CUSTOMER_SITES_V ");
            sql.append("where 1=1 ");
            if (!isNull(lastRan)) {
                sql.append("and (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            hostRecordDate = null;
            currentDate = null;

            if (!isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    //TODO SET FILTER
                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }
                    currentDate = lastRan;
                    List<Object[]> hostCustomerSites = query.list();
                    for (Object[] queryResult : hostCustomerSites) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Customer Sites record: " + queryResult[2]);

                        hostRecordDate = (Date) queryResult[20];

                        StgCustomerSites stgCustomerSites = new StgCustomerSites();
                        stgCustomerSites.setTransType("A");
                        stgCustomerSites.setrStatus("A");
                        stgCustomerSites.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgCustomerSites.setUseForComplaintReport("F");

                        stgCustomerSites.setCustomerNumber( (queryResult[2] != null)? (String) queryResult[2] : "" );
                        stgCustomerSites.setHostAddressId( (queryResult[3] != null)? queryResult[3].toString() : "");
                        stgCustomerSites.setAddress1((String) queryResult[4]);
                        stgCustomerSites.setAddress2((String) queryResult[5]);
                        stgCustomerSites.setAddress3((String) queryResult[6]);
                        stgCustomerSites.setAddress4((String) queryResult[7]);
                        stgCustomerSites.setCity((String) queryResult[8]);
                        stgCustomerSites.setState((String) queryResult[9]);
                        stgCustomerSites.setCounty((String) queryResult[10]);
                        stgCustomerSites.setProvince((String) queryResult[11]);
                        stgCustomerSites.setCountry((String) queryResult[12]);
                        stgCustomerSites.setPostalCode((String) queryResult[13]);
                        stgCustomerSites.setLocation((String) queryResult[14]);
                        stgCustomerSites.setPhoneNumber((String) queryResult[15]);
                        stgCustomerSites.setFaxNumber((String) queryResult[16]);
                        stgCustomerSites.setEmailAddress((String) queryResult[17]);
                        stgCustomerSites.setInstitution((String) queryResult[18]);

                        response = stgCustomerDAO.saveCustomerSites(stgCustomerSites, true, logId, agentInfo);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Customer Sites");

            // CUSTOMER SITE CONTACTS
            lastRan = null;
            hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "CUSTOMER_SITE_CONTACT");
            lastRan = hostDateObj.getDateModified();

            sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_CUSTOMER_SITE_CONTACTS_V ");
            if (!agentOptions.custSiteContactPhoneType.isEmpty() || !agentOptions.custSiteContactFaxType.isEmpty()) {
                sql.append("where PHONE_TYPE IN (:agentCustSiteContactPhoneType, :agentCustSiteContactFaxType) ");
            } else {
                sql.append("where 1=1 ");
            }

            if (!isNull(lastRan)) {
                sql.append("and (CONTACT_LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            hostRecordDate = null;
            currentDate = null;

            if (!isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    query.setParameter("agentCustSiteContactPhoneType", agentOptions.custSiteContactPhoneType);
                    query.setParameter("agentCustSiteContactFaxType", agentOptions.custSiteContactFaxType);
                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }
                    currentDate = lastRan;
                    List<Object[]> hostCustomerSiteContacts = query.list();
                    for (Object[] queryResult : hostCustomerSiteContacts) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Customer Site Contacts record: " + queryResult[5]);

                        hostRecordDate = (Date) queryResult[0];
                        String viewPhoneType = (String) queryResult[12];

                        StgCustomerSiteContacts stgCustomerSiteContacts = new StgCustomerSiteContacts();
                        stgCustomerSiteContacts.setTransType("A");
                        stgCustomerSiteContacts.setrStatus("A");
                        stgCustomerSiteContacts.setBusinessUnit(agentInfo.getBusinessUnit());

                        stgCustomerSiteContacts.setHostContactId( (queryResult[3] != null)? queryResult[3].toString() : "");
                        stgCustomerSiteContacts.setCustomerNumber( (String) queryResult[5]);
                        stgCustomerSiteContacts.setHostAddressId( (queryResult[6] != null)? queryResult[6].toString() : "");
                        stgCustomerSiteContacts.setLastName((String) queryResult[8]);
                        stgCustomerSiteContacts.setFirstName((String) queryResult[9]);
                        stgCustomerSiteContacts.setEmailAddress((String) queryResult[10]);

                        if (viewPhoneType.equals(agentOptions.custSiteContactPhoneType)) {
                            stgCustomerSiteContacts.setPhoneNumber((String) queryResult[11]);
                        } else if (viewPhoneType.equals(agentOptions.custSiteContactFaxType)) {
                            stgCustomerSiteContacts.setFaxNumber((String) queryResult[11]);
                        }

                        response = stgCustomerDAO.saveCustomerSiteContacts(stgCustomerSiteContacts, true, logId, agentInfo);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Customer Site Contacts");
        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processAgentCustomerSite Exception: " + e.getMessage());
        }
        return response;
    }

    public Boolean processAgentPoLine(AgentInfoDTO agentInfo, long logId)
            throws SQLException, IOException, Exception {

        Boolean response = false;
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Po Line");
            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;

            if (agentOptions.organizationID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Po Line filter 'organizationID' is empty");
                return false;
            }

            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "QUALITY_CLAUSE");
            lastRan = hostDateObj.getDateModified();
            StringBuilder sql = new StringBuilder(1204);
            sql.append("select * from TIPQA_QUALITY_CLAUSE_V ");
            sql.append("where upper(USAGE_TYPE) in :categorySetName ");
            sql.append("and ( upper(ORGANIZATION_ID) in :orgIds or upper(ORGANIZATION_ID) in :operatingUnits ) ");
            if (!isNull(lastRan)) {
                sql.append("and (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }
            if (!agentOptions.attachmentCategories.isEmpty()) {
                sql.append("and upper(ATTACHMENT_CATEGORY) in :attachmentCategory: ");
            }
            if (!agentOptions.attachmentTitleFilter.isEmpty()) {
                sql.append("and upper(ATTACHMENT_TITLE) like %:attachmentTitle%");
            }

            Date hostRecordDate = null;
            Date currentDate = null;

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    if(!isNull(agentOptions.activateAttachments) &&  !isNull(agentOptions.attachmentUsageType) && !agentOptions.attachmentUsageType.isEmpty()) {
                        query.setParameter("categorySetName", agentOptions.attachmentUsageType);
                    } else {
                        query.setParameter("categorySetName", "('S')");
                    }
                    if(!isNull(agentOptions.attachmentOrganization)) {
                        organizationIds = getOrganizationIds(sessionFactoryORA,agentOptions.attachmentOrganization.split((";")));
                        operatingUnits = getOperatingUnits(sessionFactoryORA, agentOptions.attachmentOrganization.split(";"));
                    }
                    else{
                        organizationIds = getOrganizationIds(sessionFactoryORA, agentOptions.organizationID.split(";"));
                        operatingUnits = getOperatingUnits(sessionFactoryORA, agentOptions.organizationID.split(";"));
                    }
                    query.setParameter("orgIds", organizationIds);
                    query.setParameter("operatingUnits", operatingUnits);

                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }

                    if (!agentOptions.attachmentCategories.isEmpty()) {
                        query.setParameter("attachmentCategory", agentOptions.attachmentCategories);
                    }
                    if(!agentOptions.attachmentTitleFilter.isEmpty() ) {
                        query.setParameter("attachmentTitle", agentOptions.attachmentTitleFilter);
                    }
                    currentDate = lastRan;

                    List<Object[]> hostQualityClause = query.list();
                    for (Object[] queryResult : hostQualityClause) {
                        StgClauseCode stgClauseCode = new StgClauseCode();
                        stgClauseCode.setClauseCode((String) queryResult[1]);
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Clause Code record: " + stgClauseCode.getClauseCode());
                        String clauseCodeDes = (String) queryResult[6] + (String) queryResult[7];
                        stgClauseCode.setClauseDesc(clauseCodeDes);
                        stgClauseCode.setAttachmentFileName((String) queryResult[8]);
                        stgClauseCode.setFileAttachment((Blob) queryResult[9]);
                        stgClauseCode.setTransType("A");
                        stgClauseCode.setrStatus("A");
                        stgClauseCode.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgClauseCode.setHostLastImportDate(dateUtils.getDateTime());
                        stgClauseCode.setHostLastModifiedDate((Date) queryResult[0]);  //or hostRecordDateSets
                        stgClauseCode.setHostOrganization( queryResult[16].toString());

                        response = stgPoLineDAO.saveClauseCode(stgClauseCode, true, logId, agentInfo);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }

            lastRan = null;
            hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "PURCHASE_ORDER");
            lastRan = hostDateObj.getDateModified();


            sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_PO_LINE_ITEM_V ");

            sql.append("where upper(SHIP_TO_ORGANIZATION_ID) in :orgIds");
            if (!isNull(lastRan)) {
                sql.append("and (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }
            hostRecordDate = null;
//            //Date hostRecordDateSets = null;
            currentDate = null;
//
            if (!isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    organizationIds = getOrganizationIds(sessionFactoryORA, agentOptions.organizationID.split(";"));
                    query.setParameter("orgIds", organizationIds);
                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }
                    currentDate = lastRan;

                    List<Object[]> poLines = query.list();
                    for (Object[] queryResult : poLines) {
                        String poNumber = (String) queryResult[3];
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Po Line Item record: " + poNumber);
                        StgPoLineItem stgPoLineItem = new StgPoLineItem();
                        String poLineStatus = (String) queryResult[18];
                        String orgId = (String) queryResult[1];
                        long poLine = (long) queryResult[5];

                        if ("V".equals(poLineStatus)) {
                            stgPoLineItem.setrStatus("I");
                        } else {
                            stgPoLineItem.setrStatus("A");
                        }
                        if(agentOptions.activateAttachments) {
                            StringBuilder sqlQuery = new StringBuilder(1204);
                            sqlQuery.append("select * from TIPQA_PO_ATTACHMENTS_V ");
                            sqlQuery.append("where (SECURITY_TYPE <> 1 or (SECURITY_TYPE = 1 and SECURITY_ID = :ORG_ID)) ");
                            sqlQuery.append("and DATA_TYPE_DEF <> 'FILE') ");
                            sqlQuery.append("and ((PO_LEVEL in ('PO_HEADERS','PO_HEAD') and PO_NUMBER = :PO_NUMBER) ");
                            sqlQuery.append("or (PO_LEVEL in ('PO_LINES', 'MTL_SYSTEM_ITEMS') and PO_NUMBER = :PO_NUMBER and PO_LINE = :PO_LINE)) ");
                            if (!agentOptions.attachmentCategories.isEmpty()) {
                                sqlQuery.append("and (ATTACHMENT_CATEGORY in :agentCategories) ");
                            }
                            if (!agentOptions.attachmentTitleFilter.isEmpty()) {
                                sqlQuery.append("and (ATTACHMENT_TITLE like %:agentFilter%) ");
                            }

                            if (!agentOptions.attachmentUsageType.isEmpty()) {
                                sqlQuery.append("and (USAGE_TYPE in :attachmentUsageType) ");
                            }

                            SQLQuery subQuery = session.createSQLQuery(sqlQuery.toString());
                            subQuery.setParameter("ORG_ID", orgId);
                            subQuery.setParameter(":PO_NUMBER", poNumber);
                            subQuery.setParameter("PO_LINE", poLine);
                            if (!agentOptions.attachmentCategories.isEmpty()) {
                                subQuery.setParameter("agentCategories", agentOptions.attachmentCategories);
                            }
                            if (!agentOptions.attachmentTitleFilter.isEmpty()) {
                                subQuery.setParameter("agentFilter", agentOptions.attachmentTitleFilter);
                            }
                            if (!agentOptions.attachmentUsageType.isEmpty()) {
                                subQuery.setParameter("attachmentUsageType", agentOptions.attachmentUsageType);
                            }

                            List<Object[]> queries = query.list();
                            String headerText = "";
                            String purchaseText = "";
                            for (Object[] QR : queries) {
                                String poLevel = (String) QR[5];
                                if ("PO_HEAD".equals(poLevel) || "PO_HEADERS".equals(poLevel) || "PO_VENDORS".equals(poLevel)) {
                                    headerText = headerText + (String) QR[23] + "br" + "br" + (String) QR[22] + "br" + "br";
                                } else if ("PO_LINES".equals(poLevel) || "MTL_SYSTEM_ITEMS".equals(poLevel)) {
                                    purchaseText = purchaseText + (String) QR[23] + "br" + "br" + (String) QR[22] + "br" + "br";
                                }
                            }

                            Clob text = new javax.sql.rowset.serial.SerialClob(headerText.toCharArray());
                            stgPoLineItem.setPurchaseHeaderText(text);
                            text = new javax.sql.rowset.serial.SerialClob(purchaseText.toCharArray());
                            stgPoLineItem.setPurchaseHeaderText(text);

                        }

                        stgPoLineItem.setHostLastModifiedDate((Date) queryResult[0]);
                        stgPoLineItem.setHostOrganization(orgId);

                        stgPoLineItem.setPoNumber(poNumber);
                        stgPoLineItem.setReleaseNum((long) queryResult[4]);
                        stgPoLineItem.setPoLine(poLine);
                        stgPoLineItem.setShipmentNum((long) queryResult[6]);
                        stgPoLineItem.setShipmentQty((long) queryResult[7]);
                        stgPoLineItem.setScheduleDate((Date) queryResult[8]);
                        stgPoLineItem.setDateMrpNeeded((Date) queryResult[9]);
                        stgPoLineItem.setDateOrgPromised((Date) queryResult[10]);
                        stgPoLineItem.setPartNumber((String) queryResult[11]);
                        stgPoLineItem.setPartRevision((String) queryResult[12]);
                        stgPoLineItem.setSupplier((String) queryResult[14]);
                        stgPoLineItem.setSiteCode((String) queryResult[15]);
                        stgPoLineItem.setSupplierPartNumber((String) queryResult[16]);
                        stgPoLineItem.setPoLineStatus(poLineStatus);
                        stgPoLineItem.setInspRequired((String) queryResult[19]);
                        stgPoLineItem.setPurchaseType((String) queryResult[21]);
                        stgPoLineItem.setTransType("A");

                        stgPoLineItem.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgPoLineItem.setHostLastImportDate(dateUtils.getDateTime());
                        stgPoLineItem.setHostMrpType(agentInfo.getMrpType());
                        response = stgPoLineDAO.savePoLine(stgPoLineItem, true, logId, agentInfo);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Po Line Item");
            lastRan = null;
            hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "PO_LINE_CLAUSE");
            lastRan = hostDateObj.getDateModified();

            sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_PO_ATTACHMENTS_V ");
            sql.append("where upper(USAGE_TYPE) in :categorySetName ");
            sql.append("and upper(ORGANIZATION_ID) in :orgIds or upper(ORGANIZATION_ID) in :operatingUnits ");
            if (!isNull(lastRan)) {
                sql.append("and (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }
            if (!agentOptions.attachmentCategories.isEmpty()) {
                sql.append("and upper(ATTACHMENT_CATEGORY) in :attachmentCategory: ");
            }
            if (!agentOptions.attachmentTitleFilter.isEmpty()) {
                sql.append("and upper(ATTACHMENT_TITLE) like %:attachmentTitle% ");
            }

            hostRecordDate = null;
            currentDate = null;

            if (!isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {
                    StringBuilder deletionCheckSql = new StringBuilder(1024);
                    deletionCheckSql.append("SELECT count(*) FROM user_views WHERE view_name = TIPQA_PO_ATTACHMENTS_DV");
                    SQLQuery deletionCheckQuery = session.createSQLQuery(deletionCheckSql.toString());
                    long totalViews = (long) deletionCheckQuery.uniqueResult();

                    if (totalViews > 0) {
                        sql.append(" union select * from TIPQA_PO_ATTACHMENTS_DV");
                    }

                    SQLQuery query = session.createSQLQuery(sql.toString());

                    if (agentOptions.activateAttachments && !agentOptions.attachmentUsageType.isEmpty()) {
                        query.setParameter("categorySetName", agentOptions.attachmentUsageType);
                    } else {
                        query.setParameter("categorySetName", "('S')");
                    }
                    if (!agentOptions.attachmentOrganization.isEmpty()) {
                        organizationIds = getOrganizationIds(sessionFactoryORA, agentOptions.attachmentOrganization.split((";")));
                        operatingUnits = getOperatingUnits(sessionFactoryORA, agentOptions.attachmentOrganization.split(";"));
                    } else {
                        organizationIds = getOrganizationIds(sessionFactoryORA, agentOptions.organizationID.split(";"));
                        operatingUnits = getOperatingUnits(sessionFactoryORA, agentOptions.organizationID.split(";"));
                    }
                    query.setParameter("orgIds", organizationIds);
                    query.setParameter("operatingUnits", operatingUnits);

                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }

                    if (!agentOptions.attachmentCategories.isEmpty()) {
                        query.setParameter("attachmentCategory", agentOptions.attachmentCategories);
                    }
                    if (!agentOptions.attachmentTitleFilter.isEmpty()) {
                        query.setParameter("attachmentTitle", agentOptions.attachmentTitleFilter);
                    }
                    currentDate = lastRan;

                    List<Object[]> hostQualityClause = query.list();

                    for (Object[] queryResults : hostQualityClause) {
                        String clauseCode = (String) queryResults[10];
                        if(isNull(clauseCode)) {
                            //@TODO log
                            continue;
                        }
                        String clauseDes = (String) queryResults[23] + (String) queryResults[22];
                        String transType = (String) queryResults[1];
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Po Line Item Clause record: " + clauseCode);

                        StgPoLineItemClause stgPoLineItemClause = new StgPoLineItemClause();
                        if ("I".equals(transType)) {
                            stgPoLineItemClause.setrStatus("I");
                        }

                        stgPoLineItemClause.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgPoLineItemClause.setPoNumber((String) queryResults[3]);
                        stgPoLineItemClause.setPoLine((long) queryResults[7]);
                        stgPoLineItemClause.setClauseCode(clauseCode);
                        stgPoLineItemClause.setClauseDesc(clauseDes);
                        stgPoLineItemClause.setTransType(transType);
                        stgPoLineItemClause.setReleaseNum((long) queryResults[6]);
                        stgPoLineItemClause.setShipmentNum((long) queryResults[8]);
                        stgPoLineItemClause.setHostLastImportDate(dateUtils.getDateTime());
                        stgPoLineItemClause.setHostMrpType(agentInfo.getMrpType());
                        stgPoLineItemClause.setHostLastModifiedDate((Date) queryResults[0]);
                        stgPoLineItemClause.setHostOrganization((String) queryResults[2]);

                        response = stgPoLineDAO.savePoLineItemClasue(stgPoLineItemClause, true, logId, agentInfo);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }

            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed PoLineItemClause");

        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processAgentPoLine Exception: " + e.getMessage());
        }
        return response;
    }
    
    public Boolean processAgentRouting(AgentInfoDTO agentInfo, long logId)
            throws  Exception {
        Boolean response = false;
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Routing");
            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
            
            if (agentOptions.organizationID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Routing filter 'Organization ID' is empty");
                return false;
            }

            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "ROUTING");
            lastRan = hostDateObj.getDateModified();

            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_ROUTING_V ");
            sql.append("where upper(ORGANIZATION_ID) in :orgIds or upper(ORGANIZATION_ID) in :operatingUnits ");
            if (!isNull(lastRan)) {
                sql.append("and (LAST_UPDATE_DATE > :lastRan) ");
            }

            Date hostRecordDate = null;
            Date currentDate = null;
            
            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryORA)) {
                //Session session = HostConnectionUtils.getHostSession();
                Session session = sessionFactoryORA.openSession();
                try {
                    StringBuilder deletionCheckSql = new StringBuilder(1024);
                    deletionCheckSql.append("SELECT count(*) FROM user_views WHERE view_name = TIPQA_ROUTING_DV");
                    SQLQuery deletionCheckQuery = session.createSQLQuery(deletionCheckSql.toString());
                    long totalViews = (long) deletionCheckQuery.uniqueResult();

                    if(totalViews > 0) {
                        sql.append(" union select * from TIPQA_ROUTING_DV");
                    }
                    
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    
                    organizationIds = getOrganizationIds(sessionFactoryORA, agentOptions.organizationID.split(";"));
                    operatingUnits = getOperatingUnits(sessionFactoryORA, agentOptions.organizationID.split(";"));

                    query.setParameter("orgIds", organizationIds);
                    query.setParameter("operatingUnits", operatingUnits);
                    
                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }

                    currentDate = lastRan;

                    List<Object[]> hostRouting = query.list();
                    for (Object[] queryResult : hostRouting) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Routing record: " + queryResult[1]);
                        
                        hostRecordDate = (Date) queryResult[0];
                        
                        StgRouting stgRouting = new StgRouting();
                        stgRouting.setTransType("A");
                        if ("I".equals((String)queryResult[2])) {
                            stgRouting.setrStatus("I");
                        } else {
                            stgRouting.setrStatus("A");
                        }
                        stgRouting.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgRouting.setHostLastModifiedDate(hostRecordDate);
                        stgRouting.setHostLastImportDate(dateUtils.getDateTime());
                        stgRouting.setHostMrpType(agentInfo.getMrpType());
                        stgRouting.setHostOrganization( (queryResult[3] != null)? queryResult[3].toString() : "");

                        stgRouting.setTypeRecord((String) queryResult[2]);
                        stgRouting.setRouteCode((String) queryResult[4]);
                        stgRouting.setRouteDesc((String) queryResult[5]);
                        stgRouting.setMrpRouteRev((String) queryResult[6]);
                        stgRouting.setStepOrder((queryResult[7] != null)? ((BigDecimal)queryResult[7]).longValue() : 0L); // default not given
                        stgRouting.setOperationCode((String) queryResult[8]);
                        stgRouting.setStepOrderDesc((String) queryResult[9]);
                        stgRouting.setDeptCode((queryResult[10] != null)? queryResult[10].toString() : "");
                        stgRouting.setRoutingSequenceId((queryResult[11] != null)? ((BigDecimal)queryResult[11]).longValue() : 1L);
                        stgRouting.setAlternate((String) queryResult[13]);

                        response = stgRoutingDAO.saveRouting(stgRouting, true, logId, agentInfo);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Routing");

            // OPERATION
            lastRan = null;
            hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "OPERATION");
            lastRan = hostDateObj.getDateModified();

            sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_OPERATION_V ");
            sql.append("where upper(ORGANIZATION_ID) in :orgIds or upper(ORGANIZATION_ID) in :operatingUnits ");
            if (!isNull(lastRan)) {
                sql.append("and (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            hostRecordDate = null;
            currentDate = null;

            if (!isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    organizationIds = getOrganizationIds(sessionFactoryORA, agentOptions.organizationID.split(";"));
                    operatingUnits = getOperatingUnits(sessionFactoryORA, agentOptions.organizationID.split(";"));
                    query.setParameter("orgIds", organizationIds);
                    query.setParameter("operatingUnits", operatingUnits);
                    
                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }
                    currentDate = lastRan;
                    List<Object[]> hostOperations = query.list();
                    for (Object[] queryResult : hostOperations) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Operation record: " + queryResult[2]);
                        
                        hostRecordDate = (Date) queryResult[0];
                        
                        StgOperation stgOperation = new StgOperation();
                        stgOperation.setTransType("A");
                        stgOperation.setrStatus("A");
                        stgOperation.setBusinessUnit(agentInfo.getBusinessUnit());

                        stgOperation.setOrganizationId((queryResult[1] != null)? ((BigDecimal)queryResult[1]).longValue() : 0L );  // default not given
                        stgOperation.setOperationCode((String) queryResult[2]);
                        stgOperation.setOperationDesc((queryResult[3] != null)? queryResult[3].toString(): "");
                        stgOperation.setDepartmentCode((String) queryResult[4]);
                        stgOperation.setDepartmentId((queryResult[5] != null)? ((BigDecimal)queryResult[5]).longValue() : 0L );  // default not given
                        stgOperation.setStandardOperationId((queryResult[6] != null)? ((BigDecimal)queryResult[6]).longValue() : 0L );
                        
                        response = stgOperationDAO.saveOperation(stgOperation, true, logId, agentInfo);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Operation");

        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processAgentRouting Exception: " + e.getMessage());
        }
        return response;
    }

}
