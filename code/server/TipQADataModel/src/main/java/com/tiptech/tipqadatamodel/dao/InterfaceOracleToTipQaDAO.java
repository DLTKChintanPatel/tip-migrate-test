// LINT_TAG 46BC205E6775EE139BEA437EAB38C810E149218F864E1ABBB41C892AAEC91B7D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GClauseCode;
import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.OracleToQAOptions;
import com.tiptech.tipqadatamodel.domain.StgAsl;
import com.tiptech.tipqadatamodel.domain.StgAslStatus;
import com.tiptech.tipqadatamodel.domain.StgBomLower;
import com.tiptech.tipqadatamodel.domain.StgBomUpper;
import com.tiptech.tipqadatamodel.domain.StgClauseCode;
import com.tiptech.tipqadatamodel.domain.StgCommCode;
import com.tiptech.tipqadatamodel.domain.StgCustomer;
import com.tiptech.tipqadatamodel.domain.StgCustomerSiteContacts;
import com.tiptech.tipqadatamodel.domain.StgCustomerSites;
import com.tiptech.tipqadatamodel.domain.StgItemMaster;
import com.tiptech.tipqadatamodel.domain.StgLocationCodes;
import com.tiptech.tipqadatamodel.domain.StgOperation;
import com.tiptech.tipqadatamodel.domain.StgPoDistributions;
import com.tiptech.tipqadatamodel.domain.StgPoLineItem;
import com.tiptech.tipqadatamodel.domain.StgPoLineItemClause;
import com.tiptech.tipqadatamodel.domain.StgProject;
import com.tiptech.tipqadatamodel.domain.StgReceiver;
import com.tiptech.tipqadatamodel.domain.StgRepairOrder;
import com.tiptech.tipqadatamodel.domain.StgRouting;
import com.tiptech.tipqadatamodel.domain.StgSerialNum;
import com.tiptech.tipqadatamodel.domain.StgVendor;
import com.tiptech.tipqadatamodel.domain.StgVendorSites;
import com.tiptech.tipqadatamodel.domain.StgWorkOrder;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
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

import java.math.BigDecimal;
import java.sql.Blob;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.*;

import static java.util.Objects.isNull;
import org.hibernate.query.NativeQuery;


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
    private StgBomDAO stgBomDAO;


    @Autowired
    private StgCommCodeDAO stgCommCodeDAO;

    @Autowired
    private StgItemMasterDAO stgItemMasterDAO;

    @Autowired
    private StgProjectDAO stgProjectDAO;
    
    @Autowired
    private StgRepairOrderDAO stgRepairOrderDAO;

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
    private StgAslStatusDAO stgAslStatusDAO;

    @Autowired
    private StgLocationCodesDAO stgLocationCodesDAO;


    @Autowired
    private StgReceiverDAO stgReceiverDAO;

    @Autowired
    private StgSerialNumDAO stgSerialNumDAO;

    @Autowired
    private  StgPoDistributionsDAO stgPoDistributionsDAO;


    @PostConstruct
    public void getOracleEBSConnection() throws SQLException {

        List<InterfaceProfileToBuDTO> interfaceProfiles = interfaceDAO.getInterfaceProfilesByMrp(MRP_TYPE.ORACLE);

        for (InterfaceProfileToBuDTO interfaceProfile : interfaceProfiles) {
            if (!HostConnectionUtils.generateConnectionFactories(interfaceProfile)) {
                logger.error("Error generating connection factory for " + interfaceProfile.getSchemaName());
            }
        }
    }

    public Boolean isViewPresent(SessionFactory sessionFactoryORA, String viewName) {
        Session session = sessionFactoryORA.openSession();

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT * FROM user_views ");
        sql.append("WHERE view_name = :viewName ");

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

    public Boolean processAgentBom(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;
        StgBomUpper lastStgUpperProcessed = new StgBomUpper();

        try {
            List<AgentLogDTO> logs = new ArrayList<>();
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Bom");
            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;

            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "BOM");
            lastRan = hostDateObj.getDateModified();


            if (agentOptions.attachmentOrganization == null || agentOptions.attachmentOrganization.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "BOM filter 'Attachment Organization Codes' is empty");
                return false;
            }

            Date currentDate = null;

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {

                    Boolean isMainViewPresent = isViewPresent(sessionFactoryORA, "TIPQA_MBOM_V");
                    Boolean isDeletionViewPresent = isViewPresent(sessionFactoryORA, "TIPQA_MBOM_DV");

                    Boolean isRedesViewPresent = false;
                    Boolean isRedesDeletionViewPresent = false;

                    if (agentOptions.explodeBOM) {
                        isRedesViewPresent = isViewPresent(sessionFactoryORA, "TIPQA_MBOM_RDES_V");
                        isRedesDeletionViewPresent = isViewPresent(sessionFactoryORA, "TIPQA_MBOM_RDES_DV");
                    }

                    if (!isMainViewPresent || (agentOptions.explodeBOM && !isRedesViewPresent)) {
                        String viewName = !isMainViewPresent ? "TIPQA_MBOM_V" : "TIPQA_MBOM_RDES_V";
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "BOM View: " + viewName + " is missing");
                        session.close();
                        return false;
                    }

                    if (!isDeletionViewPresent || (agentOptions.explodeBOM && !isRedesDeletionViewPresent)) {
                        String viewName = isDeletionViewPresent ? "TIPQA_MBOM_DV" : "TIPQA_MBOM_RDES_DV";
                        logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING.getValue(), "BOM Deletion View: " + viewName + " is missing"));
                    }

                    StringBuilder sql = new StringBuilder(1024);
                    sql.append("SELECT * FROM ( ");

                    sql.append(" SELECT * from TIPQA_MBOM_V ");
                    sql.append(" WHERE ORGANIZATION_ID IN (:orgIds) ");
                    sql = appendLastRun(sql, lastRan);

                    if (isDeletionViewPresent) {
                        sql.append(" UNION SELECT * from TIPQA_MBOM_DV ");
                        sql.append(" WHERE ORGANIZATION_ID IN (:orgIds) ");
                        sql = appendLastRun(sql, lastRan);

                    }

                    if (agentOptions.explodeBOM) {
                        sql.append(" UNION SELECT * from TIPQA_MBOM_RDES_V ");
                        sql.append(" WHERE ORGANIZATION_ID IN (:orgIds) ");
                        sql = appendLastRun(sql, lastRan);

                        if (isRedesDeletionViewPresent) {
                            sql.append(" UNION SELECT * from TIPQA_MBOM_RDES_DV ");
                            sql.append(" WHERE ORGANIZATION_ID IN (:orgIds) ");
                            sql = appendLastRun(sql, lastRan);
                        }
                    }
                    sql.append(" ) ORDER BY UL_PART_NUMBER, UL_PART_REV, WORK_ORDER, BOM_CONFIG_ID, TYPE_RECORD, TRANS_TYPE ");

                    Date hostRecordDate = null;

                    List<String> orgIds = getOrganizationIds(sessionFactoryORA, agentOptions.organizationID.split(";"));

                    SQLQuery query = session.createSQLQuery(sql.toString());

                    query.setParameterList("orgIds", orgIds);

                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }

                    currentDate = lastRan;

                    List<Object[]> hostBomList = query.list();
                    for (Object[] queryResult : hostBomList) {

                        hostRecordDate = (Date) queryResult[0];
                        String transType = queryResult[1] == null ? null: queryResult[1].toString();
                        String typeRecord = queryResult[2].toString();

                        StgBomUpper stgBomUpper = stgBomDAO.getStgBomUpper(queryResult, agentInfo);
                        stgBomUpper.setTransType(transType);
                        stgBomUpper.setHostLastModifiedDate(hostRecordDate);

                        logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG.getValue(), "Bom record: " + stgBomUpper.getUlPartNumber()));

                        Boolean shouldInsertUpper = ("BILL".equals(typeRecord) && "D".equals(transType)) || ("COMP".equals(typeRecord) && "A".equals(transType));

                        Boolean isAlreadyInserted = Objects.equals(stgBomUpper.getUlPartNumber(), lastStgUpperProcessed.getUlPartNumber())
                                && Objects.equals(stgBomUpper.getUlPartRev(), lastStgUpperProcessed.getUlPartRev())
                                && Objects.equals(stgBomUpper.getWorkOrder(), lastStgUpperProcessed.getWorkOrder())
                                && Objects.equals(stgBomUpper.getBomConfigId(), lastStgUpperProcessed.getBomConfigId());


                        if (shouldInsertUpper && !isAlreadyInserted) {
                            response = stgBomDAO.saveBomUpper(stgBomUpper, true, logId, agentInfo, logs);
                            lastStgUpperProcessed = stgBomUpper;
                        }


                        StgBomLower stgBomLower = stgBomDAO.getStgBomLower(queryResult, agentInfo);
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
                }
            }
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Bom");
        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processAgentBom Exception: " + e.getMessage());
        }
        return response;
    }

    public Boolean processAgentCommodity(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;

        try {
            List<AgentLogDTO> logs = new ArrayList<>();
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
                        logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL.getValue(), "Commodity record: " + commRefNum));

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
            agentLog.pushAgentLog(logs, true);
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
            List<AgentLogDTO> logs = new ArrayList<>();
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
                        logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL.getValue(), "ItemMaster record: " + partNumber));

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

            agentLog.pushAgentLog(logs, true);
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
            List<AgentLogDTO> logs = new ArrayList<>();
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order");
            //OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;


            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WORK_ORDER");
            lastRan = hostDateObj.getDateModified();

            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_WORK_ORDER_V ");

            //@TODO SET FILTER
            //@TODO UPDATE FILTER AFTER REQUIREMENTS IS CLARIFIED
            sql.append("where upper(WORK_ORDER) = :workOrder ");
            if (!isNull(lastRan)) {
                sql.append("and (LAST_UPDATE_DATE > :lastRan or LAST_UPDATE_DATE_SETS > :lastRan)");
            }

            Date hostRecordDate = null;
            Date currentDate = null;

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    //@TODO UPDATE FILTER AFTER REQUIREMENTS IS CLARIFIED
                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }

                    currentDate = lastRan;

                    List<Object[]> hostWorkOrders = query.list();
                    for (Object[] queryResult : hostWorkOrders) {
                        hostRecordDate = (Date) queryResult[0];
                        StgWorkOrder stgWorkOrder = new StgWorkOrder();
                        stgWorkOrder.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgWorkOrder.setHostLastImportDate(dateUtils.getDateTime());
                        stgWorkOrder.setHostMrpType(agentInfo.getMrpType());
                        stgWorkOrder.setHostOrganization((String) queryResult[1]);
                        stgWorkOrder.setWorkOrder((String) queryResult[3]);
                        stgWorkOrder.setOrderQty((Long) queryResult[5]);
                        stgWorkOrder.setProject((String) queryResult[9]);
                        stgWorkOrder.setPartNumber((String) queryResult[10]);
                        stgWorkOrder.setPlanner((String) queryResult[11]);
                        stgWorkOrder.setPartRevision((String) queryResult[12]);
                        stgWorkOrder.setWorkOrderType((String) queryResult[13]);
                        stgWorkOrder.setWorkOrderStatus((String) queryResult[14]);
                        stgWorkOrder.setAcctClassCode((String) queryResult[15]);
                        stgWorkOrder.setWarehouse((String) queryResult[16]);

                        logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL.getValue(), "WorkOrder record: " + stgWorkOrder.getWorkOrder()));

                        response = stgWorkOrderDAO.saveWorkOrder(stgWorkOrder, true, logId, agentInfo, logs);

                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
                agentLog.pushAgentLog(logs, true);
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order");
            }
        } catch (Exception ex) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processAgentWorkOrder Exception: " + ex.getMessage());
        }

