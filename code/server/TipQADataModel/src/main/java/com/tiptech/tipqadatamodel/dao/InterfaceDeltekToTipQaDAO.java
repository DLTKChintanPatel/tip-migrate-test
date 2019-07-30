// LINT_TAG 9743D568F610A4A015944B1FC68FB929B2B1184AAE56750819AF577D03AB5E5C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.DeltekToQAOptions;
import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.StgProject;
import com.tiptech.tipqadatamodel.domain.StgAsl;
import com.tiptech.tipqadatamodel.domain.StgCommCode;
import com.tiptech.tipqadatamodel.domain.StgItemMaster;
import com.tiptech.tipqadatamodel.domain.StgVendor;
import com.tiptech.tipqadatamodel.domain.StgVendorSites;
import com.tiptech.tipqadatamodel.domain.StgCustomer;
import com.tiptech.tipqadatamodel.domain.StgCustomerSites;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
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
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;
import java.util.ArrayList;
import java.util.StringJoiner;
import java.util.Arrays;
import com.tiptech.tipqadatamodel.domain.StgPoLineItem;
import com.tiptech.tipqadatamodel.domain.StgPoLineItemClause;
import com.tiptech.tipqadatamodel.domain.GClauseCode;

import static java.util.Objects.isNull;

/**
 * @author muntasir
 */
@Repository(value = "InterfaceDeltekToTipQaDAO")
@Transactional
public class InterfaceDeltekToTipQaDAO extends InterfaceERPToTipQaDAO {

    final static Logger logger = LogManager.getLogger(InterfaceDeltekToTipQaDAO.class);

    @Autowired
    private InterfaceDAO interfaceDAO;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private StgItemMasterDAO stgItemMasterDAO;

    @Autowired
    private StgProjectDAO stgProjectDAO;

    @Autowired
    private StgAslDAO stgAslDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private StgVendorDAO stgVendorDAO;

    @Autowired
    private StgCommCodeDAO stgCommCodeDAO;

    @Autowired
    private StgCustomerDAO stgCustomerDAO;
    
    @Autowired
    private StgPoLineDAO stgPoLineDAO;
    
    private List<String> organizationIds;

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
        List<AgentLogDTO> logs = new ArrayList<>();

        try {
            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "PURCHASE_ORDER");
            lastRan = hostDateObj.getDateModified();
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Po Line Item");

            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            if (agentOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Po Line filter 'companyID' is empty");
            }

            String viewName = "TIPQA_PO_LINE_ITEM_V";
            StringBuilder sql = new StringBuilder(1204);
            sql = new StringBuilder(1024);
            sql.append("select * from ");
            sql.append(viewName);
            sql.append(" where upper(HOST_ORGANIZATION) in ( :orgIds ) ");
            if (!isNull(lastRan)) {
                sql.append("and (LAST_UPDATE_DATE > :lastRan) ");
            }

