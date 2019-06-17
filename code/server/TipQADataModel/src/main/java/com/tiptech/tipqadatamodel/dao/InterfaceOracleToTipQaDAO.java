// LINT_TAG 18A4EA12A5F797F817F430DAAB08363A6F2E69AAA2D1193B69E4EF02FA101C2F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.GInterfaceProfile;
import com.tiptech.tipqadatamodel.domain.OracleToQAOptions;
import com.tiptech.tipqadatamodel.domain.StgAsl;
import com.tiptech.tipqadatamodel.domain.StgCommCode;
import com.tiptech.tipqadatamodel.domain.StgProject;
import com.tiptech.tipqadatamodel.domain.StgCustomer;
import com.tiptech.tipqadatamodel.domain.StgCustomerSiteContacts;
import com.tiptech.tipqadatamodel.domain.StgCustomerSites;
import com.tiptech.tipqadatamodel.domain.StgItemMaster;
import com.tiptech.tipqadatamodel.domain.StgVendor;
import com.tiptech.tipqadatamodel.domain.StgVendorSites;
import com.tiptech.tipqadatamodel.domain.StgWorkOrder;
import com.tiptech.tipqadatamodel.domain.StgProject;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.MRP_ORACLE_VERSION;
import com.tiptech.tipqadatamodel.util.EnumTypes.MRP_TYPE;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import java.sql.SQLException;
import java.util.Date;
import java.util.List;
import java.util.StringJoiner;