//
        return response;
    }

    public Boolean processAgentASL(AgentInfoDTO agentInfo, long logId) throws Exception {
        boolean isHostASLEnabled;
        boolean isSuccessful = false;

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
        try {
            List<AgentLogDTO> logs = new ArrayList<>();
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ASL STATUS");
            isHostASLEnabled = "T".equals(
                    businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit()).
                            getHostOrganizationAslEnabled()
            );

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
                            logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL.getValue(), "ASL Record: " + asl.getSiteCode() + asl.getCommodityCode() + asl.getPartNumber() + asl.getSupplierNumber()));
//                        asl.setSupplierStatus((String) queryResult[10]);
//                        VENDOR_NUMBER
                            asl.setSupplierNumber(String.valueOf(queryResult[11]));
//                        SITE_CODE
                            asl.setSiteCode(String.valueOf(queryResult[12]));
//                        PART_NUMBER
                            asl.setPartNumber((String.valueOf(queryResult[13])));
//                    Get the COMMODITY = CATEGORY from the view below:
                            asl.setCommodityCode(category);

                            isSuccessful = stgAslDAO.saveASL(asl, true, logId, agentInfo, logs);

                            if (hostRecordDate.after(currentDate)) {
                                currentDate = hostRecordDate;
                            }

//                        i++;
//                        if (0 == i % 5) {
//                            session1.flush();
//                            session1.clear();
//                        }
                        }
                    } catch (Exception e) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Error in ASL STATUS: " + e.getMessage());
                    }
                } catch (Exception e) {
                    agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Error in ASL STATUS: " + e.getMessage());
                } finally {

                    interfaceDAO.setAgentHostTableDate(hostDate, currentDate, lastRan);
                    session.close();
                    processAgentASLStatus(agentInfo, logId);

                }
                agentLog.pushAgentLog(logs, true);
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed ASL STATUS");

            }
        } catch (Exception ex) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Error in ASL STATUS: " + ex.getMessage());
        }
        return isSuccessful;

    }

    public Boolean processAgentASLStatus(AgentInfoDTO agentInfo, long logId) throws Exception {
        Date lastRan = null;
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "ASL_STATUS");
        lastRan = hostDateObj.getDateModified();

        List<AgentLogDTO> logs = new ArrayList<>();
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ASL_STATUS");

        StringBuilder sql = new StringBuilder(1024);
        sql.append(" SELECT STATUS_ID, \n" +
            "       STATUS_CODE, \n" +
            "       STATUS, \n" +
            "       STATUS_DESC, \n" +
            "       LAST_UPDATE_DATE, \n" +
            "       R_STATUS \n" +
            " FROM   TIPWEB.TIPQA_ASL_STATUSES_V ");
        if (!isNull(lastRan)) {
            sql.append(" WHERE (LAST_UPDATE_DATE > :lastRan)");
        }

        Date currentDate = null;

        SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);
        if (sessionFactoryORA != null) {
            Session session = sessionFactoryORA.openSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            if (!isNull(lastRan)) {
                query.setParameter("lastRan", lastRan);
            } else {
                lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
            }
            currentDate = lastRan;
            try {
                List<Object[]> hostAslStatusList = query.list();
                if(!hostAslStatusList.isEmpty()) {
                    for(Object[] element: hostAslStatusList) {

                        Date hostRecordDate = (Date) element[4];
                        StgAslStatus stgAslStatus = new StgAslStatus();
                        stgAslStatus.setStatusCode(element[1] != null ? ("" + element[1]): null);
                        stgAslStatus.setSupplierStatus((String) element[2]);
                        stgAslStatus.setStatusDescription((String) element[3]);
                        stgAslStatus.setrStatus("A");
                        stgAslStatus.setTransactionType("A");
                        stgAslStatus.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgAslStatus.setHostImportedAt(dateUtils.getDateTime());
                        stgAslStatus.setHostModifiedAt(hostRecordDate);
                        stgAslStatus.setHostMrpType(agentInfo.getMrpType());
                        stgAslStatus.setHostOrganization(null);
                        logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL.getValue(), "ASL Status Record: " + stgAslStatus.getStatusCode()));
                        stgAslStatusDAO.saveASLStatus(stgAslStatus, Boolean.TRUE, logId, agentInfo, logs);
                        if(hostRecordDate!=null && currentDate.before(hostRecordDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                }
            } catch (Exception e) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processAgentASLStatus Exception: " + e.getMessage());
                session.close();
                throw e;
            } finally {
                session.close();
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
            }
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed ASL Status");
        }
        return true;
    }

    private String getVendorViewSql(String viewName, Date lastRan, GBusinessUnit gBusinessUnit, Boolean flag) {
        StringBuilder sql = new StringBuilder(1024);

        sql.append("select * from " );
        sql.append(viewName);
        sql.append(" where ( upper(ORG_ID) in :operatingUnits or  upper(ORG_ID) is NULL ) ");
        if(!isNull(lastRan)) {
            sql.append("and (LAST_UPDATE_DATE > :lastRan ) ");
        }
        if(flag) {
            if ("T".equals(gBusinessUnit.getOraPurchaseSupplierOnly())) {
                sql.append(" and (PURCHASING_SITE_FLAG = 'Y') ");
            }
            if ("T".equals(gBusinessUnit.getOraVendorSupplierOnly())) {
                sql.append(" and (V_TYPE = 'VENDOR')");
            }
        }
        return sql.toString();
    }

    public Boolean processAgentVendor(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;
        GBusinessUnit gBusinessUnit =  businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());

        try {
            List<AgentLogDTO> logs = new ArrayList<>();
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Vendor");
            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "VENDOR");
            lastRan = hostDateObj.getDateModified();

            Date hostRecordDate = null;
            Date currentDate = null;

            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery( getVendorViewSql("TIPQA_VENDOR_V", lastRan, gBusinessUnit,true ));
                    operatingUnits = getOperatingUnits(sessionFactoryORA ,agentOptions.attachmentOrganization.split(";"));
                    query.setParameterList("operatingUnits" ,operatingUnits);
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

                        Date endDateActive = (Date) queryResult[7];

                        logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL.getValue(), "Vendor record: " + vNumber));
                        StgVendor stgVendor = new StgVendor();
                        stgVendor.setTransType("A");
                        stgVendor.setvNumber(vNumber);
                        stgVendor.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgVendor.setvName(vName);
                        stgVendor.setvType(vType);
                        stgVendor.setSubtierType("P");


                        if("T".equals(gBusinessUnit.getOraDeleteSupplier()) && !isNull(endDateActive) && endDateActive.compareTo(new Date()) <=0 ) {
                            stgVendor.setrStatus("I");
                        }
                        else {
                            stgVendor.setrStatus("A");
                        }

                        stgVendor.setHostLastModifiedDate(hostRecordDate);
                        stgVendor.setHostLastImportDate(dateUtils.getDateTime());
                        stgVendor.setHostMrpType(agentInfo.getMrpType());
                        stgVendor.setHostOrganization(queryResult[0].toString());


                        response = stgVendorDAO.saveVendor(stgVendor, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Vendor");


            lastRan = null;
            hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "VENDOR_SITE");
            lastRan = hostDateObj.getDateModified();
            hostRecordDate = null;
            currentDate = null;
            logs = new ArrayList<>();
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Vendor Sites");

            if (!isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(getVendorViewSql("TIPQA_VENDOR_SITES_V", lastRan, gBusinessUnit, true));
                    operatingUnits = getOperatingUnits(sessionFactoryORA ,agentOptions.attachmentOrganization.split(";"));
                    query.setParameterList("operatingUnits" ,operatingUnits);

                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }
                    currentDate = lastRan;
                    List<Object[]> hostVendorSites = query.list();
                    for (Object[] queryResult : hostVendorSites) {
                        hostRecordDate = (Date) queryResult[2];
                        Date endDateActive= (Date) queryResult[20];
                        StgVendorSites vendorSites = new StgVendorSites();
                        BigDecimal vendorSiteId = (BigDecimal) queryResult[5];
                        vendorSites.setTransType("A");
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
                        vendorSites.setHostSiteId(vendorSiteId.toString());

                        vendorSites.setBusinessUnit(agentInfo.getBusinessUnit());
                        vendorSites.setTransType("A");

                        logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL.getValue(), "Vendor Site Record: " + vendorSiteId));

                        if("T".equals(gBusinessUnit.getOraDeleteSupplier()) && !isNull(endDateActive) && endDateActive.compareTo(new Date()) <=0 ) {
                            vendorSites.setrStatus("I");
                        }
                        else {
                            vendorSites.setrStatus("A");
                        }
                        response = stgVendorDAO.saveVendorSites(vendorSites, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }

            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Vendor Sites");

            lastRan = null;
            hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "VENDOR_SITE_CONTACT");
            lastRan = hostDateObj.getDateModified();

            hostRecordDate = null;
            currentDate = null;
            logs = new ArrayList<>();

            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Vendor Site Contracts");

            if(!isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(getVendorViewSql("TIPQA_VENDOR_CONTACTS_V", lastRan, gBusinessUnit, false));
                    operatingUnits = getOperatingUnits(sessionFactoryORA ,agentOptions.attachmentOrganization.split(";"));
                    query.setParameterList("operatingUnits" ,operatingUnits);

                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }
                    currentDate = lastRan;
                    List<Object[]> hostVendorSitesContacts = query.list();
                    for(Object[] queryResult : hostVendorSitesContacts) {
                        hostRecordDate = (Date) queryResult[8];
                        BigDecimal vendorSiteId = (BigDecimal) queryResult[0];
                        String vNumber = (String) queryResult[2];
                        String siteCode = (String) queryResult[3];

                        StgVendorSites vendorSites = stgVendorDAO.getVendorSite(vNumber, siteCode, vendorSiteId.toString());
                        if(isNull(vendorSites)) {
                            continue;
                        }
                        String contactName = isNull(queryResult[4]) ? null : queryResult[4].toString();
                        String contactPhone = isNull(queryResult[5]) ? null : queryResult[5].toString();
                        String contactEmail = isNull(queryResult[6]) ? null : queryResult[6].toString();
                        logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL.getValue(), "Vendor Site Contract Record: " + vendorSites.getVendorSitesId() + " Name: " + contactName));
                        vendorSites.setContact1(contactName);
                        vendorSites.setContact2(contactName);
                        vendorSites.setContact1Phone(contactPhone);
                        vendorSites.setContact2Phone(contactPhone);
                        vendorSites.setContact1Email(contactEmail);
                        vendorSites.setContact2Email(contactEmail);

                        response = stgVendorDAO.saveVendorSites(vendorSites, false,logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }

            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Vendor Site Contract");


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
            List<AgentLogDTO> logs = new ArrayList<>();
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
                        logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL.getValue(), "Project record: " + (String)queryResult[3] + "; Task: " + (String)queryResult[7]));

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
            agentLog.pushAgentLog(logs, true);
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
            List<AgentLogDTO> logs = new ArrayList<>();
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
                        logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL.getValue(), "Customer record: " + queryResult[1]));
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

                        response = stgCustomerDAO.saveCustomer(stgCustomer, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Customers");

            // CUSTOMER SITES
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Customer Sites");
            logs = new ArrayList<>();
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
                        logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL.getValue(), "Customer Sites record: " + queryResult[2]));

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

                        response = stgCustomerDAO.saveCustomerSites(stgCustomerSites, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Customer Sites");

            // CUSTOMER SITE CONTACTS
            logs = new ArrayList<>();
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Customer Site Contract");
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
                        logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL.getValue(), "Customer Site Contacts record: " + stgCustomerSiteContacts.getCustomerNumber() + " Host Contract: " + stgCustomerSiteContacts.getHostContactId()));

                        if (viewPhoneType.equals(agentOptions.custSiteContactPhoneType)) {
                            stgCustomerSiteContacts.setPhoneNumber((String) queryResult[11]);
                        } else if (viewPhoneType.equals(agentOptions.custSiteContactFaxType)) {
                            stgCustomerSiteContacts.setFaxNumber((String) queryResult[11]);
                        }

                        response = stgCustomerDAO.saveCustomerSiteContacts(stgCustomerSiteContacts, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Customer Site Contacts");
        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processAgentCustomerSite Exception: " + e.getMessage());
        }
        return response;
    }

    private String  concatObject(Object text1, Object text2 ){
        if(isNull(text1) && isNull(text2)) {
            return  null;
        }
        if(isNull(text1)) {
            return  text2.toString();
        }
        if(isNull(text2)){
            return  text1.toString();
        }
        return  text1.toString() + " " + text2.toString();
    }

    private String getPoLineAttachmentSql(String viewName,  OracleToQAOptions agentOptions, Date lastRan) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select * from ");
        sql.append(viewName);
        sql.append(" where upper(USAGE_TYPE) in ( :categorySetName ) ");
        sql.append("and ( upper(ORG_ID) in ( :orgIds ) or upper(ORG_ID) in ( :operatingUnits ) ) ");
        if (!isNull(lastRan)) {
            sql.append("and (LAST_UPDATE_DATE > :lastRan) ");
        }
        if (!agentOptions.attachmentCategories.isEmpty()) {
            sql.append("and upper(ATTACHMENT_CATEGORY) in ( :attachmentCategory ) ");
        }
        if (!agentOptions.attachmentTitleFilter.isEmpty()) {
            sql.append("and upper(ATTACHMENT_TITLE) like %:attachmentTitle% ");
        }
        return  sql.toString();

    }

    public Boolean processAgentPoLine(AgentInfoDTO agentInfo, long logId)
            throws Exception {

        Boolean response = false;
        try {
            List<AgentLogDTO> logs = new ArrayList<>();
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
            sql.append("where upper(USAGE_TYPE) in ( :categorySetName ) ");
            sql.append("and ( upper(ORGANIZATION_ID) in ( :orgIds ) or upper(ORGANIZATION_ID) in ( :operatingUnits ) ) ");
            if (!isNull(lastRan)) {
                sql.append("and (LAST_UPDATE_DATE > :lastRan) ");
            }
            if (!agentOptions.attachmentCategories.isEmpty()) {
                sql.append("and upper(ATTACHMENT_CATEGORY) in ( :attachmentCategory ) ");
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
                        List<String> categorySetName = new ArrayList<>();
                        categorySetName.add("S");
                        query.setParameterList("categorySetName",categorySetName);
                    }
                    if(!isNull(agentOptions.attachmentOrganization)) {
                        organizationIds = getOrganizationIds(sessionFactoryORA,agentOptions.attachmentOrganization.split((";")));
                        operatingUnits = getOperatingUnits(sessionFactoryORA, agentOptions.attachmentOrganization.split(";"));
                    }
                    else{
                        organizationIds = getOrganizationIds(sessionFactoryORA, agentOptions.organizationID.split(";"));
                        operatingUnits = getOperatingUnits(sessionFactoryORA, agentOptions.organizationID.split(";"));
                    }
                    query.setParameterList("orgIds", organizationIds);
                    query.setParameterList("operatingUnits", operatingUnits);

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
                        stgClauseCode.setClauseCode(queryResult[1].toString());
                        logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL.getValue(), "Clause Code record: " + stgClauseCode.getClauseCode()));
                        String clauseCodeDes =   concatObject(queryResult[6] ,  queryResult[7]) ;
                        stgClauseCode.setClauseDesc(clauseCodeDes);
                        stgClauseCode.setAttachmentFileName((String) queryResult[8]);
                        stgClauseCode.setFileAttachment((Blob) queryResult[9]);
                        stgClauseCode.setTransType("A");
                        stgClauseCode.setrStatus("A");
                        stgClauseCode.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgClauseCode.setHostLastImportDate(dateUtils.getDateTime());
                        hostRecordDate = (Date) queryResult[0];
                        stgClauseCode.setHostLastModifiedDate(hostRecordDate);  //or hostRecordDateSets
                        stgClauseCode.setHostOrganization( queryResult[16].toString());

                        stgClauseCode.setHostMrpType(agentInfo.getMrpType());

                        response = stgPoLineDAO.saveClauseCode(stgClauseCode, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Po Line");

            logs = new ArrayList<>();
            lastRan = null;
            hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "PURCHASE_ORDER");
            lastRan = hostDateObj.getDateModified();
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Po Line Item");


            sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_PO_LINE_ITEM_V ");

            sql.append("where upper(SHIP_TO_ORGANIZATION_ID) in ( :orgIds ) " );
            if (!isNull(lastRan)) {
                sql.append("and (LAST_UPDATE_DATE > :lastRan) ");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }


            hostRecordDate = null;