            Date hostRecordDate = null;
            Date currentDate = null;
            SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryDel)) {
                Session session = sessionFactoryDel.openSession();
                try {
                    Boolean isMainViewPresent = isViewPresent(sessionFactoryDel, viewName, agentInfo);

                    if (!isMainViewPresent) {
                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Po Line View: " + viewName + " is missing", logs);
                        session.close();
                        return false;
                    }

                    SQLQuery query = session.createSQLQuery(sql.toString());
                    organizationIds = Arrays.asList(agentOptions.companyID.split(";"));
                    query.setParameterList("orgIds", organizationIds);
                    if (!isNull(lastRan)) {
                        String lastRanString = lastRunDateFormat.format(lastRan);
                        query.setParameter("lastRan", lastRanString);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }
                    currentDate = lastRan;

                    List<Object[]> poLines = query.list();
                    for (Object[] queryResult : poLines) {
                        String poNumber = (String) queryResult[4];
                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Po Line Item record: " + poNumber, logs);
                        StgPoLineItem stgPoLineItem = new StgPoLineItem();
                        String poLineStatus = queryResult[15].toString();
                        String orgId = queryResult[24].toString();
                        long poLine = ((Number) queryResult[6]).longValue();

                        if ("V".equals(poLineStatus)) {
                            stgPoLineItem.setrStatus("I");
                        } else {
                            stgPoLineItem.setrStatus("A");
                        }

                        hostRecordDate = (Date) queryResult[0];

                        stgPoLineItem.setHostLastModifiedDate(hostRecordDate);
                        stgPoLineItem.setHostOrganization(orgId);

                        long releaseNum = ((Number) queryResult[5]).longValue();
                        long shipmentNum = ((Number) queryResult[7]).longValue();

                        stgPoLineItem.setPoNumber(poNumber);
                        stgPoLineItem.setReleaseNum(releaseNum);
                        stgPoLineItem.setPoLine(poLine);
                        stgPoLineItem.setShipmentNum(shipmentNum);
                        stgPoLineItem.setShipmentQty(isNull(queryResult[8]) ? null : ((Number) queryResult[8]).longValue());
                        stgPoLineItem.setScheduleDate((Date) queryResult[9]);
                        stgPoLineItem.setDateMrpNeeded((Date) queryResult[10]);
                        stgPoLineItem.setDateOrgPromised((Date) queryResult[11]);
                        stgPoLineItem.setPartNumber((String) queryResult[12]);
                        stgPoLineItem.setPartRevision((String) queryResult[13]);
                        stgPoLineItem.setSupplier((String) queryResult[14]);
                        stgPoLineItem.setSiteCode((String) queryResult[28]);
                        stgPoLineItem.setSupplierPartNumber((String) queryResult[26]);
                        stgPoLineItem.setPoLineStatus(poLineStatus);
                        stgPoLineItem.setInspRequired((String) queryResult[16]);
                        stgPoLineItem.setPurchaseType((String) queryResult[19]);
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
                    agentLog.pushAgentLog(logs, true);
                }
            }
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Po Line Item");

            logs.clear();
            lastRan = null;
            hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "PO_LINE_CLAUSE");
            lastRan = hostDateObj.getDateModified();
            hostRecordDate = null;
            currentDate = null;
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started PoLineItemClause");

            if (!isNull(sessionFactoryDel)) {
                Session session = sessionFactoryDel.openSession();
                try {
                    viewName = "TIPQA_PO_LINE_CLAUSE_V";
                    sql = new StringBuilder(1024);
                    sql.append("select * from ");
                    sql.append(viewName);
                    sql.append(" where upper(HOST_ORGANIZATION) in ( :orgIds ) ");
                    if (!isNull(lastRan)) {
                        sql.append("and (LAST_UPDATE_DATE > :lastRan) ");
                    }

                    Boolean isMainViewPresent = isViewPresent(sessionFactoryDel, viewName, agentInfo);

                    if (!isMainViewPresent) {
                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Po Line View: " + viewName + " is missing", logs);
                        session.close();
                        return false;
                    }

                    SQLQuery query = session.createSQLQuery(sql.toString());

                    query.setParameterList("orgIds", organizationIds);
                    if (!isNull(lastRan)) {
                        String lastRanString = lastRunDateFormat.format(lastRan);
                        query.setParameter("lastRan", lastRanString);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }

                    currentDate = lastRan;

                    List<Object[]> hostQualityClause = query.list();

                    for (Object[] queryResults : hostQualityClause) {
                        String clauseCode = queryResults[5].toString();

                        GClauseCode gClauseCode = stgPoLineDAO.getClauseCode(agentInfo.getBusinessUnit(), clauseCode);
                        if (isNull(gClauseCode)) {
                            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                    "GClauseCode does not exist for : " + clauseCode, logs);
                            continue;
                        }

                        String clauseDes = queryResults[6].toString();
                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Po Line Item Clause record: " + clauseCode, logs);

                        StgPoLineItemClause stgPoLineItemClause = new StgPoLineItemClause();

                        Number poLine = (Number) queryResults[4];
                        hostRecordDate = (Date) queryResults[0];

                        stgPoLineItemClause.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgPoLineItemClause.setPoNumber(queryResults[3].toString());
                        stgPoLineItemClause.setPoLine(poLine.longValue());
                        stgPoLineItemClause.setClauseCode(clauseCode);
                        stgPoLineItemClause.setClauseDesc(clauseDes);
                        stgPoLineItemClause.setTransType("A");
                        stgPoLineItemClause.setrStatus("A");
                        stgPoLineItemClause.setReleaseNum(0);
                        stgPoLineItemClause.setShipmentNum(1);
                        stgPoLineItemClause.setHostLastImportDate(dateUtils.getDateTime());
                        stgPoLineItemClause.setHostMrpType(agentInfo.getMrpType());
                        stgPoLineItemClause.setHostLastModifiedDate(hostRecordDate);
                        stgPoLineItemClause.setHostOrganization(queryResults[9].toString());

                        response = stgPoLineDAO.savePoLineItemClasue(stgPoLineItemClause, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                    agentLog.pushAgentLog(logs, true);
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
        return response;
    }


    public Boolean processAgentReceiver(AgentInfoDTO agentInfo, long logId)
            throws Exception{
        Boolean response = false;
        return  response;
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

    private void addOrganizationQueryParamValue(DeltekToQAOptions agentOptions, SQLQuery query, String[] organizationFilter) {
        if (!StringHelper.isNullorEmpty(agentOptions.companyID)) {
            query.setParameterList("hostOrganizationFilter", organizationFilter);
        }
    }


}