import static com.tiptech.tipqadatamodel.util.HostConnectionUtils.sessionFactoryORA;
import static java.util.Objects.isNull;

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

    @PostConstruct
    public void getOracleEBSConnection() throws SQLException {

        /** @TODO: Remove hard coded inputs. Need to get the business unit before fetching InterfaceProfile and generating ConnectionFactory */
        //GBusinessUnit bu = businessUnitDAO.getGBusinessUnit(businessUnit?);

        /** @TODO uncomment to activate host connections */

        GInterfaceProfile profile = interfaceDAO.getInterfaceProfileByMrp("PRD", MRP_TYPE.ORACLE, MRP_ORACLE_VERSION.R12);
        if (!isNull(profile)
                && !HostConnectionUtils.generateConnectionFactory(profile.getDbConnUrl(), profile.getSchemaName(), profile.getSchemaPassword())) {
            logger.error("Error generating connection factory for " + profile.getSchemaName());
        }

        //hostConnectionUtils.HostConnectionUtils("jdbc:oracle:thin:@erpr12:1521:vis", "TIPQA710", "TipqaAdmin1");
    }

    public List<String> getOrganizationIds(String[] orgCodes) {
        if (!isNull(organizationIds)) {
            return organizationIds;
        }

        Session s;
        SQLQuery q;
        if (isNull(sessionFactoryORA)) {
            s = sessionFactoryORA.getCurrentSession();
        } else {
            s = sessionFactoryORA.openSession();
        }

        StringJoiner b = new StringJoiner(" ");

        b.add("SELECT ORGANIZATION_ID FROM INV.MTL_PARAMETERS WHERE ORGANIZATION_CODE IN :orgCodes");
        q = s.createSQLQuery(b.toString());
        q.setParameterList("orgCodes", orgCodes);

        organizationIds = (List<String>) q.list();
        return organizationIds;
    }

    public List<String> getOperatingUnits(String[] orgCodes) {
        if (!isNull(operatingUnits)) {
            return operatingUnits;
        }

        Session s;
        SQLQuery q;
        if (isNull(sessionFactoryORA)) {
            s = sessionFactoryORA.getCurrentSession();
        } else {
            s = sessionFactoryORA.openSession();
        }

        StringJoiner b = new StringJoiner(" ");

        b.add("select OPERATING_UNIT from APPS.ORG_ORGANIZATION_DEFINITIONS where ORGANIZATION_CODE in :orgCodes");
        q = s.createSQLQuery(b.toString());
        q.setParameterList("orgCodes", orgCodes);

        operatingUnits = (List<String>) q.list();
        return operatingUnits;
    }

    @PreDestroy
    public void destroy() {
        HostConnectionUtils.destroyConnectionFactory();
    }

    public Boolean processAgentCommodity(String businessUnit, AgentInfoDTO agentInfo, long logId)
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
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(businessUnit, "COMMODITY");
            lastRan = hostDateObj.getDateModified();

            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_CATEGORIES_V ");
            sql.append("where upper(CATEGORY_SET_NAME) = :categorySetName ");
            if (!isNull(lastRan)) {
                sql.append("and (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            Date hostRecordDate = null;
            //Date hostRecordDateSets = null;
            Date currentDate = null;

            if (!isNull(sessionFactoryORA)) {
                //Session session = HostConnectionUtils.getHostSession();
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    query.setParameter("categorySetName", agentOptions.commCode);  //"PURCHASING"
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

                        //hostRecordDateSets = (Date)queryResult[2];
                        StgCommCode stgCommodity = new StgCommCode();
                        stgCommodity.setTransType("A");
                        stgCommodity.setrStatus("A");
                        stgCommodity.setCommRefNum(commRefNum);
                        stgCommodity.setBusinessUnit(businessUnit);
                        stgCommodity.setHostLastImportDate(dateUtils.getDateTime());
                        stgCommodity.setHostMrpType(agentInfo.getMrpType());

                        stgCommodity.setHostLastModifiedDate(hostRecordDate);  //or hostRecordDateSets
                        stgCommodity.setCommDesc((String) queryResult[4]);
                        stgCommodity.setHostOrganization((String) queryResult[8]);

                        //long intSn = intCommCodeDAO.getNextId(businessUnit);
                        //stgCommodity.setIntCommodityCodeSn(intSn);

                        response = stgCommCodeDAO.saveCommodityCode(stgCommodity, true, logId, agentInfo);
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
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Commodity");

        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processAgentCommodity Exception: " + e.getMessage());
        }
        return response;
    }

    public Boolean processAgentItemMaster(String businessUnit, AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ItemMaster");
            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;

            if (agentOptions.organizationID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "ItemMaster filter 'Organization Code' is empty");
                return false;
            }

            String organizationID = agentOptions.organizationID;
            String[] warehouseFilters = organizationID.split(";");


            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(businessUnit, "ITEM_MASTER");
            lastRan = hostDateObj.getDateModified();


            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_ITEM_MASTER_V ");
            sql.append("WHERE WAREHOUSE IN (:warehouseFilters) ");

            if (!isNull(lastRan)) {
                sql.append("AND (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            Date hostRecordDate = null;
            //Date hostRecordDateSets = null;
            Date currentDate = null;

            if (!isNull(sessionFactoryORA)) {
                //Session session = HostConnectionUtils.getHostSession();
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    query.setParameterList("warehouseFilters", warehouseFilters);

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
                        stgItemMaster.setHostOrganization((String) queryResult[0]);
                        stgItemMaster.setWarehouse((String) queryResult[1]);

                        hostRecordDate = (Date) queryResult[3];

                        int fieldNo = 5;
                        stgItemMaster.setPartPlanner((String) queryResult[fieldNo++]);
                        stgItemMaster.setClassCode((String) queryResult[fieldNo++]);
                        stgItemMaster.setPartRevision((String) queryResult[fieldNo++]);
                        stgItemMaster.setPartDesc((String) queryResult[fieldNo++]);
                        stgItemMaster.setPartBuyer((String) queryResult[fieldNo++]);
                        stgItemMaster.setPartGroup((String) queryResult[fieldNo++]);
                        stgItemMaster.setCommRefNum((String) queryResult[fieldNo++]);
                        stgItemMaster.setInvCode((String) queryResult[fieldNo++]);
                        stgItemMaster.setFactoryCode((String) queryResult[fieldNo++]);
                        stgItemMaster.setShelfLife((long) queryResult[fieldNo++]);

                        fieldNo = 16;
                        stgItemMaster.setTraceBySerialNumber((String) queryResult[fieldNo++]);
                        stgItemMaster.setTraceByLotCode((String) queryResult[fieldNo++]);
                        stgItemMaster.setTraceByDateCode((String) queryResult[fieldNo++]);
                        stgItemMaster.setTraceByShelfLife((String) queryResult[fieldNo++]);
                        stgItemMaster.setTraceByReceiverNumber((String) queryResult[fieldNo++]);
                        stgItemMaster.setUnitOfMeasure((String) queryResult[fieldNo++]);
                        stgItemMaster.setModelNumber((String) queryResult[fieldNo++]);
                        stgItemMaster.setItemMake((String) queryResult[fieldNo++]);
                        stgItemMaster.setItemBuy((String) queryResult[fieldNo++]);
                        stgItemMaster.setInspRequired((String) queryResult[fieldNo++]);
                        stgItemMaster.setRiPlanningRequired((String) queryResult[fieldNo++]);
                        stgItemMaster.setTransType("A");
                        stgItemMaster.setrStatus("A");
                        stgItemMaster.setBusinessUnit(businessUnit);
                        stgItemMaster.setHostLastImportDate(dateUtils.getDateTime());
                        stgItemMaster.setHostMrpType(agentInfo.getMrpType());

                        stgItemMaster.setHostLastModifiedDate(hostRecordDate);  //or hostRecordDateSets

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


            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Commodity");
        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processAgentItemMaster Exception: " + e.getMessage());
        }
        return response;
    }

    public Boolean processAgentWorkOrder(String businessUnit, AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;

//        OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;


        Date lastRan = null;
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(businessUnit, "WORK_ORDER");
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
                    stgWorkOrder.setBusinessUnit(businessUnit);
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

                    response = stgWorkOrderDAO.saveWorkOrder(stgWorkOrder, true, logId, agentInfo);

                    if (hostRecordDate.after(currentDate)) {
                        currentDate = hostRecordDate;
                    }
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                session.close();
            }
        }
        return response;
    }

    public Boolean processAgentASL(String businessUnit, AgentInfoDTO agentInfo, long logId) throws Exception {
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
        // 1
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "Started ASL");

        isHostASLEnabled = "E".equals(
                businessUnitDAO.getGBusinessUnit(businessUnit).getHostOrganizationAslEnabled());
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

        hostDate = interfaceDAO.getAgentHostTableDate(businessUnit, "ASL");
        lastRan = hostDate.getDateModified();
        if (!isNull(lastRan)) {
            // lastRan
            b.add("AND (LAST_UPDATE_DATE > :lastRan OR LAST_UPDATE_DATE_SETS > :lastRan)");
        }

        b.add("ORDER BY USING_ORGANIZATION_ID DESC");

        agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
        orgIds = getOrganizationIds(agentOptions.organizationID.split(";"));
        opUnits = getOperatingUnits(agentOptions.organizationID.split(";"));

        businessUnit1 = businessUnitDAO.getMaxRevBusinessUnit(businessUnit);

        if (!isNull(sessionFactoryORA)) {
            Session session = sessionFactoryORA.openSession();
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
                /*
TIPQA_APPROVED_SUPPLIER_LIST_V
-------------------------------------------------------
 ASL.ASL_ID,                                        --0
    (SELECT OU.OPERATING_UNIT
    FROM APPS.ORG_ORGANIZATION_DEFINITIONS OU
    WHERE ASL.OWNING_ORGANIZATION_ID = OU.ORGANIZATION_ID
    ) AS OPERATING_UNIT,                            --1
    ASL.OWNING_ORGANIZATION_ID,                     --2
    ASL.USING_ORGANIZATION_ID,                      --3
    ASL.LAST_UPDATE_DATE,                           --4
    ASL.VENDOR_ID,                                  --5
    ASL.VENDOR_SITE_ID,                             --6
    ASL.CATEGORY_ID,                                --7
    ASL.ITEM_ID,                                    --8
    ASL.ASL_STATUS_ID,                              --9
    (SELECT STAT.STATUS
    FROM PO.PO_ASL_STATUSES STAT
    WHERE ASL.ASL_STATUS_ID = STAT.STATUS_ID
    ) AS STATUS,                                    --0
    (SELECT DISTINCT VEND.V_NUMBER
    FROM .TIPQA_VENDOR_V VEND
    WHERE ASL.VENDOR_ID = VEND.VENDOR_ID
    ) AS VENDOR_NUMBER,                             --1
    (SELECT DISTINCT SITES.SITE_CODE
    FROM .TIPQA_VENDOR_SITES_V SITES
    WHERE ASL.VENDOR_ID    = SITES.VENDOR_ID
    AND ASL.VENDOR_SITE_ID = SITES.VENDOR_SITE_ID
    )                    AS SITE_CODE,              --2
    UPPER(ITEM.SEGMENT1)        AS PART_NUMBER,     --3
    ITEM.ORGANIZATION_ID AS ITEM_ORGANIZATION_ID,   --4
*/
                for (Object[] queryResult : host) {
                    StringJoiner b1 = new StringJoiner(" ");
                    b1.add("SELECT CATEGORY FROM TIPQA_CATEGORIES_V")
                            .add("WHERE CATEGORY_ID = :aslCategoryId")
                            .add("AND")
                            .add("UPPER(CATEGORY_SET_NAME) = :categorySetName");

                    SQLQuery q1 = session.createSQLQuery(b1.toString());

                    q1.setParameter("aslCategoryId", queryResult[7]);
                    q1.setParameter("categorySetName", agentOptions.asl);

                    String category = (String) q1.uniqueResult();

                    String targetOrgId = null;
                    //if BusinessUnitSettings.HostOrgASLEnabled
                    //			TargetOrgId = OWNING_ORGANIZATION_ID
                    if ("T".equals(businessUnit1.getHostOrganizationAslEnabled())) {
                        targetOrgId = (String) queryResult[2];
                    } else {
                        //if PART_NUMBER is not null
                        //				TargetOrgId = OWNING_ORGANIZATION_ID
                        if (!isNull(queryResult[13])) {
                            targetOrgId = (String) queryResult[2];
                        } else {
                            //else if COMM_REF_NUM is not null
                            //				TargetOrgId = OPERATING_UNIT

//                            Get the COMMODITY = CATEGORY from the view below:
                            if (!isNull(category)) {
                                targetOrgId = (String) queryResult[1];
                            }
                        }
                    }

                    hostRecordDate = (Date) queryResult[0];

                    StgAsl asl = new StgAsl();
                    asl.setId(Long.parseLong((String) queryResult[0]));
                    asl.setHostOrganization(targetOrgId);
                    asl.setBusinessUnit(businessUnit);
                    asl.setHostImportedAt(dateUtils.getDateTime());
                    asl.setHostMrpType(agentInfo.getMrpType());

                    asl.setSupplierStatus((String) queryResult[10]);
                    asl.setSupplierNumber((String) queryResult[11]);
                    asl.setSiteCode((String) queryResult[12]);
                    asl.setPartNumber((String) queryResult[13]);
//                    Get the COMMODITY = CATEGORY from the view below:
                    asl.setCommodityCode(category);

                    isSuccessful = stgAslDAO.saveASL(asl, true, logId, agentInfo);

                    if (hostRecordDate.after(currentDate)) {
                        currentDate = hostRecordDate;
                    }
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDate, currentDate, lastRan);
                session.close();
            }

            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed ASL STATUS");

        }

        return isSuccessful;

    }

    public Boolean processAgentVendor(String businessUnit, AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Vendor");

            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(businessUnit, "VENDOR");
            lastRan = hostDateObj.getDateModified();

            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_VENDOR_V ");
            if (!isNull(lastRan)) {
                sql.append("and (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            Date hostRecordDate = null;
            //Date hostRecordDateSets = null;
            Date currentDate = null;

            if (!isNull(sessionFactoryORA)) {
                //Session session = HostConnectionUtils.getHostSession();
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
                        String vNumber = (String) queryResult[4];
                        String vType = (String) queryResult[6];
                        String vName = (String) queryResult[5];
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Vendor record: " + vNumber);

                        //hostRecordDateSets = (Date)queryResult[2];
                        StgVendor stgVendor = new StgVendor();
                        stgVendor.setTransType("A");
                        stgVendor.setrStatus("A");
                        stgVendor.setvNumber(vNumber);
                        stgVendor.setBusinessUnit(businessUnit);
                        //  stgVendor.setHostLastImportDate(hostRecordDate);
                        stgVendor.setvName(vName);
                        stgVendor.setvType(vType);


                        stgVendor.setHostLastModifiedDate(hostRecordDate);
                        stgVendor.setHostLastImportDate(dateUtils.getDateTime());
                        stgVendor.setHostMrpType(agentInfo.getMrpType());
                        stgVendor.setHostOrganization((String) queryResult[0]);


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
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Commodity");


            lastRan = null;
            hostDateObj = interfaceDAO.getAgentHostTableDate(businessUnit, "VENDOR_SITES");
            lastRan = hostDateObj.getDateModified();

            sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_VENDOR_SITES_V ");
            if (!isNull(lastRan)) {
                sql.append("and (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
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

    public Boolean processAgentProject(String businessUnit, AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Project");
           OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;


            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(businessUnit, "PROJECT");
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

            if (!isNull(sessionFactoryORA)) {
                //Session session = HostConnectionUtils.getHostSession();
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

                    List<Object[]> hostContracts = query.list();
                    for (Object[] queryResult : hostContracts) {
                        hostRecordDate = (Date) queryResult[6];
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Contract record: ");
 
                        StgProject stgProject = new StgProject();
                        stgProject.setTransType("A");
                        stgProject.setrStatus("A");
                        stgProject.setBusinessUnit(businessUnit);
                        stgProject.setHostOrganization((String)queryResult[1]);
                        stgProject.setProjectId((int)queryResult[2]);
                        stgProject.setProject((String)queryResult[3]);
                        stgProject.setProjectDesc((String)queryResult[4]);
                        stgProject.setTaskId((int)queryResult[5]);
                        stgProject.setTaskNumber((String)queryResult[6]);
                        stgProject.setTaskName((String)queryResult[7]);            
                        stgProject.setContract((String)queryResult[8]);
                        stgProject.setPriorityRating((String)queryResult[9]);
                        stgProject.setUseProjMrbAppr((String)queryResult[10]);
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


    public Boolean processAgentCustomer(String businessUnit, AgentInfoDTO agentInfo, long logId)
            throws  Exception {
        Boolean response = false;
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Customer");
            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
            if (agentOptions.custSitePhoneType.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Customer filter 'Customer Site Phone Type' is empty");
                return false;
            }
            if (agentOptions.custSiteFaxType.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Customer Sites filter 'Customer Site Fax Type' is empty");
                return false;
            }
            if (agentOptions.custSiteContactPhoneType.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Customer Site Contacts filter 'Customer Site Contacts Phone Type' is empty");
                return false;
            }
            if (agentOptions.custSiteContactFaxType.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Customer Site Contacts filter 'Customer Site Contacts Fax Type' is empty");
                return false;
            }

            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(businessUnit, "CUSTOMER");
            lastRan = hostDateObj.getDateModified();

            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_CUSTOMER_V ");

            //TODO Set filter
            if (!isNull(lastRan)) {
                sql.append("and (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            Date hostRecordDate = null;
            //Date hostRecordDateSets = null;
            Date currentDate = null;

            if (!isNull(sessionFactoryORA)) {
                //Session session = HostConnectionUtils.getHostSession();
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

                        StgCustomer stgCustomer = new StgCustomer();
                        stgCustomer.setTransType("A");
                        stgCustomer.setrStatus("A");
                        stgCustomer.setBusinessUnit(businessUnit);
                        stgCustomer.setHostLastModifiedDate(hostRecordDate);
                        stgCustomer.setHostLastImportDate(dateUtils.getDateTime());
                        stgCustomer.setHostMrpType(agentInfo.getMrpType());
                        stgCustomer.setHostOrganization((String) queryResult[0]);

                        stgCustomer.setCustomerNumber((String) queryResult[1]);
                        stgCustomer.setHostCustomerId((String) queryResult[2]);
                        stgCustomer.setCustomerName((String) queryResult[2]);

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
            hostDateObj = interfaceDAO.getAgentHostTableDate(businessUnit, "CUSTOMER_SITE");
            lastRan = hostDateObj.getDateModified();

            sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_CUSTOMER_SITES_V ");
            //TODO SET FILTER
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
                        StgCustomerSites stgCustomerSites = new StgCustomerSites();
                        stgCustomerSites.setTransType("A");
                        stgCustomerSites.setrStatus("A");
                        stgCustomerSites.setBusinessUnit(businessUnit);

                        stgCustomerSites.setCustomerNumber((String) queryResult[2]);
                        stgCustomerSites.setHostAddressId((String) queryResult[3]);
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
            hostDateObj = interfaceDAO.getAgentHostTableDate(businessUnit, "CUSTOMER_SITE_CONTACT");
            lastRan = hostDateObj.getDateModified();

            sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_CUSTOMER_SITE_CONTACTS_V ");
            sql.append("where PHONE_TYPE IN (:agentCustSiteContactPhoneType, :agentCustSiteContactFaxType) ");
            if (!isNull(lastRan)) {
                sql.append("and (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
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

                        String viewPhoneType = (String) queryResult[12];

                        StgCustomerSiteContacts stgCustomerSiteContacts = new StgCustomerSiteContacts();
                        stgCustomerSiteContacts.setTransType("A");
                        stgCustomerSiteContacts.setrStatus("A");
                        stgCustomerSiteContacts.setBusinessUnit(businessUnit);

                        stgCustomerSiteContacts.setHostContactId((String) queryResult[3]);
                        stgCustomerSiteContacts.setCustomerNumber((String) queryResult[5]);
                        stgCustomerSiteContacts.setHostAddressId((String) queryResult[6]);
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
}