//            //Date hostRecordDateSets = null;
            currentDate = null;
            if (!isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    organizationIds = getOrganizationIds(sessionFactoryORA, agentOptions.organizationID.split(";"));
                    query.setParameterList("orgIds", organizationIds);
                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }
                    currentDate = lastRan;

                    List<Object[]> poLines = query.list();
                    for (Object[] queryResult : poLines) {
                        String poNumber = (String) queryResult[3];
                        logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL.getValue(), "Po Line Item record: " + poNumber));
                        StgPoLineItem stgPoLineItem = new StgPoLineItem();
                        String poLineStatus = queryResult[18].toString();
                        String orgId =  queryResult[1].toString();
                        BigDecimal poLine = (BigDecimal) queryResult[5];

                        if ("V".equals(poLineStatus)) {
                            stgPoLineItem.setrStatus("I");
                        } else {
                            stgPoLineItem.setrStatus("A");
                        }
                        if(!isNull(agentOptions.activateAttachments) && agentOptions.activateAttachments ) {
                            StringBuilder sqlQuery = new StringBuilder(1204);
                            sqlQuery.append("select * from TIPQA_PO_ATTACHMENTS_V ");
                            sqlQuery.append("where (SECURITY_TYPE <> 1 or (SECURITY_TYPE = 1 and SECURITY_ID = :ORG_ID)) ");
                            sqlQuery.append("and DATA_TYPE_DEF <> 'FILE') ");
                            sqlQuery.append("and ((PO_LEVEL in ('PO_HEADERS','PO_HEAD') and PO_NUMBER = :PO_NUMBER) ");
                            sqlQuery.append("or (PO_LEVEL in ('PO_LINES', 'MTL_SYSTEM_ITEMS') and PO_NUMBER = :PO_NUMBER and PO_LINE = :PO_LINE)) ");
                            if (!agentOptions.attachmentCategories.isEmpty()) {
                                sqlQuery.append("and (ATTACHMENT_CATEGORY in ( :agentCategories) ) ");
                            }
                            if (!agentOptions.attachmentTitleFilter.isEmpty()) {
                                sqlQuery.append("and (ATTACHMENT_TITLE like %:agentFilter%) ");
                            }

                            if (!agentOptions.attachmentUsageType.isEmpty()) {
                                sqlQuery.append("and (USAGE_TYPE in ( :attachmentUsageType )  ) ");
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
                            stgPoLineItem.setPurchaseText(text);

                        }

                        hostRecordDate = (Date) queryResult[0];

                        stgPoLineItem.setHostLastModifiedDate(hostRecordDate);
                        stgPoLineItem.setHostOrganization(orgId);

                        BigDecimal releaseNum =(BigDecimal) queryResult[4];
                        BigDecimal shipmentNum =(BigDecimal)  queryResult[6];
                        BigDecimal shiptmentQty =(BigDecimal)   queryResult[7];


                        stgPoLineItem.setPoNumber(poNumber);
                        stgPoLineItem.setReleaseNum( releaseNum.longValue() );
                        stgPoLineItem.setPoLine(poLine.longValue());
                        stgPoLineItem.setShipmentNum(shipmentNum.longValue());
                        stgPoLineItem.setShipmentQty( isNull(shiptmentQty) ? null : shiptmentQty.longValue());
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
                        response = stgPoLineDAO.savePoLine(stgPoLineItem, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Po Line Item");

            logs = new ArrayList<>();
            lastRan = null;
            hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "PO_LINE_CLAUSE");
            lastRan = hostDateObj.getDateModified();
            hostRecordDate = null;
            currentDate = null;
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started PoLineItemClause");

            if (!isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {
                    StringBuilder deletionCheckSql = new StringBuilder(1024);
                    deletionCheckSql.append("SELECT count(*) FROM user_views WHERE view_name = 'TIPQA_PO_ATTACHMENTS_DV'");
                    SQLQuery deletionCheckQuery = session.createSQLQuery(deletionCheckSql.toString());
                    BigDecimal totalViews = (BigDecimal) deletionCheckQuery.uniqueResult();

                    String attachmentSql = getPoLineAttachmentSql("TIPQA_PO_ATTACHMENTS_V", agentOptions, lastRan);

                    if (totalViews.longValue() > 0) {
                        attachmentSql += " union all "+ getPoLineAttachmentSql("TIPQA_PO_ATTACHMENTS_DV", agentOptions, lastRan);

                    }

                    SQLQuery query = session.createSQLQuery(attachmentSql);
                    if(!isNull(agentOptions.activateAttachments) &&  !isNull(agentOptions.attachmentUsageType) && !agentOptions.attachmentUsageType.isEmpty()) {
                        query.setParameter("categorySetName", agentOptions.attachmentUsageType);
                    } else {
                        List<String> categorySetName = new ArrayList<>();
                        categorySetName.add("S");
                        query.setParameterList("categorySetName",categorySetName);
                    }
                    if(!isNull(agentOptions.attachmentOrganization)) {
                        organizationIds = getOrganizationIds(sessionFactoryORA,agentOptions.attachmentOrganization.split((";")));
                        operatingUnits = getOperatingUnits(sessionFactoryORA, agentOptions.attachmentOrganization.split(";"));
                    }
                    else{
                        organizationIds = getOrganizationIds(sessionFactoryORA, agentOptions.organizationID.split(";"));
                        operatingUnits = getOperatingUnits(sessionFactoryORA, agentOptions.organizationID.split(";"));
                    }
                    query.setParameterList("orgIds", organizationIds);
                    query.setParameterList("operatingUnits", operatingUnits);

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

                    for (Object[] queryResults : hostQualityClause) {
                        String clauseCode = queryResults[10].toString();

                        GClauseCode gClauseCode = stgPoLineDAO.getClauseCode(agentInfo.getBusinessUnit(), clauseCode);
                        if(isNull(gClauseCode)) {
                            logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR.getValue(), "GClauseCode does not exist for : "  + clauseCode));
                            continue;
                        }


                        String clauseDes = concatObject (  queryResults[23] , queryResults[22]);
                        String transType = queryResults[1].toString();
                        logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL.getValue(), "Po Line Item Clause record: " + clauseCode));

                        StgPoLineItemClause stgPoLineItemClause = new StgPoLineItemClause();
                        if ("I".equals(transType)) {
                            stgPoLineItemClause.setrStatus("I");
                        }
                        else {
                            stgPoLineItemClause.setrStatus("A");
                        }

                        BigDecimal poLine = (BigDecimal) queryResults[7];
                        BigDecimal releaseNum = (BigDecimal) queryResults[6];
                        BigDecimal shipmentNum = (BigDecimal) queryResults[8];
                        hostRecordDate =  (Date) queryResults[0];

                        stgPoLineItemClause.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgPoLineItemClause.setPoNumber(queryResults[3].toString());
                        stgPoLineItemClause.setPoLine(poLine.longValue());
                        stgPoLineItemClause.setClauseCode(clauseCode);
                        stgPoLineItemClause.setClauseDesc(clauseDes);
                        stgPoLineItemClause.setTransType(transType);
                        stgPoLineItemClause.setReleaseNum(releaseNum.longValue());
                        stgPoLineItemClause.setShipmentNum(shipmentNum.longValue());
                        stgPoLineItemClause.setHostLastImportDate(dateUtils.getDateTime());
                        stgPoLineItemClause.setHostMrpType(agentInfo.getMrpType());
                        stgPoLineItemClause.setHostLastModifiedDate(hostRecordDate);
                        stgPoLineItemClause.setHostOrganization( queryResults[2].toString());

                        response = stgPoLineDAO.savePoLineItemClasue(stgPoLineItemClause, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }
            agentLog.pushAgentLog(logs, true);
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
            List<AgentLogDTO> logs = new ArrayList<>();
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
            sql.append("where ( upper(ORGANIZATION_ID) in (:orgIds) or upper(ORGANIZATION_ID) in (:operatingUnits) ) ");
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
                    deletionCheckSql.append("SELECT count(*) FROM user_views WHERE view_name = 'TIPQA_ROUTING_DV' ");
                    SQLQuery deletionCheckQuery = session.createSQLQuery(deletionCheckSql.toString());
                    BigDecimal totalViews = (BigDecimal) deletionCheckQuery.uniqueResult();

                    if(totalViews.longValue() > 0) {
                        sql.append(" union all select * from TIPQA_ROUTING_DV");
                    }
                    
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    
                    organizationIds = getOrganizationIds(sessionFactoryORA, agentOptions.organizationID.split(";"));
                    operatingUnits = getOperatingUnits(sessionFactoryORA, agentOptions.organizationID.split(";"));

                    query.setParameterList("orgIds", organizationIds);
                    query.setParameterList("operatingUnits", operatingUnits);
                    
                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }

                    currentDate = lastRan;

                    List<Object[]> hostRouting = query.list();
                    for (Object[] queryResult : hostRouting) {
                        logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL.getValue(), "Routing record: " + queryResult[1]));
                        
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
                        stgRouting.setSupersedePrev("F");
                        stgRouting.setLaunchExternalType("N");
                        stgRouting.setAltOperation("F");
                        stgRouting.setRouteReleased("F");
                        stgRouting.setRouteType("S");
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
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Routing");

            // OPERATION
            logs = new ArrayList<>();
            lastRan = null;
            hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "OPERATION");
            lastRan = hostDateObj.getDateModified();
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Routing Operation");

            sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_OPERATION_V ");
            sql.append("where ( upper(ORGANIZATION_ID) in ( :orgIds ) or upper(ORGANIZATION_ID) in ( :operatingUnits) ) ");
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
                    query.setParameterList("orgIds", organizationIds);
                    query.setParameterList("operatingUnits", operatingUnits);
                    
                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }
                    currentDate = lastRan;
                    List<Object[]> hostOperations = query.list();
                    for (Object[] queryResult : hostOperations) {
                        logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL.getValue(), "Operation record: " + (String) queryResult[2]));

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
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Operation");

        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processAgentRouting Exception: " + e.getMessage());
        }
        return response;
    }
    
    public Boolean processAgentRepairOrder(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;

        try {
            List<AgentLogDTO> logs = new ArrayList<>();
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started RepairOrder");            
            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;


            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "REPAIR_ORDER");
            lastRan = hostDateObj.getDateModified();

            StringBuilder sql = new StringBuilder(1024); 
            sql.append("select * from TIPQA_REPAIR_ORDER_V ");
            
            if (!isNull(lastRan)) {
                sql.append("where (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }
            
            if(!agentOptions.repairTypes.isEmpty()) {
                if(!isNull(lastRan)){
                    sql.append(" and upper(REQUEST_TYPE) = :repairTypes");
                }
                else{
                    sql.append(" where upper(REQUEST_TYPE) in :repairTypes");
                }
            }
             
            //Date hostRecordDateSets = null;
            Date currentDate = null;

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    if (!agentOptions.repairTypes.isEmpty()) {
                        query.setParameterList("repairTypes", agentOptions.repairTypes.split((";")));  //"PURCHASING"
                    }
                    
                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }

                    currentDate = lastRan;

                    List<Object[]> hostRepairOrders = query.list();
                     for (Object[] queryResult : hostRepairOrders) {

                        logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL.getValue(), "repairOrder record: " + (String) queryResult[1]));

                        Date hostRecordDate = (Date)queryResult[0];
 
                        StgRepairOrder stgRepairOrder = new StgRepairOrder();                    
                        stgRepairOrder.setRepairNumber((String)queryResult[1]);
                        stgRepairOrder.setWorkOrder((String)queryResult[4]);
                        stgRepairOrder.setPartNumber((String)queryResult[6]);
                        stgRepairOrder.setPartRevision((String)queryResult[7]);
                        stgRepairOrder.setSerialNumber((String)queryResult[8]);
                        stgRepairOrder.setProblemDescription((String)queryResult[9]);
                        stgRepairOrder.setCustomerNumber((String)queryResult[10]);
                        stgRepairOrder.setServiceRequestNumber((String)queryResult[11]);
                        stgRepairOrder.setRequestType((String)queryResult[12]);
                        stgRepairOrder.setDateCreated((Date)queryResult[13]);
                        stgRepairOrder.setDateClosed((Date)queryResult[14]);
                        stgRepairOrder.setResolveByDate((Date)queryResult[15]);
                        stgRepairOrder.setPromiseDate((Date)queryResult[16]);
                        stgRepairOrder.setQuantity(((BigDecimal)queryResult[17]).longValue());
                        stgRepairOrder.setUnitOfMeasure((String)queryResult[18]);
                        stgRepairOrder.setQuantityRcvd(((BigDecimal)queryResult[19]).longValue());
                        stgRepairOrder.setQuantityShipped(((BigDecimal)queryResult[20]).longValue());
                        stgRepairOrder.setQuantityInWip(((BigDecimal)queryResult[21]).longValue());
                        
                        stgRepairOrder.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgRepairOrder.setTransType("A");
                        stgRepairOrder.setrStatus("A");
                        stgRepairOrder.setHostLastImportDate(dateUtils.getDateTime());
                        stgRepairOrder.setHostOrganization(queryResult[2].toString());
                        stgRepairOrder.setHostMrpType(agentInfo.getMrpType());
                        stgRepairOrder.setHostLastModifiedDate(hostRecordDate);

                        response = stgRepairOrderDAO.saveRepairOrder(stgRepairOrder, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }

                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed RepairOrder");
        }
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, 
                    "InterfaceOracleToTipQaDAO.processAgentRepairOrder Exception: " + e.getMessage());
        }
        return response;
    }


    public Boolean processAgentReceiver(AgentInfoDTO agentInfo, long logId)
            throws Exception{
        Boolean response = false;
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Receiver");
            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;

            if (agentOptions.organizationID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Receiver filter 'organizationID' is empty");
                return false;
            }

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            response = processSubAgentShipmentLocation(agentInfo,sessionFactoryORA,agentOptions,logId); /// dev + testing complete
            response = processSubAgentReceiver(agentInfo,sessionFactoryORA,agentOptions,logId, false);
            response = processSubAgentReceiver(agentInfo,sessionFactoryORA,agentOptions,logId, true);

            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Receiver");

        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processAgentReceiver Exception: " + e.getMessage());

        }
        return  response;
    }

    private Boolean processSubAgentShipmentLocation(AgentInfoDTO agentInfo, SessionFactory sessionFactoryORA,
                                                    OracleToQAOptions agentOptions, long logId) throws Exception {
        Boolean response = false;
        Date lastRan = null;
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "RECEIVER_LOCATION");
        lastRan = hostDateObj.getDateModified();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select * from TIPQA_LOCATION_CODE_V ");
        sql.append("where INVENTORY_ORGANIZATION_ID  in :ORG_IDS ");
        if (!isNull(lastRan)) {
            sql.append("and (LAST_UPDATE_DATE > :lastRan) ");
        }

        Date hostRecordDate = null;
        Date currentDate = null;

        if(!isNull(sessionFactoryORA)) {
            List<AgentLogDTO> logs = new ArrayList<>();
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Sub Agent Shipment Location");
            Session session = sessionFactoryORA.openSession();
            try {
                SQLQuery query = session.createSQLQuery(sql.toString());
                List<String> orgIds = getOrganizationIds(sessionFactoryORA, agentOptions.organizationID.split(";"));
                query.setParameterList("ORG_IDS", orgIds);
                if (!isNull(lastRan)) {
                    query.setParameter("lastRan", lastRan);
                } else {
                    lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                }

                currentDate = lastRan;
                List<Object[]> hostLocationCodes = query.list();
                for(Object[] queryResult : hostLocationCodes) {
                    StgLocationCodes stgLocationCodes = new StgLocationCodes();
                    hostRecordDate = (Date) queryResult[0];
                    String hostOrganization =  queryResult[1].toString();
                    String locationCode = (String) queryResult[2];
                    String locationDesc = (String) queryResult[3];
                    BigDecimal locationId = (BigDecimal) queryResult[4];
                    logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL.getValue(), "Shipment Location Record: locationCode: " + locationCode + "; locationId" + locationId));

                    stgLocationCodes.setLocationCode(locationCode);
                    stgLocationCodes.setLocationCodeDesc(locationDesc);
                    stgLocationCodes.setLocationId(locationId.longValue());

                    stgLocationCodes.setrStatus("A");
                    stgLocationCodes.setTransType("A");
                    stgLocationCodes.setBusinessUnit(agentInfo.getBusinessUnit());
                    stgLocationCodes.setHostLastImportDate(dateUtils.getDateTime());
                    stgLocationCodes.setHostLastModifiedDate(hostRecordDate);
                    stgLocationCodes.setHostOrganization(hostOrganization);
                    stgLocationCodes.setHostMrpType(agentInfo.getMrpType());
                    stgLocationCodes.setAppliesToRi("T");

                    response = stgLocationCodesDAO.saveLocationCodes(stgLocationCodes,true,logId, agentInfo, logs);
                    if(hostRecordDate.after(currentDate)) {
                        currentDate = hostRecordDate;
                    }
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                agentLog.pushAgentLog(logs, true);
                session.close();
            }

            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Sub agent Shipment Location");
        }
        return  response;
    }

    private Boolean processSubAgentReceiver(AgentInfoDTO agentInfo, SessionFactory sessionFactoryORA,
                                            OracleToQAOptions agentOptions, long logId, Boolean isSalesOrder) throws Exception {
        Boolean response = false;
        Date lastRan = null;
        String tableName = null;
        String viewName = null;
        int salesOrderIndex = 0;
        List<AgentLogDTO> logs = new ArrayList<>();
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Sub Agent Receiver: SalesOrder: " + isSalesOrder.toString());
        if(isSalesOrder) {
            tableName = "INTERNAL_RECEIVER";
            viewName = "TIPQA_INTERNAL_RECEIVER_V";
        } else {
            tableName = "RECEIVER" ;
            viewName = "TIPQA_RECEIVER_V";
        }
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), tableName);
        lastRan = hostDateObj.getDateModified();
        StringBuilder sql = new StringBuilder(1024);

        sql.append("select * from ");
        sql.append(viewName);
        sql.append(" where ORGANIZATION_ID in :ORG_IDS ");
        if(!isNull(lastRan)) {
            sql.append("and (LAST_UPDATE_DATE > :lastRan) ");
        }
