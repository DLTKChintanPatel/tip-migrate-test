// LINT_TAG 81C5B960637AB4D18AC7BD10DD908B43BC4603AE0E228F6DE436D490F8FDA34E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.GInterfaceProfile;
import com.tiptech.tipqadatamodel.domain.OracleToQAOptions;
import com.tiptech.tipqadatamodel.domain.StgAsl;
import com.tiptech.tipqadatamodel.domain.StgAslStatus;
import com.tiptech.tipqadatamodel.domain.StgCommCode;
import com.tiptech.tipqadatamodel.domain.StgItemMaster;
import com.tiptech.tipqadatamodel.domain.StgVendor;
import com.tiptech.tipqadatamodel.domain.StgVendorSites;
import com.tiptech.tipqadatamodel.domain.StgCustomer;
import com.tiptech.tipqadatamodel.domain.StgCustomerSiteContacts;
import com.tiptech.tipqadatamodel.domain.StgCustomerSites;
import com.tiptech.tipqadatamodel.domain.StgWorkOrder;
import com.tiptech.tipqadatamodel.domain.StgContract;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.MRP_ORACLE_VERSION;
import com.tiptech.tipqadatamodel.util.EnumTypes.MRP_TYPE;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import static com.tiptech.tipqadatamodel.util.HostConnectionUtils.sessionFactoryORA;
import java.io.IOException;
import java.sql.SQLException;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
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
    private StgContractDAO stgContractDAO;
    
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

    @PostConstruct
    public void getOracleEBSConnection() throws SQLException {
        
        /** @TODO: Remove hard coded inputs. Need to get the business unit before fetching InterfaceProfile and generating ConnectionFactory */
        //GBusinessUnit bu = businessUnitDAO.getGBusinessUnit(businessUnit?);

        /** @TODO uncomment to activate host connections */
       
        GInterfaceProfile profile = interfaceDAO.getInterfaceProfileByMrp("PRD", MRP_TYPE.ORACLE, MRP_ORACLE_VERSION.R12);
        if (!Objects.isNull(profile)
            && !HostConnectionUtils.generateConnectionFactory(profile.getDbConnUrl(), profile.getSchemaName(), profile.getSchemaPassword())) {
                logger.error("Error generating connection factory for " + profile.getSchemaName());
        }
        
        //hostConnectionUtils.HostConnectionUtils("jdbc:oracle:thin:@erpr12:1521:vis", "TIPQA710", "TipqaAdmin1");
    }
    
    @PreDestroy
    public void destroy() {
        HostConnectionUtils.destroyConnectionFactory();
    }
        
    public Boolean processAgentCommodity(String businessUnit, AgentInfoDTO agentInfo, long logId)
            throws SQLException, IOException, Exception {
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
            if (!Objects.isNull(lastRan)) {
                sql.append("and (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            Date hostRecordDate = null;
            //Date hostRecordDateSets = null;
            Date currentDate = null;

            if (!Objects.isNull(sessionFactoryORA)) {
                //Session session = HostConnectionUtils.getHostSession();
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    query.setParameter("categorySetName", agentOptions.commCode);  //"PURCHASING"
                    if (!Objects.isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    }
                    else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }

                    currentDate = lastRan;

                    List<Object[]> hostCommodities = query.list();
                    for (Object[] queryResult : hostCommodities) {
                        String commRefNum = (String)queryResult[3];
                        hostRecordDate = (Date)queryResult[0];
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
                        stgCommodity.setCommDesc((String)queryResult[4]);
                        stgCommodity.setHostOrganization((String)queryResult[8]);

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
                }
                finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Commodity");

        }
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, 
                    "InterfaceOracleToTipQaDAO.processAgentCommodity Exception: " + e.getMessage());
        }
        return response;
    }

    public Boolean processAgentItemMaster(String businessUnit, AgentInfoDTO agentInfo, long logId)
            throws SQLException, IOException, Exception {
        Boolean response = false;

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ItemMaster");
//            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;


            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(businessUnit, "ITEM_MASTER");
            lastRan = hostDateObj.getDateModified();

            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_ITEM_MASTER_V ");
            //@TODO : SET FILTER

            if (!Objects.isNull(lastRan)) {
                sql.append("and (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            Date hostRecordDate = null;
            //Date hostRecordDateSets = null;
            Date currentDate = null;

            if (!Objects.isNull(sessionFactoryORA)) {
                //Session session = HostConnectionUtils.getHostSession();
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    //@TODO : SET FILTER
                    if (!Objects.isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }

                    currentDate = lastRan;

                    List<Object[]> hostItemMasters = query.list();
                    for (Object[] queryResult : hostItemMasters) {

                        String partNumber = (String) queryResult[3];

                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "ItemMaster record: " + partNumber);

                        StgItemMaster stgItemMaster = new StgItemMaster();
                        stgItemMaster.setHostOrganization((String) queryResult[0]);

                        hostRecordDate = (Date) queryResult[2];

                        stgItemMaster.setPartPlanner((String) queryResult[4]);
                        stgItemMaster.setClassCode((String) queryResult[5]);
                        stgItemMaster.setPartRevision((String) queryResult[6]);
                        stgItemMaster.setPartDesc((String) queryResult[7]);
                        stgItemMaster.setPartBuyer((String) queryResult[8]);
                        stgItemMaster.setPartGroup((String) queryResult[9]);
                        stgItemMaster.setCommRefNum((String) queryResult[10]);
                        stgItemMaster.setInvCode((String) queryResult[11]);
                        stgItemMaster.setFactoryCode((String) queryResult[12]);
                        stgItemMaster.setShelfLife((long) queryResult[13]);

                        stgItemMaster.setTraceBySerialNumber((String) queryResult[15]);
                        stgItemMaster.setTraceByLotCode((String) queryResult[16]);
                        stgItemMaster.setTraceByDateCode((String) queryResult[17]);
                        stgItemMaster.setTraceByShelfLife((String) queryResult[18]);
                        stgItemMaster.setTraceByReceiverNumber((String) queryResult[19]);
                        stgItemMaster.setUnitOfMeasure((String) queryResult[20]);
                        stgItemMaster.setModelNumber((String) queryResult[21]);
                        stgItemMaster.setItemMake((String) queryResult[22]);
                        stgItemMaster.setItemBuy((String) queryResult[23]);
                        stgItemMaster.setInspRequired((String) queryResult[24]);
                        stgItemMaster.setRiPlanningRequired((String) queryResult[25]);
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
            throws SQLException, IOException, Exception {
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
        if (!Objects.isNull(lastRan)) {
            sql.append("and (LAST_UPDATE_DATE > :lastRan or LAST_UPDATE_DATE_SETS > :lastRan)");
        }

        Date hostRecordDate = null;
        Date currentDate = null;

        if (!Objects.isNull(sessionFactoryORA)) {
            Session session = sessionFactoryORA.openSession();
            try {
                SQLQuery query = session.createSQLQuery(sql.toString());
                //@TODO UPDATE FILTER AFTER REQUIREMENTS IS CLARIFIED
                if (!Objects.isNull(lastRan)) {
                    query.setParameter("lastRan", lastRan);
                }
                else {
                    lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                }

                currentDate = lastRan;

                List<Object[]> hostWorkOrders = query.list();
                for (Object[] queryResult : hostWorkOrders) {
                    hostRecordDate = (Date)queryResult[0];
                    StgWorkOrder stgWorkOrder = new StgWorkOrder();
                    stgWorkOrder.setBusinessUnit(businessUnit);
                    stgWorkOrder.setHostLastImportDate(dateUtils.getDateTime());
                    stgWorkOrder.setHostMrpType(agentInfo.getMrpType());
                    stgWorkOrder.setHostOrganization((String)queryResult[1]);
                    stgWorkOrder.setWorkOrder((String) queryResult[3]);
                    stgWorkOrder.setOrderQty((Long) queryResult[5]);
                    stgWorkOrder.setJobDate((Date) queryResult[6]);
                    stgWorkOrder.setSchCompleteDate((Date) queryResult[7]);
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
            }
            finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                session.close();
            }
        }
        return response;
    }

    public Boolean processAgentASL(String businessUnit, AgentInfoDTO agentInfo, long logId)
            throws SQLException, IOException, Exception {
        Boolean response = false;

//        OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;

        Date lastRan = null;
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(businessUnit, "SR_PART_NUMBER_STATUS");
        lastRan = hostDateObj.getDateModified();

        StringBuilder sql = new StringBuilder(1024);

        sql.append("select * from TIPQA_APROVED_SUPPLIER_LIST_V ");

        //@TODO SET FILTER
        //@TODO UPDATE FILTER AFTER REQUIREMENTS IS CLARIFIED
        sql.append("where ");
        if (!Objects.isNull(lastRan)) {
            sql.append("and (LAST_UPDATE_DATE > :lastRan or LAST_UPDATE_DATE_SETS > :lastRan)");
        }

        Date hostRecordDate = null;
        Date currentDate = null;

        if (!Objects.isNull(sessionFactoryORA)) {
            Session session = sessionFactoryORA.openSession();
            try {
                SQLQuery query = session.createSQLQuery(sql.toString());
                //@TODO UPDATE FILTER AFTER REQUIREMENTS IS CLARIFIED
//                query.setParameter("workOrder", agentOptions.workOrder);
                if (!Objects.isNull(lastRan)) {
                    query.setParameter("lastRan", lastRan);
                }
                else {
                    lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                }

                currentDate = lastRan;

                List<Object[]> host = query.list();
                for (Object[] queryResult : host) {
                    hostRecordDate = (Date)queryResult[0];
                    StgAsl asl = new StgAsl();
                    asl.setId(Long.parseLong((String)queryResult[0]));
                    asl.setHostOrganization((String)queryResult[2]);
                    asl.setBusinessUnit(businessUnit);
                    asl.setHostImportedAt(dateUtils.getDateTime());
                    asl.setHostMrpType(agentInfo.getMrpType());
                    asl.setHostOrganization((String)queryResult[1]);

                    asl.setSupplierNumber((String)queryResult[11]);
                    asl.setSiteCode((String)queryResult[12]);
                    asl.setPartNumber((String)queryResult[13]);
                    asl.setPartNumber((String)queryResult[15]);
                    asl.setCommodityCode((String)queryResult[15]);

                    response = stgAslDAO.saveASL(asl, true, logId, agentInfo);

                    if (hostRecordDate.after(currentDate)) {
                        currentDate = hostRecordDate;
                    }
                }
            }
            finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                session.close();
            }
        }


        lastRan = null;
        hostDateObj = interfaceDAO.getAgentHostTableDate(businessUnit, "SR_VALID_STATUS");
        lastRan = hostDateObj.getDateModified();

        sql.append("select * from TIPQA_ASL_STATUSES_V ");

        //@TODO SET FILTER
        //@TODO UPDATE FILTER AFTER REQUIREMENTS IS CLARIFIED
        sql.append("where ");
        if (!Objects.isNull(lastRan)) {
            sql.append("and (LAST_UPDATE_DATE > :lastRan or LAST_UPDATE_DATE_SETS > :lastRan)");
        }

         hostRecordDate = null;
         currentDate = null;

        if (!Objects.isNull(sessionFactoryORA)) {
            Session session = sessionFactoryORA.openSession();
            try {
                SQLQuery query = session.createSQLQuery(sql.toString());
                //@TODO UPDATE FILTER AFTER REQUIREMENTS IS CLARIFIED
//                query.setParameter("workOrder", agentOptions.workOrder);
                if (!Objects.isNull(lastRan)) {
                    query.setParameter("lastRan", lastRan);
                } else {
                    lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                }

                currentDate = lastRan;

                List<Object[]> host = query.list();
                for (Object[] queryResult : host) {
                    hostRecordDate = (Date) queryResult[0];
                    /**
                     * SELECT STATUS_ID, 0
                     *     (
                     *     CASE STATUS
                     *       WHEN 'Approved'
                     *       THEN 'A'
                     *       WHEN 'Debarred'
                     *       THEN 'D'
                     *       ELSE 'U'
                     *     END) AS STATUS_CODE, 1
                     *     STATUS, 2
                     *     STATUS_DESCRIPTION, 3
                     *     LAST_UPDATE_DATE, 4
                     *     (
                     *     CASE
                     *       WHEN INACTIVE_DATE > SYSDATE
                     *       THEN 'A'
                     *       WHEN INACTIVE_DATE IS NULL
                     *       THEN 'A'
                     *       ELSE 'I'
                     *     END) AS R_STATUS 5
                     */
                    StgAslStatus aslStatus = new StgAslStatus();
                    aslStatus.setId(Long.parseLong((String) queryResult[0]));
//                    aslStatus.setHostOrganization((String) queryResult[2]);
//                    aslStatus.setBusinessUnit(businessUnit);
//                    aslStatus.setHostImportedAt(dateUtils.getDateTime());
//                    aslStatus.setHostMrpType(agentInfo.getMrpType());
//                    aslStatus.setHostOrganization((String) queryResult[1]);

                    aslStatus.setStatusCode((String) queryResult[1]);
                    aslStatus.setSupplierStatus((String) queryResult[2]);
                    aslStatus.setStatusDescription((String) queryResult[3]);

                    response = stgAslDAO.saveASLStatus(aslStatus, true, logId, agentInfo);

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

    public Boolean processAgentVendor(String businessUnit, AgentInfoDTO agentInfo, long logId)
            throws SQLException, IOException, Exception {
        Boolean response = false;
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Vendor");

            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(businessUnit, "VENDOR");
            lastRan = hostDateObj.getDateModified();

            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_VENDOR_V ");
            if (!Objects.isNull(lastRan)) {
                sql.append("and (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            Date hostRecordDate = null;
            //Date hostRecordDateSets = null;
            Date currentDate = null;

            if (!Objects.isNull(sessionFactoryORA)) {
                //Session session = HostConnectionUtils.getHostSession();
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    if (!Objects.isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    }
                    else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }

                    currentDate = lastRan;

                    List<Object[]> hostVendor = query.list();
                    for (Object[] queryResult : hostVendor) {
                        String vNumber = (String)queryResult[4];
                        String vType  = (String) queryResult[6];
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
                        stgVendor.setHostOrganization((String)queryResult[0] );


                        response = stgVendorDAO.saveVendor(stgVendor, true, logId, agentInfo);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                        //if (hostRecordDateSets.after(currentDate)) {
                        //    currentDate = hostRecordDateSets;
                        //}
                    }
                }
                finally {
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
            if (!Objects.isNull(lastRan)) {
                sql.append("and (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            hostRecordDate = null;
            currentDate = null;

            if(!Objects.isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    if (!Objects.isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    }
                    else {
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

                }
                finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }
            
            }
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processAgentVendor Exception: " + e.getMessage());
        }
        return response;
    }

 public Boolean processAgentContract(String businessUnit, AgentInfoDTO agentInfo, long logId)
            throws SQLException, IOException, Exception {
        Boolean response = false;

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Contract");
//            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;

//            if (agentOptions.contract.isEmpty()) {
//                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Contract filter 'Contract Set' is empty");
//                return false;
//            }

            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(businessUnit, "CONTRACT");
            lastRan = hostDateObj.getDateModified();

            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_CONTRACT_V ");
            //sql.append("where upper(CATEGORY_SET_NAME) = :categorySetName ");
            if (!Objects.isNull(lastRan)) {
                sql.append("and (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            Date hostRecordDate = null;
            //Date hostRecordDateSets = null;
            Date currentDate = null;

            if (!Objects.isNull(sessionFactoryORA)) {
                //Session session = HostConnectionUtils.getHostSession();
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    //@TODO add filter
                    //query.setParameter("categorySetName", agentOptions.contract);  //"PURCHASING"
                    if (!Objects.isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    }
                    else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }

                    currentDate = lastRan;

                    List<Object[]> hostContracts = query.list();
                    for (Object[] queryResult : hostContracts) {
                        hostRecordDate = (Date)queryResult[6];
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Contract record: ");
 
                        StgContract stgContract = new StgContract();
                        stgContract.setTransType("A");
                        stgContract.setrStatus("A");
                        stgContract.setBusinessUnit(businessUnit);
                        stgContract.setProject((String)queryResult[2]);
                        stgContract.setProjectDesc((String)queryResult[3]);
                        stgContract.setContract((String)queryResult[4]);
                        stgContract.setPriorityRating((String)queryResult[5]);
                        stgContract.setHostLastImportDate(dateUtils.getDateTime());
                        stgContract.setHostMrpType(agentInfo.getMrpType());
                        stgContract.setHostLastModifiedDate(hostRecordDate);
                        stgContract.setHostOrganization((String)queryResult[1]);

                        response = stgContractDAO.saveContract(stgContract, true, logId, agentInfo);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                 
                    }
                }
                finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Contract");
        }
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, 
                    "InterfaceOracleToTipQaDAO.processAgentContract Exception: " + e.getMessage());
        }
        return response;
    }


    public Boolean processAgentCustomer(String businessUnit, AgentInfoDTO agentInfo, long logId)
            throws SQLException, IOException, Exception {
        Boolean response = false;
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Customer");
            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
            if (agentOptions.custSitePhoneType.isEmpty() ) {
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
            if (!Objects.isNull(lastRan)) {
                sql.append("and (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            Date hostRecordDate = null;
            //Date hostRecordDateSets = null;
            Date currentDate = null;

            if (!Objects.isNull(sessionFactoryORA)) {
                //Session session = HostConnectionUtils.getHostSession();
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    //TODO Set filter
                    if (!Objects.isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    }
                    else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }

                    currentDate = lastRan;

                    List<Object[]> hostCustomer = query.list();
                    for (Object[] queryResult : hostCustomer) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Customer record: " + (String) queryResult[1]);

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
                }
                finally {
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
            if (!Objects.isNull(lastRan)) {
                sql.append("and (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            hostRecordDate = null;
            currentDate = null;

            if(!Objects.isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    //TODO SET FILTER
                    if (!Objects.isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    }
                    else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }
                    currentDate = lastRan;
                    List<Object[]> hostCustomerSites = query.list();
                    for (Object[] queryResult : hostCustomerSites) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Customer Sites record: " + (String) queryResult[2]);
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
                }
                finally {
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
            if (!Objects.isNull(lastRan)) {
                sql.append("and (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            hostRecordDate = null;
            currentDate = null;

            if(!Objects.isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    query.setParameter("agentCustSiteContactPhoneType", agentOptions.custSiteContactPhoneType);
                    query.setParameter("agentCustSiteContactFaxType", agentOptions.custSiteContactFaxType);
                    if (!Objects.isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    }
                    else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }
                    currentDate = lastRan;
                    List<Object[]> hostCustomerSiteContacts = query.list();
                    for (Object[] queryResult : hostCustomerSiteContacts) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Customer Site Contacts record: " + (String) queryResult[5]);
                        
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
                }
                finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Customer Site Contacts");
        }
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processAgentCustomerSite Exception: " + e.getMessage());
        }
        return response;
    }
}
