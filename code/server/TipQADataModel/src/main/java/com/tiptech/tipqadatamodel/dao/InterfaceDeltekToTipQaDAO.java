// LINT_TAG EA72C3215F470D2D592ACED5D16DF028D79438C5E34950EFD2D36583D4C14E21
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;
import com.tiptech.tipqadatamodel.domain.DeltekToQAOptions;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.StgItemMaster;
import com.tiptech.tipqadatamodel.domain.StgVendor;
import com.tiptech.tipqadatamodel.domain.StgVendorSites;
import com.tiptech.tipqadatamodel.domain.StgCommCode;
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
import org.hibernate.type.TimestampType;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import com.tiptech.tipqadatamodel.util.*;
import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import javax.persistence.TemporalType;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.StringJoiner;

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
    private StgItemMasterDAO stgItemMasterDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private StgVendorDAO stgVendorDAO;

    @Autowired
    private StgCommCodeDAO stgCommCodeDAO;

    private List<String> organizationIds;
    private List<String> operatingUnits;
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

            String viewName = "TIPQA_COMM_CODE_V";

            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * FROM ");
            sql.append(viewName);
            if (!isNull(lastRan)) {
                sql.append(" WHERE (TIME_STAMP > :lastRan)");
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

                    Boolean isMainViewPresent = isViewPresent(sessionFactoryDel, viewName);

                    if (!isMainViewPresent) {
                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Item Master View: " + viewName + " is missing", logs);
                        return false;
                    }

                    if (!agentOptions.companyID.isEmpty()) {
                        query.setParameter("hostOrganizationFilter", organizationFilter);
                    }
                    if (!isNull(lastRan)) {
                        String lastRanString =  new SimpleDateFormat("yyyy-MM-dd HH:mm:ss.SSS").format(lastRan);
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

        return isSuccessful;

    }

    private StringBuilder getVendorViewSql(String viewName, Date lastRan, GBusinessUnit gBusinessUnit, Boolean flag) {
        StringBuilder sql = new StringBuilder(1024);

        sql.append("select * from " );
        sql.append(viewName);
        //@TODO wait for confirmation
        //        sql.append(" where ( upper(ORG_ID) in :operatingUnits or  upper(ORG_ID) is NULL ) ");
//        if(!isNull(lastRan)) {
//            sql.append("and (LAST_UPDATE_DATE > :lastRan ) ");
//        }
//        if(flag) {
//            if ("T".equals(gBusinessUnit.getOraPurchaseSupplierOnly())) {
//                sql.append(" and (PURCHASING_SITE_FLAG = 'Y') ");
//            }
//            if ("T".equals(gBusinessUnit.getOraVendorSupplierOnly())) {
//                sql.append(" and (V_TYPE = 'VENDOR')");
//            }
//        }
        return sql;
    }

    public Boolean processAgentVendor(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;
        GBusinessUnit gBusinessUnit =  businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
        try {
            response = processVendor(agentInfo, logId, gBusinessUnit);
            response = processSubAgentVendorSites(agentInfo, logId, gBusinessUnit);
        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaDAO.processAgentVendor Exception: " + e.getMessage());
        }
        return response;
    }

    private Boolean processVendor(AgentInfoDTO agentInfo, long logId, GBusinessUnit gBusinessUnit) throws Exception {
        List<AgentLogDTO> logs = new ArrayList<>();
        Boolean response = false;
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Vendor");
            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "VENDOR");
            lastRan = hostDateObj.getDateModified();
            Date hostRecordDate = null;
            Date currentDate = null;
            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if(!isNull(sessionFactoryDel)) {
                Session session = sessionFactoryDel.openSession();
                try {
                    StringBuilder sql = getVendorViewSql("TIPQA_VENDOR_V", lastRan, gBusinessUnit,true );
                    if(isViewPresent(sessionFactoryDel,"TIPQA_VENDOR_DV")) {
                        sql.append(" UNION ALL ");
                        sql.append( getVendorViewSql("TIPQA_VENDOR_DV", lastRan, gBusinessUnit, true));
                    }
                    SQLQuery query = session.createSQLQuery(sql.toString());

                    //@TODO confirm filter

//                    operatingUnits = getOperatingUnits(sessionFactoryDel ,agentOptions.attachmentOrganization.split(";"));
//                    query.setParameterList("operatingUnits" ,operatingUnits);
//                    if (!isNull(lastRan)) {
//                        query.setParameter("lastRan", lastRan);
//                    } else {
//                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
//                    }
                    currentDate = lastRan;
                    List<Object[]> hostVendor = query.list();
                    for (Object[] queryResult : hostVendor) {
//                        hostRecordDate = (Date) queryResult[2]; //@TODO host date field
                        String vNumber = (String) queryResult[1];
                        String vType = (String) queryResult[3];
                        String vName = (String) queryResult[2];
//                        Date endDateActive = (Date) queryResult[7];
                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Vendor record: " + vNumber,logs);
                        StgVendor stgVendor = new StgVendor();
                        stgVendor.setTransType("A");
                        stgVendor.setvNumber(vNumber);
                        stgVendor.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgVendor.setvName(vName);
                        stgVendor.setvType(vType);
                        stgVendor.setSubtierType("P");

//                        if("T".equals(gBusinessUnit.getOraDeleteSupplier()) && !isNull(endDateActive) && endDateActive.compareTo(new Date()) <=0 ) {
//                            stgVendor.setrStatus("I");
//                        }
//                        else {
//                            stgVendor.setrStatus("A");
//                        }
                        //@TODO confrim value of R_Status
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
        }
        catch (Exception e) {
            throw e;
        }
        return response;
    }

    private Boolean processSubAgentVendorSites(AgentInfoDTO agentInfo, long logId, GBusinessUnit gBusinessUnit) throws Exception{
        List<AgentLogDTO> logs = new ArrayList<>();
        Boolean response = false;
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Vendor Sites");
            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "VENDOR_SITE");
            lastRan = hostDateObj.getDateModified();

            Date hostRecordDate = null;
            Date currentDate = null;
            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            if(!isNull(sessionFactoryDel)) {
                Session session = sessionFactoryDel.openSession();
                try{
                    StringBuilder sql = getVendorViewSql("TIPQA_VENDOR_SITES_V", lastRan, gBusinessUnit, true);
                    if(isViewPresent(sessionFactoryDel,"TIPQA_VENDOR_SITES_DV" )) {
                        sql.append(" UNION ALL ");
                        sql.append(getVendorViewSql("TIPQA_VENDOR_SITES_DV", lastRan, gBusinessUnit, true));
                    }
                    SQLQuery query = session.createSQLQuery(sql.toString());
//                    @TODO WAIT FOR FILTER CONFIRMATION
//                    operatingUnits = getOperatingUnits(sessionFactoryDel ,agentOptions.attachmentOrganization.split(";"));
//                    query.setParameterList("operatingUnits" ,operatingUnits);
//                    if (!isNull(lastRan)) {
//                        query.setParameter("lastRan", lastRan);
//                    } else {
//                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
//                    }
                    currentDate = lastRan;
                    List<Object[]> hostVendorSites = query.list();
                    for (Object[] queryResult : hostVendorSites) {
//                        hostRecordDate = (Date) queryResult[2];  @TODO WAIT FOR CONFIRMATION
//                        Date endDateActive= (Date) queryResult[20]; @TODO WAIT FOR CONFIRMATION. No end date active field
                        StgVendorSites vendorSites = new StgVendorSites();
                        vendorSites.setTransType("A");
                        String vNumber = (String) queryResult[0];
                        String siteCode = (String) queryResult[1];
                        vendorSites.setvNumber(vNumber);
                        vendorSites.setSiteCode(siteCode);
                        vendorSites.setAdd1((String) queryResult[2]);
                        vendorSites.setAdd2((String) queryResult[3]);
                        vendorSites.setAdd3((String) queryResult[4]);
                        vendorSites.setCity((String) queryResult[5]);
                        vendorSites.setState((String) queryResult[6]);
                        vendorSites.setZip((String) queryResult[7]);
                        vendorSites.setProvince((String) queryResult[8]);
                        vendorSites.setCounty((String) queryResult[9]);
                        vendorSites.setCountry((String) queryResult[10]);
                        vendorSites.setPhone((String) queryResult[11]);
                        vendorSites.setFax((String) queryResult[12]);
                        vendorSites.setWww((String) queryResult[13]);
                        vendorSites.setContact1((String)queryResult[14]);
                        vendorSites.setContact1Phone((String)queryResult[15]);
                        vendorSites.setContact1Email((String)queryResult[16]);
                        vendorSites.setContact2((String)queryResult[17]);
                        vendorSites.setContact2Phone((String)queryResult[18]);
                        vendorSites.setContact2Email((String)queryResult[19]);
                        vendorSites.setUseForReports((String) queryResult[20]);
                        vendorSites.setBusinessUnit(agentInfo.getBusinessUnit());
                        vendorSites.setTransType("A");

                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Vendor Site Record: vNumber :" +vNumber + " Site Code : "+siteCode  , logs);

//                        if("T".equals(gBusinessUnit.getOraDeleteSupplier()) && !isNull(endDateActive) && endDateActive.compareTo(new Date()) <=0 ) {
//                            vendorSites.setrStatus("I");
//                        }
//                        else {
//                            vendorSites.setrStatus("A");
//                        }
                        vendorSites.setrStatus("A"); //@TODO Confirm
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
        } catch (Exception e) {
            throw  e;
        }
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