//        //@TODO REMOVE THis
        sql.append("  and TRANSACTION_TYPE = 'RECEIVE' and ROWNUM <=20 ");

        Date hostRecordDate = null;
        Date currentDate = null;
        if(!isNull(sessionFactoryORA)) {
            Session session = sessionFactoryORA.openSession();
            try {
                SQLQuery query = session.createSQLQuery(sql.toString());
                List<String> orgIds = getOrganizationIds(sessionFactoryORA, agentOptions.organizationID.split(";"));
                query.setParameterList("ORG_IDS", orgIds);
                if (!isNull(lastRan)) {
                    query.setParameter("lastRan", lastRan);
                } else {
                    lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                }
                currentDate = lastRan;
                List<Object[]> hostReceivers = query.list();
                for(Object[] queryResult : hostReceivers) {
                    StgReceiver stgReceiver = new StgReceiver();
                    stgReceiver.setrStatus("A");

                    hostRecordDate = (Date) queryResult[0];
                    if(!isSalesOrder) {
                        BigDecimal releaseNum = (BigDecimal) queryResult[6];
                        BigDecimal lineNumber = (BigDecimal) queryResult[4];
                        stgReceiver.setReleaseNum(isNull(releaseNum) ? null : releaseNum.longValue());
                        stgReceiver.setWarehouse((String) queryResult[26]);
                        BigDecimal shipmentNum = (BigDecimal) queryResult[5];
                        stgReceiver.setShipmentNum(isNull(shipmentNum) ? null : shipmentNum.longValue());
                        stgReceiver.setPoNumber((String) queryResult[3]);
                        stgReceiver.setLineNumber(isNull(lineNumber) ? null : lineNumber.longValue());
                        stgReceiver.setInspOrigin("R");
                    } else {
                        stgReceiver.setReleaseNum( Long.parseLong(queryResult[5].toString()));
                        BigDecimal orderNumber = (BigDecimal) queryResult[3];
                        BigDecimal lineNumber = (BigDecimal) queryResult[4];
                        stgReceiver.setPoNumber(orderNumber.toString());
                        stgReceiver.setLineNumber(lineNumber.longValue());
                        stgReceiver.setInspOrigin("I");
                        stgReceiver.setStepOrder(BigDecimal.ZERO.longValue());
                    }
                    stgReceiver.setReceiptNum((String) queryResult[1]);
                    String receiverNum = (String) queryResult[2];
                    if( !isNull(agentOptions.prefixReceiver) && agentOptions.prefixReceiver) {
                        receiverNum = orgIds.get(0) + "-"+receiverNum;
                    }
                    if(isSalesOrder) {
                        salesOrderIndex = 1;
                    } else {
                        salesOrderIndex = 0;
                    }
                    BigDecimal parentTransactionId = (BigDecimal) queryResult[9-salesOrderIndex];
                    stgReceiver.setParentTransactionId(isNull(parentTransactionId) ? null :  parentTransactionId.toString());
                    stgReceiver.setReceiverNum(receiverNum);
                    BigDecimal hostOrderNumber = (BigDecimal) queryResult[8 - salesOrderIndex];
                    stgReceiver.setHostOrderNumber(isNull(hostOrderNumber) ? null : hostOrderNumber.toString());

                    String hostOrganizationID =  queryResult[12 - salesOrderIndex].toString();
                    logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL.getValue(), "Sub Agent Receiver Record: Receipt Number: " + stgReceiver.getReceiptNum() + "; Receiver Number: " + stgReceiver.getReceiverNum()));
                   
                    stgReceiver.setHostOrganization(hostOrganizationID);

                    String location = null;
                    String transactionType = (String) queryResult[11-salesOrderIndex];
                    if("RECEIVE".equals(transactionType)) {
                        BigDecimal lineShipToLocationId = (BigDecimal) queryResult[15-salesOrderIndex];
                        StgLocationCodes stgLocationCodes = stgLocationCodesDAO.getLocationById(lineShipToLocationId.longValue());
                        if(isNull(stgLocationCodes)) {
                            BigDecimal headerShipToLocationId = (BigDecimal) queryResult[14-salesOrderIndex];
                            stgLocationCodes = stgLocationCodesDAO.getLocationById(headerShipToLocationId.longValue());
                            if(!isNull(stgLocationCodes)) {
                                location = stgLocationCodes.getLocationCode();
                            }
                        } else{
                            location = stgLocationCodes.getLocationCode();
                        }
                    }
                    stgReceiver.setLocation(location);
                    String partNumber = (String) queryResult[19-salesOrderIndex];
                    BigDecimal lotQty = (BigDecimal) queryResult[7-salesOrderIndex];

                    if(isNull(partNumber) && BigDecimal.ZERO.compareTo(lotQty) == -1) {
                        partNumber = agentOptions.substitutePartNumber;
                        logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING.getValue(),
                                "Receiver came with NULL Part Number, replaced with "+partNumber));
                    }
                    stgReceiver.setPartNumber(partNumber);
                    String commRefNum = null;
                    if("RECEIVE".equals(transactionType)) {
                        BigDecimal categoryId = (BigDecimal) queryResult[18-salesOrderIndex];
                        String commRefSql = "select CATEGORY from TIPQA_CATEGORIES_V where CATEGORY_ID = :CATEGORY_ID";
                        SQLQuery commRefquery = session.createSQLQuery(commRefSql.toString());
                        commRefquery.setParameter("CATEGORY_ID", categoryId.longValue());
                        List<Object> queryCategory =  commRefquery.list();
                        if(queryCategory.size() > 0) {
                            commRefNum = (String) queryCategory.get(0);
                        }
                    }
                    stgReceiver.setCommRefNum(commRefNum);
                    BigDecimal partBuyer = (BigDecimal) queryResult[16 - salesOrderIndex];
                    stgReceiver.setPartBuyer(isNull(partBuyer) ? null : partBuyer.toString());
                    stgReceiver.setPartRevision((String) queryResult[20 - salesOrderIndex]);

                    String customerNumber = null;
                    String wdsProject = null;
                    if("RECEIVE".equals(transactionType)) {
                        StringBuilder customerSql = new StringBuilder(1024);
                        customerSql.append("select PROJECT_ID as projId, CUSTOMER_NUMBER as custNum, TASK_ID as taskId, ");
                        customerSql.append("(select count(distinct PROJECT_ID) from TIPQA_PROJECT_V where TRANSACTION_ID = tpv.Transaction_id) as ProjCount ");
                        customerSql.append("from TIPQA_RI_PROJECT_V  tpv where TRANSACTION_ID = :hostOrderNumber");
                        SQLQuery customerQuery = session.createSQLQuery(customerSql.toString());
                        customerQuery.setParameter("hostOrderNumber", hostOrderNumber.longValue());
                        List<Object[]> projCustQry = customerQuery.list();
                        if(projCustQry.size() > 0) {
                            Object[] result = projCustQry.get(0);
                            customerNumber = (String) result[1];
                            BigDecimal projectCount = (BigDecimal)  result[3];
                            BigDecimal taskId = (BigDecimal) result[2];
                            BigDecimal projectId = (BigDecimal) result[0];
                            if(projectCount.intValue() > 0) {
                                wdsProject = "MULTIPLE";
                            } else {
                                StringBuilder projectSQL =  new StringBuilder(1024);
                                projectSQL.append("select PROJECT as project from TIPQA_CONTRACT_V ");
                                projectSQL.append("where PROJECT_ID = :projId and ORG_ID in :orgIds ");
                                if(!isNull(agentOptions.activateReceiverDistributions) && agentOptions.activateReceiverDistributions) {
                                    projectSQL.append("and TASK_ID = :taskId");
                                }

                                SQLQuery projectQuery = session.createSQLQuery(projectSQL.toString());
                                projectQuery.setParameterList("orgIds", orgIds);
                                projectQuery.setParameter("projId", projectId);
                                if(!isNull(agentOptions.activateReceiverDistributions) && agentOptions.activateReceiverDistributions) {
                                    projectQuery.setParameter("taskId", taskId);
                                }
                                wdsProject = (String) projectQuery.uniqueResult();
                            }
                        }
                    }

                    stgReceiver.setDateRec((Date) queryResult[10-salesOrderIndex]);
                    stgReceiver.setTransactionType((String) queryResult[11-salesOrderIndex]);
                    if(isSalesOrder) {
                        salesOrderIndex = 2;
                    }

                    stgReceiver.setPurchPrice((BigDecimal)queryResult[23 - salesOrderIndex]);
                    stgReceiver.setInspRequired((String)queryResult[22 - salesOrderIndex]);

                    stgReceiver.setProject(wdsProject);
                    stgReceiver.setCustomerNumber(customerNumber);
                    if(isSalesOrder) {
                        BigDecimal supplier = (BigDecimal) queryResult[22];
                        stgReceiver.setSupplier(isNull(supplier) ? null : supplier.toString());
                    } else{
                        stgReceiver.setSupplier((String)queryResult[24]);
                    }


                    stgReceiver.setSiteCode((String) queryResult[25-salesOrderIndex]);
                    stgReceiver.setLotQty(lotQty);

                    if(!isSalesOrder) {
                        stgReceiver.setWorkOrder((String) queryResult[30]);
                        stgReceiver.setStepOrderDesc((String) queryResult[32]);
                        stgReceiver.setLotNumber((String) queryResult[21] );
                    }
                    stgReceiver.setStepOrder(BigDecimal.ONE.longValue());
                    if(BigDecimal.ZERO.compareTo(lotQty)==0) {
                        stgReceiver.setrStatus("I");
                    }

                    stgReceiver.setBusinessUnit(agentInfo.getBusinessUnit());
                    stgReceiver.setHostLastImportDate(dateUtils.getDateTime());
                    stgReceiver.setHostLastModifiedDate(hostRecordDate);
                    stgReceiver.setHostOrganization(hostOrganizationID);
                    stgReceiver.setHostMrpType(agentInfo.getMrpType());
                    stgReceiver.setAttachmentGrp(0);
                    stgReceiver.setAttachmentOnlyUpdate("F");
                    stgReceiver.setTransType("A");
                    response = stgReceiverDAO.saveReceiver(stgReceiver,true,logId, agentInfo, logs);
                    if(hostRecordDate.after(currentDate)) {
                        currentDate = hostRecordDate;
                    }
                    if("RECEIVE".equals(transactionType)) {
                        processSubAgentSerialNum(stgReceiver, agentInfo, sessionFactoryORA, agentOptions, logId, isSalesOrder);
                        if( !isNull(agentOptions.activateReceiverDistributions) && agentOptions.activateReceiverDistributions) {
                            processSubAgentPoDistribution(stgReceiver, agentInfo, sessionFactoryORA, logId);
                        }
                    }
                    if(hostRecordDate.after(currentDate)) {
                        currentDate = hostRecordDate;
                    }
                }
            } finally {
                agentLog.pushAgentLog(logs, true);
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                session.close();
            }
        }
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Sub Agent Receiver");
        return  response;
    }

    private void processSubAgentSerialNum(StgReceiver receiver,AgentInfoDTO agentInfo, SessionFactory sessionFactoryORA,
                                          OracleToQAOptions agentOptions, long logId, Boolean isSalesOrder) throws Exception {
        String viewName = null;
        if(isSalesOrder) {
            viewName = "TIPQA_INTERNAL_RCVR_TRANSACT_V";
        } else {
            viewName = "TIPQA_RECEIVER_TRANSACT_V";
        }
        List<AgentLogDTO> logs = new ArrayList<>();
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Sub Agent Serial Number");

        Session session = sessionFactoryORA.openSession();
        try {
            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * from ");
            sql.append(viewName);
            sql.append(" where upper(HOST_ORDER_NUMBER) = :hostOrderNumber ");
            sql.append("and ORGANIZATION_CODE = :hostOrganization");
            SQLQuery query = session.createSQLQuery(sql.toString());
            query.setParameter("hostOrderNumber", receiver.getHostOrderNumber());
            query.setParameter("hostOrganization", receiver.getHostOrganization());
            List<Object[]> hostSerialNumbers = query.list();
            if (!isNull(agentOptions.activateRISerials) && agentOptions.activateRISerials) {
                for (Object[] queryResult : hostSerialNumbers) {
                    StgSerialNum serialNum = new StgSerialNum();
                    String serialNumber = null;
                    String lotNum = null;
                    String hostOrderNumber = null;
                    Date  hostlastImportDate =null;
                    hostOrderNumber = queryResult[3].toString();
                    if(isSalesOrder) {
                        serialNumber = (String) queryResult[7];
                        lotNum = (String) queryResult[6];

                        hostlastImportDate = (Date) queryResult[4];
                    } else{
                        serialNumber = (String) queryResult[5];
                        lotNum = (String) queryResult[4];

                        hostlastImportDate = (Date) queryResult[0];
                    }

                    serialNum.setReceiverNum(receiver.getReceiverNum());
                    serialNum.setSerialNumber(serialNumber);
                    serialNum.setQuantity(BigDecimal.ONE);
                    if ("T".equals(receiver.getInspRequired())) {
                       serialNum.setAction("O");
                    } else{
                        serialNum.setAction("A");
                    }
                    if (isNull(lotNum)) {
                        serialNum.setLotCode(receiver.getLotNumber());
                    } else {
                        serialNum.setLotCode(lotNum);
                    }
                    serialNum.setHostOrderNumber(hostOrderNumber);
                    serialNum.setHostLastImportDate(hostlastImportDate);
                    serialNum.setHostOrganization(receiver.getHostOrganization());
                    serialNum.setHostMrpType(receiver.getHostMrpType());
                    serialNum.setrStatus("A");
                    serialNum.setTransType("A");
                    serialNum.setBusinessUnit(agentInfo.getBusinessUnit());
                    logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL.getValue(), "Serial Number Record: Receiver Number: " + serialNum.getReceiverNum() + "; Serial Number: " + serialNumber));
                    stgSerialNumDAO.saveSerialNum(serialNum, true, logId, agentInfo, logs);
                }
            }
            if( (!isNull(agentOptions.activateRISerials) && !agentOptions.activateRISerials )
                    || hostSerialNumbers.size() == 0 && !isNull(receiver.getLotNumber()) ) {
                StgSerialNum serialNum = new StgSerialNum();
                serialNum.setReceiverNum(receiver.getReceiverNum());
                serialNum.setQuantity(receiver.getLotQty());
                serialNum.setHostLastImportDate(receiver.getHostLastImportDate());
                serialNum.setHostOrganization(receiver.getHostOrganization());
                serialNum.setHostMrpType(receiver.getHostMrpType());
                serialNum.setrStatus("A");
                serialNum.setTransType("A");
                serialNum.setBusinessUnit(agentInfo.getBusinessUnit());
                serialNum.setLotCode(receiver.getLotNumber());
                if ("T".equals(receiver.getInspRequired())) {
                    serialNum.setAction("O");
                } else{
                    serialNum.setAction("A");
                }
                serialNum.setHostOrderNumber(receiver.getHostOrderNumber());
                stgSerialNumDAO.saveSerialNum(serialNum, true, logId, agentInfo, logs);
            }
        }catch (Exception e) {
            session.close();
            throw  e;
        }finally {
            agentLog.pushAgentLog(logs, true);
            session.close();
        }
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Sub Agent Serial Number");
        return;
    }

    private void processSubAgentPoDistribution(StgReceiver receiver,AgentInfoDTO agentInfo, SessionFactory sessionFactoryORA,
                                                long logId) throws Exception {

        List<AgentLogDTO> logs = new ArrayList<>();
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Sub Agent PO Distribution");
        Session session = sessionFactoryORA.openSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select R.HOST_ORDER_NUMBER, R.RECEIPT_NUM, R.RECEIVER_NUM, R.ORDER_NUMBER, ");
        sql.append("R.RELEASE_NUM AS RNUM, R.ORDER_LINE, R.SHIPMENT_NUM AS SNUM, PD.* ");
        sql.append("from TIPQA_PO_DISTRIBUTIONS_V PD, TIPQA_RECEIVER_V R ");
        sql.append("where PD.ORGANIZATION_ID  = R.ORGANIZATION_ID ");
        sql.append("and PD.po_number = r.order_number ");
        sql.append("and pd.po_line = r.order_line ");
        sql.append("and pd.shipment_num = r.shipment_num ");
        sql.append("and R.HOST_ORDER_NUMBER = :hostOrderNumber ");
        try {
            SQLQuery query = session.createSQLQuery(sql.toString());
            query.setParameter("hostOrderNumber", receiver.getHostOrderNumber());
            List<Object[]> hostPoDistributions = query.list();
            for(Object[] queryResult : hostPoDistributions) {
                StgPoDistributions stgPoDistribution = new StgPoDistributions();
                stgPoDistribution.setBusinessUnit(agentInfo.getBusinessUnit());
                Date hostRecordDate  =  (Date) queryResult[7];
                stgPoDistribution.setHostLastImportDate(hostRecordDate);
                BigDecimal hostOrganization = (BigDecimal) queryResult[8];
                stgPoDistribution.setHostOrganization(hostOrganization.toString());
                BigDecimal poDistributionId = (BigDecimal) queryResult[24];
                stgPoDistribution.setPoDistributionId(poDistributionId.longValue()); // required
                BigDecimal poLine = (BigDecimal) queryResult[11];
                stgPoDistribution.setPoLine( isNull(poLine) ? null :  poLine.longValue());
                stgPoDistribution.setPoNumber((String) queryResult[9]);
                stgPoDistribution.setProject((String)queryResult[18]);
                BigDecimal projectId = (BigDecimal) queryResult[20];
                stgPoDistribution.setProjectId(isNull(projectId) ? null : projectId.longValue());
                BigDecimal quantityOrdered = (BigDecimal) queryResult[15];
                stgPoDistribution.setQuantityOrdered(quantityOrdered);
                stgPoDistribution.setrStatus("A");
                stgPoDistribution.setTransType("A");
                stgPoDistribution.setReceiverNum((String) queryResult[2]);
                BigDecimal taskId = (BigDecimal) queryResult[19];
                stgPoDistribution.setTaskId(isNull(taskId) ? null : taskId.longValue());
                logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL.getValue(), "PO Distribution Record: " + poDistributionId));
                stgPoDistributionsDAO.savePoDistributions(stgPoDistribution, true, logId,agentInfo, logs);
            }
        }catch (Exception e) {
            session.close();
            throw e;
        }
        finally {
            session.close();
            agentLog.pushAgentLog(logs, true);
        }
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Sub Agent PO Distribution");
    }
}
