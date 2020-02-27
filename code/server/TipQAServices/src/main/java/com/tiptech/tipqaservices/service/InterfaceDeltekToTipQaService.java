// LINT_TAG 5EFDAB7B5EF579B46C9AAD7969927E8FB1BE1DEA6A19B12F23818E107C64FFBC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.GSerialAssignDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDeltekToTipQaDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.StgAslDAO;
import com.tiptech.tipqadatamodel.dao.StgBomDAO;
import com.tiptech.tipqadatamodel.dao.StgCommCodeDAO;
import com.tiptech.tipqadatamodel.dao.StgCustomerDAO;
import com.tiptech.tipqadatamodel.dao.StgDepartmentDAO;
import com.tiptech.tipqadatamodel.dao.StgItemMasterDAO;
import com.tiptech.tipqadatamodel.dao.StgOperationDAO;
import com.tiptech.tipqadatamodel.dao.StgPersonnelBumDAO;
import com.tiptech.tipqadatamodel.dao.StgPersonnelDAO;
import com.tiptech.tipqadatamodel.dao.StgPoLineDAO;
import com.tiptech.tipqadatamodel.dao.StgProjectDAO;
import com.tiptech.tipqadatamodel.dao.StgReceiverDAO;
import com.tiptech.tipqadatamodel.dao.StgRoutingDAO;
import com.tiptech.tipqadatamodel.dao.StgSerialNumDAO;
import com.tiptech.tipqadatamodel.dao.StgVendorDAO;
import com.tiptech.tipqadatamodel.dao.StgWoPickListDAO;
import com.tiptech.tipqadatamodel.dao.StgWorkCenterDAO;
import com.tiptech.tipqadatamodel.dao.StgWorkOrderDAO;
import com.tiptech.tipqadatamodel.dao.StgWorkOrderOperationStepsDAO;
import com.tiptech.tipqadatamodel.dao.StgWorkOrderRouteHeaderDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import com.tiptech.tipqadatamodel.domain.DeltekToQAOptions;
import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.StgBomLower;
import com.tiptech.tipqadatamodel.domain.StgBomUpper;
import com.tiptech.tipqadatamodel.domain.StgCommCode;
import com.tiptech.tipqadatamodel.domain.StgItemMaster;
import com.tiptech.tipqadatamodel.domain.IntSnTransTmp;
import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.GWorkOrderType;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.StgWorkOrder;
import com.tiptech.tipqadatamodel.domain.StgPoLineItemClause;
import com.tiptech.tipqadatamodel.domain.StgWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.StgAsl;
import com.tiptech.tipqadatamodel.domain.StgVendor;
import com.tiptech.tipqadatamodel.domain.StgVendorSites;
import com.tiptech.tipqadatamodel.domain.StgWoPickList;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.StgProject;
import com.tiptech.tipqadatamodel.domain.StgWorkOrderRouteHeader;
import com.tiptech.tipqadatamodel.domain.StgCustomer;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.StgDepartment;
import com.tiptech.tipqadatamodel.domain.StgWorkCenter;
import com.tiptech.tipqadatamodel.domain.StgPersonnel;
import com.tiptech.tipqadatamodel.domain.StgPersonnelBum;
import com.tiptech.tipqadatamodel.domain.WarehouseFilterItem;
import com.tiptech.tipqadatamodel.domain.OrganizationFilterItem;
import com.tiptech.tipqadatamodel.domain.StgSerialNum;
import com.tiptech.tipqadatamodel.domain.StgCustomerSites;
import com.tiptech.tipqadatamodel.domain.StgPoLineItem;
import com.tiptech.tipqadatamodel.domain.GClauseCode;
import com.tiptech.tipqadatamodel.domain.StgClauseCode;
import com.tiptech.tipqadatamodel.domain.StgRouting;
import com.tiptech.tipqadatamodel.domain.StgOperation;
import com.tiptech.tipqadatamodel.domain.StgReceiver;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.stereotype.Repository;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import java.io.IOException;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.ArrayList;
import java.util.Objects;
import java.util.StringJoiner;
import java.util.regex.Matcher;
import java.util.regex.Pattern;


import static java.util.Objects.isNull;

/**
 * @author muntasir
 */
@Repository(value = "InterfaceDeltekToTipQaService")
@Scope("singleton")
public class InterfaceDeltekToTipQaService extends InterfaceDeltekService {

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

    @Autowired
    private StgPoLineDAO stgPoLineDAO;

    @Autowired
    private StgDepartmentDAO stgDepartmentDAO;

    @Autowired
    private StgWorkCenterDAO stgWorkCenterDAO;

    @Autowired
    private StgPersonnelDAO stgPersonnelDAO;

    @Autowired
    private StgPersonnelBumDAO stgPersonnelBumDAO;

    private String DEFAULT_LAST_RUN = "1970-01-01 00:00:00";

    private SimpleDateFormat lastRunDateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss.SSS");

    private InterfaceDeltekToTipQaDAO interfaceDeltekToTipQaDAO;

    public Boolean processAgent(AgentProcessRequestDTO request) throws Exception {
        interfaceDeltekToTipQaDAO.getEBSConnection();
        return super.processAgent(request);
    }

    public StringBuilder appendLastRun(StringBuilder sql, Date lastRan) {
        if (!isNull(lastRan)) {
            sql.append(" AND (LAST_UPDATE_DATE > :lastRan) ");  
        }
        return sql;
    }

    @Override
    public Boolean processAgentBom(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;

        Date lastRan;
        Date hostRecordDate;
        Date currentDate = null;

        DeltekToQAOptions agentOptions;
        GHostTableDates hostDate;

        List<AgentLogDTO> logs = new ArrayList<>();
        try {

            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Bom");

            agentOptions = getDeltekOptions(agentInfo);

            if (agentOptions.companyID == null || agentOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "BOM filter 'Company Id' is empty");
                return false;
            }

            String[] organizationFilter = getOrganizationIDFilters(agentOptions);

            String BOMViewName = "TIPQA_BOM_V";
            StringJoiner sql = new StringJoiner(" ");
            sql.add("SELECT [LAST_UPDATE_DATE], [UL_PART_NUMBER], [UL_PART_REV], [LL_ORDER], [LL_PART_NUMBER], [LL_PART_REV], [LL_QUANTITY]")
                    .add(", [LL_QTY_TYPE], [LL_CUST_CODE], [LL_REF_DESIGNATOR], [TRACE_BY_SERIAL_NUMBER], [TRACE_BY_LOT_CODE]")
                    .add(", [TRACE_BY_DATE_CODE], [TRACE_BY_RECEIVER_NUMBER], [LL_COMPONENT_FIND_NUMBER]")
                    .add(", [LL_COMPONENT_LN_NUMBER], [LL_COMPONENT_TYPE], [LL_COMPONENT_RELEASE], [LL_COMPONENT_RELEASE_DATE], [LL_COMPONENT_BOM_CONFIG_ID]")
                    .add(", [LL_MAKE_BUY], [LL_EFFECT_START_DATE], [LL_EFFECT_END_DATE], [WORK_ORDER], [HOST_ORGANIZATION], [BOM_MEMO_TEXT]")
                    .add("FROM ")
                    .add(BOMViewName)
                    .add("WHERE 1=1");

            addHostOrganizationFilter(agentOptions, sql);

            hostDate = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "Bom");
            lastRan = hostDate.getDateModified();
            setLastUpdateDateFilter(lastRan, sql);

            SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryDel)) {
                Session session = sessionFactoryDel.openSession();
                try {

                    Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, BOMViewName, agentInfo);

                    if (!isMainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "BOM View: " + BOMViewName + " is missing");
                        session.close();
                        return false;
                    }

                    SQLQuery query = session.createSQLQuery(sql.toString());

                    addOrganizationQueryParamValue(agentOptions, query, organizationFilter);

                    lastRan = AgentUtil.setLastRanQueryParam(query, lastRan);
                    currentDate = lastRan;

                    List<Object[]> hostBomList = query.list();

                    if (hostBomList.size() < 1) {
                        session.close();
                        return true;
                    }

                    for (Object[] queryResult : hostBomList) {

                        hostRecordDate = DateUtils.getDateFromISOString(String.valueOf(queryResult[0]));

                        StgBomUpper stgBomUpper = new StgBomUpper();
                        stgBomUpper.generateDefaultValues(agentInfo);
                        stgBomUpper.setHostLastModifiedDate(hostRecordDate);
                        stgBomUpper.setWorkOrder(StringHelper.getStringValueFromQueryResult(queryResult[23], "N/A"));
                        stgBomUpper.setHostOrganization(StringHelper.getStringValueFromQueryResult(queryResult[24], ""));
                        stgBomUpper.setUlPartNumber(StringHelper.getStringValueFromQueryResult(queryResult[1]));
                        stgBomUpper.setUlPartRev(StringHelper.getStringValueFromQueryResult(queryResult[2], "N/A"));
                        stgBomUpper.setAttachmentGrp(0);

                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Bom record: " + stgBomUpper.getUlPartNumber(), logs);

                        response = stgBomDAO.saveBomUpper(stgBomUpper, true, logId, agentInfo, logs);


                        StgBomLower stgBomLower = new StgBomLower();
                        stgBomLower.generateDefaultValues(agentInfo);
                        stgBomLower.setBomUpperId(stgBomUpper.getBomUpperId());
                        stgBomLower.setLlComponentBomConfigId(StringHelper.getStringValueFromQueryResult(queryResult[19]));

                        BigDecimal llOrder = BigDecimal.ZERO;
                        Integer llOrderFromQuery = (Integer)(queryResult[3]);
                        if (llOrderFromQuery != null) {
                            llOrder = new BigDecimal(llOrderFromQuery);
                        }
                        stgBomLower.setLlOrder(llOrder);

                        stgBomLower.setLlPartNumber(StringHelper.getStringValueFromQueryResult(queryResult[4]));
                        stgBomLower.setLlPartRev(StringHelper.getStringValueFromQueryResult(queryResult[5]));
                        stgBomLower.setLlComponentFindNumber(StringHelper.getStringValueFromQueryResult(queryResult[14]));
                        stgBomLower.setLlQuantity(queryResult[6] == null ? null: (BigDecimal) queryResult[6]);
                        stgBomLower.setLlComponentReleaseDate((Date) queryResult[18]);
                        stgBomLower.setLlEffectStartDate((Date) queryResult[21]);
                        stgBomLower.setLlEffectEndDate((Date) queryResult[22]);
                        stgBomLower.setLlRefDesignator(StringHelper.getStringValueFromQueryResult(queryResult[9]));
                        stgBomLower.setLlQtyType(StringHelper.getStringValueFromQueryResult(queryResult[7]));
                        stgBomLower.setLlMakeBuy(StringHelper.getStringValueFromQueryResult(queryResult[20]));
                        stgBomLower.setLlComponentType(StringHelper.getStringValueFromQueryResult(queryResult[16]));
                        stgBomLower.setLlComponentLnNumber((long)(short)queryResult[15]);
                        stgBomLower.setLlComponentRelease(StringHelper.getStringValueFromQueryResult(queryResult[17]));
                        stgBomLower.setTraceByDateCode(StringHelper.getStringValueFromQueryResult(queryResult[12]));
                        stgBomLower.setTraceByLotCode(StringHelper.getStringValueFromQueryResult(queryResult[11]));
                        stgBomLower.setTraceByReceiverNumber(StringHelper.getStringValueFromQueryResult(queryResult[13]));
                        stgBomLower.setTraceBySerialNumber(StringHelper.getStringValueFromQueryResult(queryResult[10]));
                        stgBomLower.setSoftwareRequired("F");
                        stgBomLower.setSoftwareType("F");
                        stgBomLower.setTimeControlledItem("F");
                        stgBomLower.setTraceByHeatCode("F");
                        stgBomLower.setTraceByShelfLife("F");
                        stgBomLower.setTraceByUid("F");
                        stgBomLower.setTraceByWorkOrder("F");
                        stgBomLower.setAttachmentGrp(0);
                        stgBomLower.setItemType("F");

                        response = stgBomDAO.saveBomLower(stgBomLower, true, logId, agentInfo, logs);

                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDate, currentDate, lastRan);
                    session.close();
                }
            }

        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processAgentBom Exception: " + e.getMessage(), logs, stackTrace);
        } finally {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Bom", logs);
            agentLog.pushAgentLog(logs, true);
        }
        return response;
    }

    @Override
    public Boolean processAgentCommodity(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Commodity");

            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            if(agentOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Commodity filter 'companyID' is empty");
                return false;
            }

            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "COMMODITY");
            lastRan = hostDateObj.getDateModified();

            Date hostRecordDate = null;
            Date currentDate = null;
            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            if (!isNull(sessionFactoryDeltek)) {

                try {
                    String viewName = "TIPQA_COMM_CODE_V";
                    Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, viewName, agentInfo);

                    if (!isMainViewPresent) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Commodity View: " + viewName + " is missing", logs);
                        return false;
                    }

                    List<Object[]> hostCommodities = getCommodityData(viewName, lastRan, agentOptions, sessionFactoryDeltek);

                    if (isNull(lastRan)) {
                        lastRan = DateUtils.getDateFromISOString(DEFAULT_LAST_RUN);
                    }

                    currentDate = lastRan;

                    for (Object[] queryResult : hostCommodities) {

                        String commRefNum = (String) queryResult[0];
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Commodity record: " + commRefNum, logs);

                        StgCommCode stgCommodity = new StgCommCode();
                        stgCommodity.setCommRefNum(commRefNum);
                        stgCommodity.setCommDesc((String) queryResult[1]);
                        stgCommodity.setHostOrganization((String) queryResult[2]);
                        hostRecordDate = (Date) queryResult[3];

                        stgCommodity.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgCommodity.setHostLastImportDate(dateUtils.getDateTime());
                        stgCommodity.setHostMrpType(agentInfo.getMrpType());
                        stgCommodity.setHostLastModifiedDate(hostRecordDate);
                        stgCommodity.setTransType("A");
                        stgCommodity.setrStatus("A");

                        response = stgCommCodeDAO.saveCommodityCode(stgCommodity, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                }
            }

        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaDAO.processAgentCommodity Exception: " + e.getMessage(), logs, stackTrace);
            logger.error("InterfaceDeltekToTipQaDAO.processAgentCommodity Exception ", e);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Commodity");
        }
        return response;
    }

    private List<Object[]> getCommodityData(String viewName, Date lastRan, DeltekToQAOptions agentOptions, SessionFactory sessionFactoryDeltek) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select COMM_REF_NUM, ");
        sql.append(" COMM_DESC, ");
        sql.append(" HOST_ORGANIZATION, ");
        sql.append("TIME_STAMP ");
        sql.append("FROM ");

        sql.append(viewName);
        sql.append(" where HOST_ORGANIZATION = :compId ");
        if (!isNull(lastRan)) {
            sql.append(" AND (TIME_STAMP > :lastRan)");
        }

        Session session = null;
        List<Object[]> result;

        try {
            session = sessionFactoryDeltek.openSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            if (!isNull(lastRan)) {
                String lastRanString =  lastRunDateFormat.format(lastRan);
                query.setParameter("lastRan", lastRanString);
            }

            query.setParameter("compId", agentOptions.companyID);
            result = query.list();
        } finally {
            if (session != null) {
                session.close();
            }
        }

        return result;
    }

    private List<Object[]> getHostItemMasters(SessionFactory sessionFactory, DeltekToQAOptions agentOptions,
                                              String viewName, Date lastRan ) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select PART_TIME_STAMP,\n" +
                " ITEM_TIME_STAMP,\n" +
                " ITEM_CST_TIME_STAMP,\n" +
                " PART_NUMBER,\n" +
                " PART_PLANNER,\n" +
                " CLASS_CODE,\n" +
                " PART_REVISION,\n" +
                " PART_DESC,\n" +
                " PART_DESC2,  \n" +
                " PART_BUYER,\n" +
                " PROD_GROUP,\n" +
                " COMM_REF_NUM,\n" +
                " PART_STD_COST,\n" +
                " INV_CODE,\n" +
                " FACTORY_CODE,\n" +
                " SHELF_LIFE,\n" +
                " TRACE_BY_SERIAL_NUMBER,\n" +
                " TRACE_BY_LOT_CODE,\n" +
                " TRACE_BY_DATE_CODE,\n" +
                " TRACE_BY_RECEIVER_NUMBER, \n" +
                " UNIT_OF_MEASURE,\n" +
                " MODEL_NUMBER,\n" +
                " ITEM_MAKE,\n" +
                " ITEM_BUY,\n" +
                " INSP_REQUIRED, \n" +
                " RI_PLANNING_REQUIRED,\n" +
                " PART_REVISION_CTRLD,\n" +
                " HOST_ORGANIZATION from ");
        sql.append(viewName);
        sql.append(" WHERE 1=1 ");
        if (!agentOptions.companyID.isEmpty()) {
            sql.append(" AND HOST_ORGANIZATION = :hostOrganizationFilter ");
        }
        if (!isNull(lastRan)) {
            sql.append(" AND (ITEM_TIME_STAMP > :lastRan) ");
        }

        Session session = null;
        List<Object[]> hostItemMasters = new ArrayList<>();
        try {
            session = sessionFactory.openSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            if (!agentOptions.companyID.isEmpty()) {
                query.setParameter("hostOrganizationFilter", agentOptions.companyID);
            }
            if (!isNull(lastRan)) {
                String lastRanString = lastRunDateFormat.format(lastRan);
                query.setParameter("lastRan", lastRanString);
            }
            hostItemMasters = query.list();
        } finally {
            if(session != null) {
                session.close();
            }
        }
        return  hostItemMasters;
    }

    private void populateDefaultValuesForItemMaster(StgItemMaster stgItemMaster) {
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
        stgItemMaster.setTraceByShelfLife("F");
    }

    private void populateItemMasterFromView(StgItemMaster stgItemMaster, Object[] queryResult, boolean deltekRevisionInControl) {
        String partNumber = (String) queryResult[3];
        stgItemMaster.setHostOrganization(queryResult[27].toString());
        stgItemMaster.setPartNumber(partNumber);
        int fieldNo = 4;
        stgItemMaster.setPartPlanner((String) queryResult[fieldNo++]);
        stgItemMaster.setClassCode((String) queryResult[fieldNo++]);

        if(deltekRevisionInControl) {
            fieldNo++;
            stgItemMaster.setPartRevision(queryResult[26].toString());
        } else {
            stgItemMaster.setPartRevision((String) queryResult[fieldNo++]);
        }
        stgItemMaster.setPartDesc((String) queryResult[fieldNo++]);
        fieldNo++;
        stgItemMaster.setPartBuyer((String) queryResult[fieldNo++]);
        stgItemMaster.setProdGroup((String) queryResult[fieldNo++]);

        stgItemMaster.setCommRefNum((String) queryResult[fieldNo++]);
        BigDecimal partStdCost = (BigDecimal) queryResult[fieldNo++];
        stgItemMaster.setPartStdCost(partStdCost);
        stgItemMaster.setInvCode((String) queryResult[fieldNo++]);
        stgItemMaster.setFactoryCode((String) queryResult[fieldNo++]);
        Long selfLife = Long.valueOf(String.valueOf(queryResult[fieldNo++]));
        stgItemMaster.setShelfLife(selfLife);
        stgItemMaster.setTraceBySerialNumber((String) queryResult[fieldNo++]);
        stgItemMaster.setTraceByLotCode((String) queryResult[fieldNo++]);
        stgItemMaster.setTraceByDateCode(queryResult[fieldNo++].toString());
        stgItemMaster.setTraceByReceiverNumber(queryResult[fieldNo++].toString());
        stgItemMaster.setUnitOfMeasure(queryResult[fieldNo++].toString());
        stgItemMaster.setModelNumber((String) queryResult[fieldNo++]);
        stgItemMaster.setItemMake((String) queryResult[fieldNo++]);
        stgItemMaster.setItemBuy((String) queryResult[fieldNo++]);
        stgItemMaster.setInspRequired( (String) queryResult[fieldNo++]);
        stgItemMaster.setRiPlanningRequired((String) queryResult[fieldNo]);
    }

    @Override
    public Boolean processAgentItemMaster(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ItemMaster");
            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            if(agentOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Item Master filter 'companyID' is empty");
                return false;
            }
            String viewName =  "TIPQA_ITEM_MASTER_V";
            String tableName = "ITEM_MASTER";

            Boolean deltekRevisionInControl = agentOptions.revisionControl;
            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), tableName);
            lastRan = hostDateObj.getDateModified();

            Date hostRecordDate = null;
            Date currentDate = null;

            SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if(!isNull(sessionFactoryDel)) {
                try{
                    Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, viewName, agentInfo);

                    if (!isMainViewPresent) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Item Master View: " + viewName + " is missing", logs);
                        return false;
                    }

                    List<Object[]> hostItemMasters = getHostItemMasters(sessionFactoryDel, agentOptions, viewName, lastRan);
                    if(isNull(lastRan)) {
                        lastRan = DateUtils.getDateFromISOString(DEFAULT_LAST_RUN);
                    }
                    currentDate = lastRan;

                    for (Object[] queryResult : hostItemMasters) {
                        String partNumber = (String) queryResult[3];
                        hostRecordDate = (Date) queryResult[1];
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "ItemMaster record: " + partNumber, logs);
                        StgItemMaster stgItemMaster = new StgItemMaster();
                        populateItemMasterFromView(stgItemMaster,queryResult, deltekRevisionInControl);
                        populateDefaultValuesForItemMaster(stgItemMaster);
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
                }
            }
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaDAO.processAgentItemMaster Exception: " + e.getMessage(), logs, stackTrace);
            logger.error("InterfaceDeltekToTipQaDAO.processAgentItemMaster Exception ", e);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Item Master");
        }
        return response;
    }

    @Override
    public Boolean processAgentWorkOrder(AgentInfoDTO agentInfo, long logId) throws Exception{
        return this.processAgentWorkOrder(agentInfo, logId, null);
    }

    public Boolean processAgentWorkOrder(AgentInfoDTO agentInfo, long logId, String subAgentWorkOrder)      // subAgentWorkOrder is not null if its run from its subagent
            throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order");
            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;

            if(agentOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Work Order filter 'companyID' is empty");
                return false;
            }

            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);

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

            addOrganizationFilter(agentOptions, sql);
            addWareHouseFilter(agentOptions, sql);

            StringBuilder projectSql = new StringBuilder(1024);
            projectSql.append("select PROJECT from TIPQA_CONTRACT_V ");
            projectSql.append("where PROJECT = :projectId ");
            if (!agentOptions.companyID.isEmpty()) {
                projectSql.append("and HOST_ORGANIZATION in (:orgIds) ");
            }

            StringBuilder contractSql = new StringBuilder(1024);
            contractSql.append("select CONTRACT from G_PROJECT ");
            contractSql.append("where PROJECT = :project and (BUSINESS_UNIT in (:businessUnit)) ");

            if (!isNull(sessionFactoryDeltek)) {
                Session session = sessionFactoryDeltek.openSession();
                try {
                    boolean mainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, mainViewName, agentInfo);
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

                    setOrganizationFilterParameter(agentOptions, query);
                    setWareHouseFilterParameter(agentOptions, query);

                    currentDate = lastRan;

                    String project = null;
                    String contract = null;

                    SnSetup snSetup = stgWorkOrderDAO.getSnSetup(agentInfo.getBusinessUnit());

                    List<Object[]> hostWorkOrders = query.list();
                    for (Object[] queryResult : hostWorkOrders) {
                        hostRecordDate = (Date) queryResult[9];
                        project = (String) queryResult[3];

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
                        stgWorkOrder.setOrderQty((BigDecimal) queryResult[2]);
                        stgWorkOrder.setJobDate((Date) queryResult[4]);
                        stgWorkOrder.setSchCompleteDate((Date) queryResult[5]);
                        stgWorkOrder.setPlanner((String) queryResult[6]);
                        stgWorkOrder.setPartRevision((String) queryResult[7]);
                        stgWorkOrder.setPartStdCost((BigDecimal) queryResult[8]);
                        stgWorkOrder.setConfigEffDate((Date) queryResult[12]);
                        stgWorkOrder.setBomConfigId(StringHelper.getStringValueFromQueryResult(queryResult[13]));
                        stgWorkOrder.setWorkSupervisor(StringHelper.getStringValueFromQueryResult(queryResult[16]));
                        stgWorkOrder.setWorkOrderStatus(StringHelper.getStringValueFromQueryResult(queryResult[17], "REL"));
                        stgWorkOrder.setWarehouse((String) queryResult[23]);
                        stgWorkOrder.setWorkOrderType(StringHelper.getStringValueFromQueryResult(queryResult[25], "P"));

                        stgWorkOrder.setProject(project);
                        stgWorkOrder.setContract(contract);

                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "WorkOrder record: " + stgWorkOrder.getWorkOrder(), logs);

                        response = stgWorkOrderDAO.saveWorkOrder(stgWorkOrder, true, logId, agentInfo, logs);

                        // Process WO as LotCode subagent
                        processSubAgentWoAsLotCode(agentInfo, logId, snSetup, stgWorkOrder, logs);
                        processSubAgentWoSNAssign(agentInfo, logId, snSetup, stgWorkOrder, orgIds, logs);

                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } catch (Exception ex) {
                    ex.printStackTrace();
                    String stackTrace =  AgentUtil.getStackTraceMessage(ex);
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "InterfaceOracleToTipQaDAO.processAgentWorkOrder Exception: " + ex.getMessage(), logs, stackTrace);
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

                /*Work Order BOM*/
                processAgentWorkOrderBom(agentInfo, logId, agentOptions, logs);
            }
        } catch (Exception ex) {
            String stackTrace =  AgentUtil.getStackTraceMessage(ex);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaDAO.processAgentWorkOrder Exception: " + ex.getMessage(), logs, stackTrace);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order");
        }
        return response;
    }

    public Boolean processAgentWorkOrderBom(AgentInfoDTO agentInfo, long logId, DeltekToQAOptions agentOptions, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        try {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order BOM", logs);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WORK_ORDER");

            Date lastRan = hostDateObj.getDateModified();

            if (agentOptions.companyID == null || agentOptions.companyID.isEmpty()) {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Work Order BOM filter 'Company ID' is empty", logs);
                return false;
            }

            Date currentDate = null;
            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            String mainViewName = "TIPQA_WOBOM_UPPER_V";

            if (!isNull(sessionFactoryDeltek)) {
                Session session = sessionFactoryDeltek.openSession();
                try {
                    Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, mainViewName, agentInfo);
                    Boolean isDeletionViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, "TIPQA_WOBOM_DV", agentInfo);

                    if (!isMainViewPresent) {
                        String viewName = !isMainViewPresent ? "TIPQA_WOBOM_V" : "TIPQA_WOBOM_RDES_V";
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Work Order BOM View: " + viewName + " is missing");
                        session.close();
                        return false;
                    }

                    if (!isDeletionViewPresent) {
                        String viewName = "TIPQA_WOBOM_DV";
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Work Order BOM Deletion View: " + viewName + " is missing");
                    }

                    StringBuilder woBomUpperSql = new StringBuilder(1024);
                    woBomUpperSql.append("SELECT * FROM ( ");
                    woBomUpperSql.append(" SELECT * from TIPQA_WOBOM_UPPER_V ");
                    woBomUpperSql.append(" WHERE HOST_ORGANIZATION IN (:orgIds) ");
                    woBomUpperSql.append(" AND (TIME_STAMP > :lastRan) ");

                    if (isDeletionViewPresent) {
                        woBomUpperSql.append(" UNION SELECT * from TIPQA_WOBOM_DV ");
                        woBomUpperSql.append(" WHERE ORGANIZATION_ID IN (:orgIds) ");
                        woBomUpperSql.append(" AND (TIME_STAMP > :lastRan) ");

                    }

                    woBomUpperSql.append(" ) B ORDER BY B.UL_PART_NUMBER, B.UL_PART_REV, B.WORK_ORDER, B.BOM_CONFIG_ID ");

                    StringBuilder woBomLowerSql = new StringBuilder(1024);
                    woBomLowerSql.append("SELECT * FROM ( ");
                    woBomLowerSql.append(" SELECT * FROM TIPQA_WOBOM_LOWER_V ");
                    woBomLowerSql.append(" WHERE HOST_ORGANIZATION IN (:orgIds) ");
                    woBomLowerSql.append(" AND WORK_ORDER = :workOrder ");
                    woBomLowerSql.append(" ) L ");

                    Date hostRecordDate = null;

                    agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
                    String[] orgIds = getOrganizationIDFilters(agentOptions);

                    SQLQuery query = session.createSQLQuery(woBomUpperSql.toString());
                    query.setParameterList("orgIds", orgIds);

                    if (!isNull(lastRan)) {
                        String lastRanString = lastRunDateFormat.format(lastRan);
                        query.setParameter("lastRan", lastRanString);
                    } else {
                        lastRan = DateUtils.getDateFromISOString(DEFAULT_LAST_RUN);
                    }

                    currentDate = lastRan;

                    List<Object[]> hostWoBomUpperList = query.list();
                    for (Object[] upperQueryResult: hostWoBomUpperList) {
                        String workOrder = StringHelper.getStringValueFromQueryResult(upperQueryResult[2]);
                        String businessUnit = agentInfo.getBusinessUnit();

                        if (workOrderDAO.getGWorkOrder(workOrder, businessUnit) != null) {
                            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING, "Work Order BOM record coming to the interface before Work Order", logs);
                            continue;
                        }

                        hostRecordDate = (Date) upperQueryResult[5];

                        StgBomUpper stgBomUpper = new StgBomUpper();

                        stgBomUpper.setHostLastModifiedDate(hostRecordDate);
                        stgBomUpper.setHostLastImportDate(dateUtils.getDateTime());
                        stgBomUpper.setHostMrpType(agentInfo.getMrpType());
                        stgBomUpper.setHostOrganization(StringHelper.getStringValueFromQueryResult(upperQueryResult[7]));
                        stgBomUpper.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgBomUpper.setrStatus("A");
                        stgBomUpper.setTransType("A");

                        stgBomUpper.setUlPartNumber(StringHelper.getStringValueFromQueryResult(upperQueryResult[0]));
                        stgBomUpper.setAttachmentGrp((upperQueryResult[4] != null)? ((Integer) upperQueryResult[4]).longValue() : 0L);
                        stgBomUpper.setUlPartRev(StringHelper.getStringValueFromQueryResult(upperQueryResult[1]));
                        stgBomUpper.setWorkOrder(workOrder);
                        stgBomUpper.setUlBomMtsn((upperQueryResult[3] != null)? ((Integer) upperQueryResult[3]).longValue() : null);
                        stgBomUpper.setBomConfigId((upperQueryResult[10] != null)? Long.parseLong((String) upperQueryResult[10]) : null);

                        stgBomDAO.saveBomUpper(stgBomUpper, true, logId, agentInfo, logs);

                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Work Order Bom record: " + stgBomUpper.getUlPartNumber(), logs);

                        SQLQuery woBomLowerQuery = session.createSQLQuery(woBomLowerSql.toString());
                        woBomLowerQuery.setParameterList("orgIds", orgIds);
                        woBomLowerQuery.setParameter("workOrder", workOrder);

                        List<Object[]> hostWoBomLowerList = woBomLowerQuery.list();
                        for (Object[] lowerQueryResult : hostWoBomLowerList) {
                            StgBomLower stgBomLower = new StgBomLower();

                            stgBomLower.setBusinessUnit(businessUnit);
                            stgBomLower.setTransType("A");
                            stgBomLower.setrStatus("A");

                            stgBomLower.setBomUpperId(stgBomUpper.getBomUpperId());

                            stgBomLower.setLlOrder(BigDecimal.valueOf(((Short) lowerQueryResult[0]).longValue()));
                            stgBomLower.setLlPartNumber(StringHelper.getStringValueFromQueryResult(lowerQueryResult[1]));
                            stgBomLower.setTraceBySerialNumber(StringHelper.getStringValueFromQueryResult(lowerQueryResult[6]));
                            stgBomLower.setTraceByLotCode(StringHelper.getStringValueFromQueryResult(lowerQueryResult[7]));
                            stgBomLower.setTraceByDateCode((lowerQueryResult[8] != null)? String.valueOf(lowerQueryResult[8]) : "F");
                            stgBomLower.setTraceByReceiverNumber((lowerQueryResult[9] != null)? String.valueOf(lowerQueryResult[9]) : "F");
                            stgBomLower.setLlComponentRelease(StringHelper.getStringValueFromQueryResult(lowerQueryResult[14]));
                            stgBomLower.setTraceByUid((lowerQueryResult[20] != null)? String.valueOf(lowerQueryResult[20]) : "F");
                            stgBomLower.setTraceByHeatCode((lowerQueryResult[21] != null)? String.valueOf(lowerQueryResult[21]) : "F");
                            stgBomLower.setTraceByWorkOrder((lowerQueryResult[22] != null)? String.valueOf(lowerQueryResult[22]) : "F");
                            stgBomLower.setTraceByShelfLife(StringHelper.getStringValueFromQueryResult(lowerQueryResult[23]));
                            stgBomLower.setTimeControlledItem((lowerQueryResult[25] != null)? String.valueOf(lowerQueryResult[25]) : "F");
                            stgBomLower.setSoftwareRequired((lowerQueryResult[26] != null)? String.valueOf(lowerQueryResult[26]) : "F");
                            stgBomLower.setItemType(StringHelper.getStringValueFromQueryResult(lowerQueryResult[27]));
                            stgBomLower.setSoftwareType((lowerQueryResult[28] != null)? String.valueOf(lowerQueryResult[28]) : "F");
                            stgBomLower.setAttachmentGrp((lowerQueryResult[32] != null)? ((Integer) lowerQueryResult[32]).longValue() : 0L);

                            stgBomLower.setLlPartRev(StringHelper.getStringValueFromQueryResult(lowerQueryResult[2]));
                            stgBomLower.setLlQuantity((BigDecimal) lowerQueryResult[3]);
                            stgBomLower.setLlCustCode((lowerQueryResult[4] != null)? String.valueOf(lowerQueryResult[4]) : null);
                            stgBomLower.setLlRefDesignator(StringHelper.getStringValueFromQueryResult(lowerQueryResult[5]));
                            stgBomLower.setLlQtyType(StringHelper.getStringValueFromQueryResult(lowerQueryResult[10]));
                            stgBomLower.setLlComponentFindNumber(StringHelper.getStringValueFromQueryResult(lowerQueryResult[11]));
                            stgBomLower.setLlComponentLnNumber(((Short) lowerQueryResult[12]).longValue());
                            stgBomLower.setLlComponentType(StringHelper.getStringValueFromQueryResult(lowerQueryResult[13]));
                            stgBomLower.setLlComponentReleaseDate((lowerQueryResult[15] != null)? (Date) lowerQueryResult[15] : null);
                            stgBomLower.setLlComponentBomConfigId(StringHelper.getStringValueFromQueryResult(lowerQueryResult[16]));
                            stgBomLower.setLlMakeBuy(StringHelper.getStringValueFromQueryResult(lowerQueryResult[17]));
                            stgBomLower.setLlEffectStartDate((lowerQueryResult[18] != null)? (Date) lowerQueryResult[18] : null);
                            stgBomLower.setLlEffectEndDate((lowerQueryResult[19] != null)? (Date) lowerQueryResult[19] : null);
                            stgBomLower.setLifeCycleDuration((lowerQueryResult[24] != null)? ((Integer) lowerQueryResult[24]).longValue() : null);
                            stgBomLower.setPhantomNextAssembly(StringHelper.getStringValueFromQueryResult(lowerQueryResult[29]));
                            stgBomLower.setEcpNumber((lowerQueryResult[30] != null)? String.valueOf(lowerQueryResult[30]) : null);
                            stgBomLower.setLlCustMtsn((lowerQueryResult[31] != null)? ((Integer) lowerQueryResult[31]).longValue() : null);

                            stgBomDAO.saveBomLower(stgBomLower, true, logId, agentInfo, logs);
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
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaDAO.processAgentWorkOrderBom Exception: " + e.getMessage(), logs, stackTrace);
        } finally {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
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
        if (!(typeList.isEmpty() || typeList.get(0) == null)) {
            workOrderType = typeList.get(0);
        }

        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order SN Assign", logs);
        SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);
        Session session = sessionFactoryDeltek.openSession();
        try {
            autoAssignSerialToWorkOrder(agentInfo, workOrder, snSetup, itemMaster, buObject, logId, workOrderType);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order SN Assign", logs);
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processSubAgentWoSNAssign Exception: " + e.getMessage(), logs, stackTrace);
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
                    && workOrder.getOrderQty().compareTo(BigDecimal.ZERO) > 0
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
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order Picklist", logs);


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
                    
                    boolean mainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, mainViewName, agentInfo);
                    if (!mainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "Subagent WoPickList Error: " + mainViewName + " not found");
                        return false;
                    }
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
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Work Order Picklist record: " + queryResult[3].toString(), logs);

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
                        stgWoPickList.setQtyRequired((BigDecimal) queryResult[9]);
                        stgWoPickList.setQtyIssued((BigDecimal) queryResult[10]);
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
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaDAO.processSubagentWoPickList: " + e.getMessage(), logs, stackTrace);
        } finally {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order PickList", logs);
        }
        return response;
    }

    public Boolean processSubAgentWoAsLotCode(AgentInfoDTO agentInfo, long logId, SnSetup snSetup, StgWorkOrder workOrder, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        try {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order as LotCode", logs);

            GItemMaster itemMaster = stgWorkOrderDAO.getRouteInfo(workOrder.getPartNumber(), agentInfo.getBusinessUnit());
            GBusinessUnit buObject = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());

            if ("T".equals(buObject.getAutoCreateLotConfiguration()) &&
                    "T".equals(buObject.getWorkOrderAsLotCode()) &&
                    "T".equals(snSetup.getActivateTraceItemConfig()) &&
                    (itemMaster != null) && "T".equals(itemMaster.getConfigurationRequired()) &&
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
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaDAO.processSubAgentWoAsLotCode Exception: " + e.getMessage(), logs, stackTrace);
        } finally {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order as LotCode", logs);
        }
        return response;
    }

    public Boolean processSubAgentWoOperations(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws SQLException, IOException {
        // OPERATION
        Boolean response = false;
        try {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order Operation Subagent", logs);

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

            addOrganizationFilter(agentOptions, sql);
            addWareHouseFilter(agentOptions, sql);

            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryDeltek)) {
                Session session = sessionFactoryDeltek.openSession();
                try {
                    boolean mainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, mainViewName, agentInfo);
                    if (!mainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "SubAgentWoOperation Error: " + mainViewName + " not found");
                        return false;
                    }
                    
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

                    setOrganizationFilterParameter(agentOptions, query);
                    setWareHouseFilterParameter(agentOptions, query);

                    currentDate = lastRan;

                    List<Object[]> hostOperations = query.list();
                    for (Object[] queryResult : hostOperations) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Operation record: " + (String) queryResult[9], logs);

                        hostRecordDate = (Date) queryResult[0];

                        StgOperation stgOperation = new StgOperation();
                        stgOperation.setTransType("A");
                        stgOperation.setrStatus("A");
                        stgOperation.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgOperation.setHostMrpType(agentInfo.getMrpType());
                        stgOperation.setHostLastImportDate(dateUtils.getDateTime());
                        stgOperation.setHostLastModifiedDate(hostRecordDate);
                        stgOperation.setHostOrganization(queryResult[1].toString());
                        stgOperation.setOperationCode(StringHelper.getStringValueFromQueryResult(queryResult[9]));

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
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaDAO.processSubAgentWoOperation Exception: " + e.getMessage(), logs, stackTrace);
        } finally {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order Operation", logs);
        }
        return response;
    }

    public boolean processSubAgentWoRouting(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        boolean response = false;
        try {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order Routing", logs);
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

            if (!StringHelper.isNullorEmpty(agentOptions.organizationID)) {
                woRoutingSql.append(" AND R.ORG_ID IN :orgIdFilter ");
            }
            addWareHouseFilter(agentOptions, woRoutingSql);

            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryDeltek)) {
                Session session = sessionFactoryDeltek.openSession();
                try {
                    boolean mainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, mainViewName, agentInfo);
                    if (!mainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "WO Routing subagent Error: " + mainViewName + " not found");
                        session.close();
                        return false;
                    }
                    Boolean routingDeletionViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, "TIPQA_WO_ROUTING_DV", agentInfo);

                    if (routingDeletionViewPresent) {
                        woRoutingSql.append(" union select * from TIPQA_WO_ROUTING_DV ");
                    }
                    else{
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                           "Wo Rounting SubAgent Warning: " + "TIPQA_WO_ROUTING_DV" + " not found");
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
                    setOrganizationFilterParameter(agentOptions, query);
                    setWareHouseFilterParameter(agentOptions, query);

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

                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Work Order Routing record: " + queryResult[3].toString(), logs);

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

                        stgWorkOrderOperationSteps.setLaunchExternalType("N");
                        stgWorkOrderOperationSteps.setAltOperation("N");
                        stgWorkOrderOperationSteps.setOpControlInspection("F");
                        stgWorkOrderOperationSteps.setOpControlManufacturing("F");
                        stgWorkOrderOperationSteps.setOpControlOsp("F");

                        // set the header id
                        stgWorkOrderOperationSteps.setWorkOrderRouteHeaderId(routeHeaderId);

                        if (null != stgWorkOrderOperationSteps.getAltOperation()) {
                            stgWorkOrderOperationSteps.setOperationStatus(("Y".equals(stgWorkOrderOperationSteps.getAltOperation())) ? "A" : "W");
                        }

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
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaDAO.processSubagentWoRouting Exception: " + e.getMessage(), logs, stackTrace);
        } finally {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Wo Routing", logs);
        }
        return response;
    }

    @Override
    public Boolean processAgentASL(AgentInfoDTO agentInfo, long logId) throws Exception {
        boolean isSuccessful = false;

        Date lastRan;
        Date hostRecordDate;
        Date currentDate = null;

        DeltekToQAOptions agentOptions;
        GHostTableDates hostDate;

        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ASL Agent", logs);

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
                    Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, viewName, agentInfo);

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

                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, String.format("ASL Record: (%s, %s, %s, %s)",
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
                    String stackTrace =  AgentUtil.getStackTraceMessage(e);
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "Error in ASL Agent: " + e.getMessage(), logs, stackTrace);
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDate, currentDate, lastRan);
                    session.close();
                }
            }
        } catch (Exception ex) {
            String stackTrace =  AgentUtil.getStackTraceMessage(ex);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Error in ASL Agent: " + ex.getMessage(), logs, stackTrace);
        } finally {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed ASL Agent", logs);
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

    @Override
    public Boolean processAgentVendor(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;
        try {
            response = processVendor(agentInfo, logId);
            response = processSubAgentVendorSites(agentInfo, logId) && response;
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaDAO.processAgentVendor Exception: " + e.getMessage(), stackTrace);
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
        if(agentOptions.companyID.isEmpty()) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Vendor filter 'companyID' is empty");
            return false;
        }

        SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);
        final String viewName = "TIPQA_VENDOR_V";
        if(!isNull(sessionFactoryDel)) {
            Session session = sessionFactoryDel.openSession();
            try {
                StringBuilder sql = getVendorViewSql(viewName, lastRan);
                Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, viewName, agentInfo);
                if(!isMainViewPresent) {
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Vendor View: " + viewName + " is missing", logs);
                    return false;
                }

                SQLQuery query = session.createSQLQuery(sql.toString());
                String[] hostOrganizations = agentOptions.companyID.split(";");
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
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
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
        if(agentOptions.companyID.isEmpty()) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Vendor Sites filter 'companyID' is empty");
            return false;
        }
        SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);
        String deltekSupplierSiteCode =  agentOptions.siteCodeUFR;
        final String viewName = "TIPQA_VENDOR_SITES_V";
        if (!isNull(sessionFactoryDel)) {
            Session session = sessionFactoryDel.openSession();
            try {
                StringBuilder sql = getVendorViewSql(viewName, lastRan);
                Boolean viewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, viewName, agentInfo);
                if (!viewPresent) {
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Vendor Sites View: " + viewName + " is missing", logs);
                    return false;
                }
                SQLQuery query = session.createSQLQuery(sql.toString());
                String[] hostOrganizations = agentOptions.companyID.split(";");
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
                    if("T".equals(usageForReport) ||  (!isNull(deltekSupplierSiteCode) && siteCode.equals(deltekSupplierSiteCode)) ) {
                        vendorSites.setUseForReports("T");
                        List<StgVendorSites> stgVendorSites = stgVendorDAO.getVendorSites(agentInfo.getBusinessUnit(), vNumber);
                        for(StgVendorSites vSites : stgVendorSites) {
                            vSites.setUseForReports("F");
                            stgVendorDAO.saveVendorSites(vSites, false, logId, agentInfo, logs);
                        }
                    } else {
                        vendorSites.setUseForReports("F");
                    }
                    vendorSites.setBusinessUnit(agentInfo.getBusinessUnit());
                    vendorSites.setTransType("A");
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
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

    @Override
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

            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            if(agentOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Vendor filter 'companyID' is empty");
                return false;
            }

            String mainViewName = "TIPQA_PROJECT_V";
            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * from ");
            sql.append(mainViewName);
            sql.append(" WHERE HOST_ORGANIZATION = :hostOrganization ");
            addOrganizationFilter(agentOptions, sql);
            if (!isNull(lastRan)) {
                sql.append(" AND (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }



            if (!isNull(sessionFactoryDeltek)) {
                Session session = sessionFactoryDeltek.openSession();
                try {
                    boolean mainViewExists = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, mainViewName, agentInfo);
                    if (!mainViewExists) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Project View:" + mainViewName + " is missing");
                        session.close();
                        return false;
                    }
                    String lastRanString =  lastRunDateFormat.format(lastRan);
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    query.setParameter("hostOrganization", agentOptions.companyID);
                    setOrganizationFilterParameter(agentOptions,query);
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
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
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
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaDAO.processAgentProject Exception: " + e.getMessage(), logs, stackTrace);
        }
        finally{
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Project");
        }
        return response;
    }

    @Override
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
                    Boolean isCustomerViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, customerViewName, agentInfo);
                    Boolean isCustomerSiteViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, customerSiteViewName, agentInfo);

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
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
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
                    String stackTrace =  AgentUtil.getStackTraceMessage(e);
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "InterfaceOracleToTipQaDAO.processAgentCustomer Exception: " + e.getMessage(), logs, stackTrace);
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDate, currentDate, lastRan);
                    session.close();
                }
            }

            // CUSTOMER SITES
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Customer Sites", logs);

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
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Customer Sites record: " + queryResult[0], logs);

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
                    String stackTrace =  AgentUtil.getStackTraceMessage(e);
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "InterfaceOracleToTipQaDAO.processAgentCustomer Exception: " + e.getMessage(), logs, stackTrace);
                } finally {
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Customer Sites", logs);

                    interfaceDAO.setAgentHostTableDate(hostDate, currentDate, lastRan);
                    session.close();
                }
            }

        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processAgentCustomer Exception: " + e.getMessage(), logs, stackTrace);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Completed Customer");
        }
        return response;
    }

    @Override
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
                return  false;
            }
            String[] poLineTypes = agentOptions.pOLineTypes.split(";");

            String viewName = "TIPQA_PO_LINE_ITEM_V";
            StringBuilder sql = new StringBuilder(1204);
            sql = new StringBuilder(1024);
            sql.append("select * from ");
            sql.append(viewName);
            sql.append(" where HOST_ORGANIZATION = :compId ");
            sql.append(" and PO_LINE_TYPE in :poLineTypes ");
            if (!isNull(lastRan)) {
                sql.append(" and (LAST_UPDATE_DATE > :lastRan) ");
            }
            addWareHouseFilter(agentOptions, sql);
            
            String companyId = null;
            Date hostRecordDate = null;
            Date currentDate = null;
            SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryDel)) {
                Session session = sessionFactoryDel.openSession();
                try {
                    Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, viewName, agentInfo);

                    if (!isMainViewPresent) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Po Line View: " + viewName + " is missing", logs);
                        session.close();
                        return false;
                    }

                    SQLQuery query = session.createSQLQuery(sql.toString());
                    companyId = agentOptions.companyID;
                    query.setParameter("compId", companyId);
                    query.setParameterList("poLineTypes", poLineTypes);
                    setWareHouseFilterParameter(agentOptions, query);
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
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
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
                    sql.append(" where HOST_ORGANIZATION = :compId ");
                    sql.append("and PO_LINE_TYPE in (:poLineTypes) ");
                    sql.append("and WHSE_ID in (:whseIds) ");
                    if (!isNull(lastRan)) {
                        sql.append("and (LAST_UPDATE_DATE > :lastRan) ");
                    }
                    addWareHouseFilter(agentOptions, sql);

                    Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, viewName, agentInfo);

                    if (!isMainViewPresent) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Po Line View: " + viewName + " is missing", logs);
                        session.close();
                        return false;
                    }

                    SQLQuery query = session.createSQLQuery(sql.toString());
                    List<WarehouseFilterItem> wareHousesList = agentOptions.warehouses;
                    List<String> warehouses = new ArrayList<>();
                    for (WarehouseFilterItem warehouse : wareHousesList) {
                        warehouses.add(warehouse.filterField);
                    }
                    List<String> pOLineTypes = Arrays.asList(agentOptions.pOLineTypes.split(";"));
                    
                    query.setParameterList("whseIds", warehouses);
                    query.setParameterList("poLineTypes", pOLineTypes);
                    query.setParameter("compId", companyId);
                    setWareHouseFilterParameter(agentOptions,query);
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
                            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                    "GClauseCode does not exist for : " + clauseCode, logs);
                            continue;
                        }

                        String clauseDes = queryResults[6].toString();
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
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
                        
                        StgClauseCode stgClauseCode = new StgClauseCode();
                        stgClauseCode.setClauseCode(queryResults[5].toString());
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Clause Code record: " + stgClauseCode.getClauseCode(),logs);
                        stgClauseCode.setClauseDesc((String) queryResults[6]);
                        stgClauseCode.setClauseText((String) queryResults[7]);
                        stgClauseCode.setTransType("A");
                        stgClauseCode.setrStatus("A");
                        stgClauseCode.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgClauseCode.setHostLastImportDate(dateUtils.getDateTime());
                        hostRecordDate = (Date) queryResults[0];
                        stgClauseCode.setHostLastModifiedDate(hostRecordDate);
                        stgClauseCode.setHostOrganization( queryResults[9].toString());
                        stgClauseCode.setHostMrpType(agentInfo.getMrpType());

                        response = stgPoLineDAO.saveClauseCode(stgClauseCode, true, logId, agentInfo, logs);
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                    agentLog.pushAgentLog(logs, true);
                }
            }
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed PoLineItemClause");
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processAgentPoLine Exception: " + e.getMessage(), stackTrace);
        }
        return response;
    }

    @Override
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

            if (!StringHelper.isNullorEmpty(agentOptions.organizationID)) {
                sql.append(" AND R.ORG_ID IN :orgIdFilter ");
            }

            Date hostRecordDate = null;
            Date currentDate = null;

            if (!isNull(sessionFactoryDEL)) {
                Session session = sessionFactoryDEL.openSession();
                try {
                    String routeViewName = "TIPQA_ROUTINGS_V";
                    boolean mainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDEL, routeViewName, agentInfo);
                    if (!mainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "Routing agent Error: " + routeViewName + " not found");
                        return false;
                    }
                    String operationViewName="TIPQA_ROUTE_OPERATIONS_V";
                    mainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDEL, operationViewName, agentInfo);
                    if (!mainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "Routing agent Error: " + operationViewName + " not found");
                        return false;
                    }
                    
                    
                    SQLQuery query = session.createSQLQuery(sql.toString());

                    String[] organizationIds = getOrganizationIDFilters(agentOptions);
                    query.setParameterList("orgIds", organizationIds);
                    setOrganizationFilterParameter(agentOptions, query);

                    lastRan = AgentUtil.setLastRanQueryParam(query, lastRan);
                    currentDate = lastRan;

                    List<Object[]> hostRouting = query.list();

                    for (Object[] queryResult : hostRouting) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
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

                        stgRouting.setRoutingSequenceId(1L);

                        stgRouting.setSupersedePrev("F");
                        stgRouting.setLaunchExternalType("N");
                        stgRouting.setAltOperation("N");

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
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processAgentRouting Exception: " + e.getMessage(), logs, stackTrace);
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
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Operation Subagent", logs);

            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;

            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "OPERATION");
            lastRan = hostDateObj.getDateModified();

            StringBuilder sql = new StringBuilder(1024);
            String mainViewName = "TIPQA_OPERATION_V";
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
                    
                    boolean mainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDEL, mainViewName, agentInfo);
                    if (!mainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "SubAgentOperations Error: " + mainViewName + " not found");
                        return false;
                    }
                    
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    orgIds = getOrganizationIDFilters(agentOptions);
                    query.setParameterList("orgIds", orgIds);

                    lastRan = AgentUtil.setLastRanQueryParam(query, lastRan);

                    currentDate = lastRan;
                    List<Object[]> hostOperations = query.list();
                    for (Object[] queryResult : hostOperations) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Operation record: " + (String) queryResult[2], logs);

                        hostRecordDate = (Date) queryResult[0];

                        StgOperation stgOperation = new StgOperation();
                        stgOperation.setrStatus("A");
                        stgOperation.setTransType("A");
                        stgOperation.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgOperation.setHostMrpType(agentInfo.getMrpType());
                        stgOperation.setHostLastImportDate(dateUtils.getDateTime());
                        stgOperation.setHostLastModifiedDate(hostRecordDate);
                        stgOperation.setHostOrganization(queryResult[1].toString());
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
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processSubAgentOperation Exception: " + e.getMessage(), logs, stackTrace);
        } finally {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Operation", logs);
        }

        return response;
    }

    @Override
    public Boolean processAgentOperation(AgentInfoDTO agentInfo, long logId) {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Agent Operation", logs);
            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "OPERATION");
            lastRan = hostDateObj.getDateModified();

            StringBuilder sql = new StringBuilder(1024);
            sql.append("SELECT * FROM TIPQA_OPERATION_V ");
            sql.append(" WHERE 1 = 1 ");
            if (!agentOptions.companyID.isEmpty()) {
                sql.append(" AND HOST_ORGANIZATION IN (:orgIds) ");
            }
            if (!isNull(lastRan)) {
                sql.append(" AND (LAST_UPDATE_DATE > :lastRan) ");
            }

            Date hostRecordDate = null;
            Date currentDate = null;

            String[] orgIds;
            SessionFactory sessionFactoryDEL= HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryDEL)) {
                Session session = sessionFactoryDEL.openSession();
                String viewName = "TIPQA_OPERATION_V";
                Boolean isViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDEL, viewName, agentInfo);
                if (!isViewPresent) {
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Operation View: " + viewName + " is missing", logs);
                    session.close();
                    return false;
                }
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    orgIds = getOrganizationIDFilters(agentOptions);
                    query.setParameterList("orgIds", orgIds);

                    lastRan = AgentUtil.setLastRanQueryParam(query, lastRan);

                    currentDate = lastRan;
                    List<Object[]> hostOperations = query.list();
                    for (Object[] queryResult: hostOperations) {
                        hostRecordDate = (Date) queryResult[0];

                        StgOperation stgOperation = new StgOperation();
                        stgOperation.setrStatus("A");
                        stgOperation.setTransType("A");
                        stgOperation.setHostMrpType(agentInfo.getMrpType());
                        stgOperation.setHostLastImportDate(dateUtils.getDateTime());
                        stgOperation.setHostLastModifiedDate(hostRecordDate);
                        stgOperation.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgOperation.setHostOrganization((queryResult[1] != null) ? queryResult[1].toString() : "");
                        stgOperation.setOperationCode((queryResult[2] != null) ? queryResult[2].toString() : "");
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
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processAgentOperation Exception: " + e.getMessage(), logs, stackTrace);
        } finally {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Operation", logs);
        }
        return response;
    }

    @Override
    public Boolean processAgentRepairOrder(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;

        return response;
    }

    @Override
    public Boolean processAgentReceiver(AgentInfoDTO agentInfo, long logId)
            throws Exception{
        Boolean response = false;
        final String viewName = "TIPQA_RECEIVER_V";
        final String tableName = "RECEIVER";
        List<AgentLogDTO> logs = new ArrayList<>();
        DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
        if(isNull(agentOptions.substitutePartNumber) || agentOptions.substitutePartNumber.isEmpty()) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    " Parameter \"Substitute Value when Item Number is not provided on Receiver\" is not setup for processing RI in Deltek Receiver agent Options tab");
            return false;
        }

        if(agentOptions.companyID.isEmpty()) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Receiver filter 'companyID' is empty");
            return false;
        }
        Boolean unitOfMeasure = agentOptions.unitOfMeasureControl;
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Sub Agent Receiver");
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), tableName);
        Date lastRan = null;
        lastRan = hostDateObj.getDateModified();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select * from ");
        sql.append(viewName);
        sql.append(" where HOST_ORGANIZATION = :companyIdFilter ");
        addOrganizationFilter(agentOptions, sql);
        addWareHouseFilter(agentOptions, sql);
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

                Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, viewName,agentInfo);

                if (!isMainViewPresent) {
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Receiver View: " + viewName + " is missing", logs);
                    return false;
                }

                query.setParameter("companyIdFilter", agentOptions.companyID);
                setOrganizationFilterParameter(agentOptions,query);
                setWareHouseFilterParameter(agentOptions, query);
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

                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Receiver Record: Receiver Number: " + stgReceiver.getReceiverNum(),logs);

                    stgReceiver.setLocation((String) queryResult[33]);
                    String partNumber = (String) queryResult[9];
                    BigDecimal lotQty = (BigDecimal) queryResult[25];
                    BigDecimal lotQtyUom = (BigDecimal) queryResult[26];
                    if(!isNull(unitOfMeasure) && unitOfMeasure) {
                        stgReceiver.setLotQty(lotQtyUom);
                    } else {
                        stgReceiver.setLotQty(lotQty);
                    }
                    if(isNull(partNumber) && BigDecimal.ZERO.compareTo(lotQty) < 0) {
                        partNumber = agentOptions.substitutePartNumber;
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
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
                    if(BigDecimal.ZERO.compareTo(lotQty) >= 0) {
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
                    processSubAgentSerialNum(stgReceiver, agentInfo, sessionFactoryDel, logId, logs, unitOfMeasure);
                }
            } catch (Exception e) {
                String stackTrace =  AgentUtil.getStackTraceMessage(e);
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "InterfaceDeltekToTipQaDAO.processAgentReceiver Exception: " + e.getMessage(),logs, stackTrace);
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
                                           long logId, List<AgentLogDTO> logs, Boolean unitOfMeasure) throws Exception {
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
            Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, viewName, agentInfo);
            if (!isMainViewPresent) {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Receiver Sub Agent  View: " + viewName + " is missing", logs);
                return;
            }
            query.setParameter("receiverNum", stgReceiver.getReceiverNum());
            query.setParameter("hostOrganization", stgReceiver.getHostOrganization());
            List<Object[]> hostSerialNumbers = query.list();
            for(Object[] queryResult : hostSerialNumbers) {
                StgSerialNum serialNum = new StgSerialNum();
                serialNum.setReceiverNum(stgReceiver.getReceiverNum());
                serialNum.setDateCode((String) queryResult[1]);
                BigDecimal quantity = null;
                if(!isNull(unitOfMeasure) && unitOfMeasure) {
                    quantity = (BigDecimal) queryResult[3];
                } else {
                    quantity = (BigDecimal) queryResult[2];
                }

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
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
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

    @Override
    public Boolean processAgentDepartment(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        final String viewName = "TIPQA_DEPARTMENT_V";
        final String tableName = "DEPARTMENT";
        List<AgentLogDTO> logs = new ArrayList<>();
        DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
        if(agentOptions.companyID.isEmpty()) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Department filter 'companyID' is empty");
            return false;
        }
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Agent Department ");
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), tableName);
        Date lastRan = null;
        lastRan = hostDateObj.getDateModified();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select * from ");
        sql.append(viewName);
        sql.append(" where HOST_ORGANIZATION IN (:companyIdFilter) ");
        addOrganizationFilter(agentOptions, sql);
        if(!isNull(lastRan)) {
            sql.append(" and (TIME_STAMP > :lastRan)  ");
        }
        Date hostRecordDate = null;
        Date currentDate = null;
        SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);

        if(!isNull(sessionFactoryDeltek)) {
            Session session = sessionFactoryDeltek.openSession();
            try {
                SQLQuery query = session.createSQLQuery(sql.toString());

                Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, viewName, agentInfo);

                if (!isMainViewPresent) {
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Department View: " + viewName + " is missing", logs);
                    return false;
                }

                query.setParameterList("companyIdFilter", agentOptions.companyID.split(";"));
                setOrganizationFilterParameter(agentOptions,query);
                if (!isNull(lastRan)) {
                    String lastRanString = lastRunDateFormat.format(lastRan);
                    query.setParameter("lastRan", lastRanString);
                } else {
                    lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                }
                currentDate = lastRan;
                List<Object[]> hostDepartments = query.list();
                for(Object[] queryResult : hostDepartments) {
                    StgDepartment stgDepartment = new StgDepartment();
                    hostRecordDate = (Date) queryResult[0];

                    stgDepartment.generateDefaultValues(agentInfo);

                    stgDepartment.setHostOrganization(StringHelper.getStringValueFromQueryResult(queryResult[4]));
                    stgDepartment.setHostLastModifiedDate(hostRecordDate);

                    stgDepartment.setDeptNumber(StringHelper.getStringValueFromQueryResult(queryResult[1]));
                    stgDepartment.setDeptCode(StringHelper.getStringValueFromQueryResult(queryResult[2]));
                    stgDepartment.setDeptName(StringHelper.getStringValueFromQueryResult(queryResult[3]));

                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Department Record: Department Code: " + stgDepartment.getDeptCode(),logs);

                    response = stgDepartmentDAO.saveStgDepartment(stgDepartment, true, logId, agentInfo, logs);
                    if(hostRecordDate.after(currentDate)) {
                        currentDate = hostRecordDate;
                    }
                }
            } catch (Exception e) {
                String stackTrace =  AgentUtil.getStackTraceMessage(e);
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "InterfaceDeltekToTipQaDAO.processAgentDepartment Exception: " + e.getMessage(),logs, stackTrace);
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                agentLog.pushAgentLog(logs, true);
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Department");
            }
        }
        return  response;
    }

    @Override
    public Boolean processAgentWorkCenter(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        final String viewName = "TIPQA_WORK_CENTER_V";
        final String tableName = "DEPARTMENT";
        List<AgentLogDTO> logs = new ArrayList<>();
        DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
        if(agentOptions.companyID.isEmpty()) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Work Center filter 'companyID' is empty");
            return false;
        }
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Agent Work Center ");
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), tableName);
        Date lastRan = null;
        lastRan = hostDateObj.getDateModified();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select * from ");
        sql.append(viewName);
        sql.append(" where HOST_ORGANIZATION IN (:companyIdFilter) ");
        addOrganizationFilter(agentOptions, sql);
        if(!isNull(lastRan)) {
            sql.append(" and (TIME_STAMP > :lastRan)  ");
        }
        Date hostRecordDate = null;
        Date currentDate = null;
        SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);

        if(!isNull(sessionFactoryDeltek)) {
            Session session = sessionFactoryDeltek.openSession();
            try {
                SQLQuery query = session.createSQLQuery(sql.toString());

                Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, viewName, agentInfo);

                if (!isMainViewPresent) {
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Work Center View: " + viewName + " is missing", logs);
                    return false;
                }

                query.setParameterList("companyIdFilter", agentOptions.companyID.split(";"));
                setOrganizationFilterParameter(agentOptions,query);
                if (!isNull(lastRan)) {
                    String lastRanString = lastRunDateFormat.format(lastRan);
                    query.setParameter("lastRan", lastRanString);
                } else {
                    lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                }
                currentDate = lastRan;
                List<Object[]> hostWorkCenters = query.list();
                for(Object[] queryResult : hostWorkCenters) {
                    StgWorkCenter stgWorkCenter = new StgWorkCenter();
                    hostRecordDate = (Date) queryResult[0];

                    stgWorkCenter.generateDefaultValues(agentInfo);

                    stgWorkCenter.setHostOrganization(StringHelper.getStringValueFromQueryResult(queryResult[1]));
                    stgWorkCenter.setHostLastModifiedDate(hostRecordDate);
                    stgWorkCenter.setHostLastImportDate(dateUtils.getCurrentDBDate());
                    stgWorkCenter.setBusinessUnit(agentInfo.getBusinessUnit());
                    stgWorkCenter.setrStatus("A");
                    stgWorkCenter.setTransType("A");
                    stgWorkCenter.setHostMrpType(agentInfo.getMrpType());

                    stgWorkCenter.setWorkCenter(StringHelper.getStringValueFromQueryResult(queryResult[4]));
                    stgWorkCenter.setWcDesc(StringHelper.getStringValueFromQueryResult(queryResult[5]));

                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Work Center Record: Work Center: " + stgWorkCenter.getWorkCenter(),logs);

                    response = stgWorkCenterDAO.saveStgWorkCenter(stgWorkCenter, true, logId, agentInfo, logs);
                    if(hostRecordDate.after(currentDate)) {
                        currentDate = hostRecordDate;
                    }
                }
            } catch (Exception e) {
                String stackTrace =  AgentUtil.getStackTraceMessage(e);
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "InterfaceDeltekToTipQaDAO.processAgentWorkCenter Exception: " + e.getMessage(),logs, stackTrace);
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                agentLog.pushAgentLog(logs, true);
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Center");
                session.close();
            }
        }
        return  response;
    }

    @Override
    public Boolean processAgentPersonnel(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        final String viewName = "TIPQA_PERSONNEL_V";
        final String tableName = "PERSONNEL";
        List<AgentLogDTO> logs = new ArrayList<>();
        DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
        if(agentOptions.companyID.isEmpty()) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Personnel filter 'companyID' is empty");
            return false;
        }
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Agent Personnel ");
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), tableName);
        Date lastRan = null;
        lastRan = hostDateObj.getDateModified();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select * from ");
        sql.append(viewName);
        sql.append(" where HOST_ORGANIZATION IN (:companyIdFilter) ");
        if ( (agentOptions.organizationID != null) && (!agentOptions.organizationID.isEmpty())) {
            sql.append(" AND ORG_ID IN (:orgIdFilter) ");
        }
        if(!isNull(lastRan)) {
            /*TODO WHAT TIME_STAMP SHOULD BE USED*/
            sql.append(" and (EMPL_TIME_STAMP > :lastRan)  ");
        }
        Date hostRecordDate = null;
        Date currentDate = null;
        SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);

        if(!isNull(sessionFactoryDeltek)) {
            Session session = sessionFactoryDeltek.openSession();
            try {
                SQLQuery query = session.createSQLQuery(sql.toString());

                Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, viewName, agentInfo);

                if (!isMainViewPresent) {
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Personnel View: " + viewName + " is missing", logs);
                    return false;
                }

                query.setParameterList("companyIdFilter", agentOptions.companyID.split(";"));
                if ( (agentOptions.organizationID != null) && (!agentOptions.organizationID.isEmpty())) {
                    query.setParameterList("orgIdFilter", agentOptions.organizationID.split(";"));
                }
                if (!isNull(lastRan)) {
                    String lastRanString = lastRunDateFormat.format(lastRan);
                    query.setParameter("lastRan", lastRanString);
                } else {
                    lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                }
                currentDate = lastRan;
                List<Object[]> hostPersonnel = query.list();
                for(Object[] queryResult : hostPersonnel) {
                    StgPersonnel stgPersonnel = new StgPersonnel();
                    hostRecordDate = (Date) queryResult[0];
                    stgPersonnel.generateDefaultValues(agentInfo);
                    stgPersonnel.setDfltBusinessUnit(agentInfo.getBusinessUnit());
                    stgPersonnel.setTmAcRecord("T");
                    stgPersonnel.setShowStatus("F");
                    stgPersonnel.setReceiveAmEmail("F");
                    stgPersonnel.setReceiveCaEmail("F");
                    stgPersonnel.setReceiveChEmail("F");
                    stgPersonnel.setReceiveDmEmail("F");
                    stgPersonnel.setReceiveNcEmail("F");
                    stgPersonnel.setReceiveTmEmail("F");
                    stgPersonnel.setReceiveSprEmail("F");
                    stgPersonnel.setReceiveRiEmail("F");
                    stgPersonnel.setReceiveGtEmail("F");

                    stgPersonnel.setTmAcRecord((String) queryResult[3]);
                    stgPersonnel.setValidDl("F");
                    stgPersonnel.setDevPlanCreated("F");
                    stgPersonnel.setPersonnelId((String) queryResult[4]);
                    stgPersonnel.setFirstname((String) queryResult[5]);
                    stgPersonnel.setMiddleInitial((String) queryResult[6]);
                    stgPersonnel.setLastname((String) queryResult[7]);
                    stgPersonnel.setEmail((String) queryResult[8]);
                    stgPersonnel.setDateHired((Date) queryResult[9]);
                    stgPersonnel.setPhone((String) queryResult[10]);
                    stgPersonnel.setPhoneExtension((String) queryResult[11]);
                    stgPersonnel.setPersonnelType((String) queryResult[12]);
                    stgPersonnel.setPersonnelClass((String) queryResult[13]);
                    stgPersonnel.setLoginid((String) queryResult[14]);

                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Personnel Record: Personnel Type: " + stgPersonnel.getPersonnelType(),logs);

                    response = stgPersonnelDAO.saveOrUpdatePersonnel(stgPersonnel, true, logId, agentInfo, logs);
                    if(hostRecordDate.after(currentDate)) {
                        currentDate = hostRecordDate;
                    }
                }
                for(Object[] queryResult: hostPersonnel) {
                    StgPersonnelBum stgPersonnelBum = new StgPersonnelBum();
                    hostRecordDate = (Date) queryResult[0];
                    stgPersonnelBum.setrStatus("A");
                    stgPersonnelBum.setTransType("A");
                    stgPersonnelBum.setBusinessUnit(agentInfo.getBusinessUnit());
                    stgPersonnelBum.setAcAllowBuAccess((queryResult[16].equals("A")) ? "T" : "F");
                    stgPersonnelBum.setTmAllowBuAccess((queryResult[16].equals("A")) ? "T" : "F");
                    stgPersonnelBum.setTmSupervisor((String) queryResult[17]);
                    stgPersonnelBum.setDeptNum((String) queryResult[18]);                   
                    stgPersonnelBum.setInstructor("F");
                    stgPersonnelBum.setDeptNum((String) queryResult[18]);
                    stgPersonnelBum.setLoginid((String) queryResult[14]);
                    stgPersonnelBum.setInstructor("F");
                    stgPersonnelBum.setShowPartCost("F");
                    stgPersonnelBum.setProjectAccess("D");
                    stgPersonnelBum.setPrintPartCost("F");
                    stgPersonnelBum.setAcTrace("F");
                    stgPersonnelBum.setAmTrace("F");
                    stgPersonnelBum.setCaTrace("F");
                    stgPersonnelBum.setChTrace("F");
                    stgPersonnelBum.setDmTrace("F");
                    stgPersonnelBum.setGtTrace("F");
                    stgPersonnelBum.setIpTrace("F");
                    stgPersonnelBum.setNcTrace("F");
                    stgPersonnelBum.setPsTrace("F");
                    stgPersonnelBum.setRiTrace("F");
                    stgPersonnelBum.setSnTrace("F");
                    stgPersonnelBum.setSpcTrace("F");
                    stgPersonnelBum.setSrTrace("F");
                    stgPersonnelBum.setTmTrace("F");
                    stgPersonnelBum.setSprTrace("F");
                    stgPersonnelBum.setSfeTrace("F");
                    stgPersonnelBum.setPersonnelId((String) queryResult[4]);

                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Personnel Record: Personnel Dept Num: " + stgPersonnelBum.getDeptNum(),logs);

                    response = stgPersonnelBumDAO.saveOrUpdatePersonnelBum(stgPersonnelBum, true, logId, agentInfo, logs);
                    if(hostRecordDate.after(currentDate)) {
                        currentDate = hostRecordDate;
                    }
                }
            } catch (Exception e) {
                String stackTrace =  AgentUtil.getStackTraceMessage(e);
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "InterfaceDeltekToTipQaDAO.processAgentPersonnel Exception: " + e.getMessage(),logs, stackTrace);
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                agentLog.pushAgentLog(logs, true);
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Personnel");
                session.close();
            }
        }
        return  response;
    }

    private void addOrganizationFilter(DeltekToQAOptions agentOptions, StringBuilder str) {
        if (!StringHelper.isNullorEmpty(agentOptions.organizationID)) {
            str.append(" AND ORG_ID IN :orgIdFilter ");
        }
    }

    private void setOrganizationFilterParameter(DeltekToQAOptions agentOptions, SQLQuery query) {
        if (!agentOptions.organizations.isEmpty()) {
            List<String> orgList = new ArrayList<>();
            for(OrganizationFilterItem list : agentOptions.organizations) {
                orgList.add(list.filterField);
            }
            query.setParameterList("orgIdFilter", orgList);
        }
    }

    private void addWareHouseFilter(DeltekToQAOptions agentOptions, StringBuilder str) {
        if (!agentOptions.warehouses.isEmpty()) {
            str.append(" AND WHSE_ID IN :warehouseFilter ");
        }
    }

    private void setWareHouseFilterParameter(DeltekToQAOptions agentOptions, SQLQuery query) {
        if (!agentOptions.warehouses.isEmpty()) {
            List<String> wareHouseList = new ArrayList<>();
            for(WarehouseFilterItem item : agentOptions.warehouses) {
                wareHouseList.add(item.filterField);
            }
            query.setParameterList("warehouseFilter", wareHouseList);
        }
    }

}
