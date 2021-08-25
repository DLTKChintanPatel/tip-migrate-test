// LINT_TAG 369562AF5E6CF0523A077F2A6C93CEA7112B0C9227FA33C0E68542673380D20E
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
import com.tiptech.tipqadatamodel.dao.StgAltItemDAO;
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
import com.tiptech.tipqadatamodel.domain.DeltekToQAOptions;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GClauseCode;
import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.GWorkOrderType;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.IntSnTransTmp;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.StgAltItem;
import com.tiptech.tipqadatamodel.domain.StgAsl;
import com.tiptech.tipqadatamodel.domain.StgBomLower;
import com.tiptech.tipqadatamodel.domain.StgBomUpper;
import com.tiptech.tipqadatamodel.domain.StgClauseCode;
import com.tiptech.tipqadatamodel.domain.StgCommCode;
import com.tiptech.tipqadatamodel.domain.StgCustomer;
import com.tiptech.tipqadatamodel.domain.StgCustomerSites;
import com.tiptech.tipqadatamodel.domain.StgDepartment;
import com.tiptech.tipqadatamodel.domain.StgItemMaster;
import com.tiptech.tipqadatamodel.domain.StgOperation;
import com.tiptech.tipqadatamodel.domain.StgPersonnel;
import com.tiptech.tipqadatamodel.domain.StgPersonnelBum;
import com.tiptech.tipqadatamodel.domain.StgPoLineItem;
import com.tiptech.tipqadatamodel.domain.StgPoLineItemClause;
import com.tiptech.tipqadatamodel.domain.StgProject;
import com.tiptech.tipqadatamodel.domain.StgReceiver;
import com.tiptech.tipqadatamodel.domain.StgRouting;
import com.tiptech.tipqadatamodel.domain.StgSerialNum;
import com.tiptech.tipqadatamodel.domain.StgVendor;
import com.tiptech.tipqadatamodel.domain.StgVendorSites;
import com.tiptech.tipqadatamodel.domain.StgWoPickList;
import com.tiptech.tipqadatamodel.domain.StgWorkCenter;
import com.tiptech.tipqadatamodel.domain.StgWorkOrder;
import com.tiptech.tipqadatamodel.domain.StgWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.StgWorkOrderRouteHeader;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.SerialNumberRangeRequestDTO;
import com.tiptech.tipqaservices.dto.SerialNumberRangeResponseDTO;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Repository;

import java.io.IOException;
import java.math.BigDecimal;
import java.sql.Clob;
import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.Objects;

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

    @Autowired
    private InterfaceDeltekToTipQaDAO interfaceDeltekToTipQaDAO;

    @Autowired
    private StgAltItemDAO stgAltItemDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private SerialNumberRangeService serialNumberRangeService;

    public Boolean processAgentOnce(AgentProcessRequestDTO request) throws Exception {
        interfaceDeltekToTipQaDAO.getEBSConnection();
        return super.processAgentOnce(request);
    }

    private boolean isWorkOrderExist(String workOrder, String businessUnit) {
        GWorkOrders gWorkOrders = stgWorkOrderDAO.getWorkOrder(businessUnit, workOrder);
        if(isNull(gWorkOrders) || gWorkOrders.getGWorkOrdersPk() == 0) {
            StgWorkOrder stgWorkOrder = stgWorkOrderDAO.getStgWorkOrder(businessUnit, workOrder, "A");
            return !isNull(stgWorkOrder);
        }
        return true;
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

            String mainViewName = "TIPQA_BOM_V";
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);

            hostDate = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "BOM", interfaceTimeZoneId);
            lastRan = hostDate.getDateModified();

            SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryDel)) {
                Session session = sessionFactoryDel.openSession();
                try {


                    Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, mainViewName, agentInfo);

                    if (!isMainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "BOM View: " + mainViewName + " is missing");
                        session.close();
                        return false;
                    }

                    currentDate = lastRan;

                    List<Object[]> hostBomList = interfaceDeltekToTipQaDAO.getBOMDataFromView(mainViewName, lastRan,
                            agentOptions, sessionFactoryDel, agentInfo);

                    if (hostBomList.size() < 1) {
                        session.close();
                        return true;
                    }

                    for (Object[] queryResult : hostBomList) {

                        hostRecordDate = dateUtils.convertTimeZone((Date)(queryResult[0]), interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue());
                        StgBomUpper stgBomUpper = new StgBomUpper();
                        stgBomUpper.generateDefaultValues(agentInfo);
                        stgBomUpper.setHostLastModifiedDate(hostRecordDate);
                        stgBomUpper.setWorkOrder(StringHelper.getStringValueFromQueryResult(queryResult[23], "N/A"));
                        stgBomUpper.setHostOrganization(StringHelper.getStringValueFromQueryResult(queryResult[24], ""));
                        stgBomUpper.setUlPartNumber(StringHelper.getStringValueFromQueryResult(queryResult[1]));
                        stgBomUpper.setUlPartRev(StringHelper.getStringValueFromQueryResult(queryResult[2], "N/A"));
                        stgBomUpper.setHostLastImportDate(dateUtils.getCurrentUTCDate());
                        stgBomUpper.setAttachmentGrp(0);

                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Bom record: " + stgBomUpper.getUlPartNumber(), logs);

                        response = stgBomDAO.saveBomUpper(stgBomUpper, true, logId, agentInfo, logs);


                        StgBomLower stgBomLower = new StgBomLower();
                        stgBomLower.generateDefaultValues(agentInfo);
                        stgBomLower.setBomUpperId(stgBomUpper.getBomUpperId());
                        stgBomLower.setLlComponentBomConfigId(StringHelper.getStringValueFromQueryResult(queryResult[19]));


                        Number llOrder = ((Number) queryResult[3]);
                        if (llOrder != null) {
                            stgBomLower.setLlOrder(BigDecimal.valueOf(llOrder.longValue()));
                        } else {
                            stgBomLower.setLlOrder(BigDecimal.ZERO);
                        }

                        stgBomLower.setLlPartNumber(StringHelper.getStringValueFromQueryResult(queryResult[4]));
                        stgBomLower.setLlPartRev(StringHelper.getStringValueFromQueryResult(queryResult[5]));
                        stgBomLower.setLlComponentFindNumber(StringHelper.getStringValueFromQueryResult(queryResult[14]));
                        stgBomLower.setLlQuantity(queryResult[6] == null ? BigDecimal.ZERO: (BigDecimal) queryResult[6]);
                        stgBomLower.setLlComponentReleaseDate(dateUtils.convertTimeZone((Date) queryResult[18],
                                interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue()));
                        stgBomLower.setLlEffectStartDate((Date) queryResult[21]);
                        stgBomLower.setLlEffectEndDate((Date) queryResult[22]);
                        stgBomLower.setLlRefDesignator(StringHelper.getStringValueFromQueryResult(queryResult[9]));
                        stgBomLower.setLlQtyType(StringHelper.getStringValueFromQueryResult(queryResult[7]));
                        stgBomLower.setLlMakeBuy(StringHelper.getStringValueFromQueryResult(queryResult[20]));
                        stgBomLower.setLlComponentType(StringHelper.getStringValueFromQueryResult(queryResult[16]));

                        Number llComponentLnNumber = (Number) queryResult[15];
                        if(llComponentLnNumber != null) {
                            stgBomLower.setLlComponentLnNumber(llComponentLnNumber.longValue());
                        } else {
                            stgBomLower.setLlComponentLnNumber(0L);
                        }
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

                        if (canUpdateCurrentDate(hostRecordDate, currentDate)) {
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
                    "InterfaceDeltekToTipQAService.processAgentBom Exception: " + e.getMessage(), logs, stackTrace);
            logger.error("InterfaceDeltekToTipQAService.processAgentBom Exception ", e);;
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
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "COMMODITY", interfaceTimeZoneId);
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

                    List<Object[]> hostCommodities = interfaceDeltekToTipQaDAO.getCommodityData(viewName, lastRan, agentOptions,
                            sessionFactoryDeltek, agentInfo);

                    currentDate = lastRan;

                    for (Object[] queryResult : hostCommodities) {

                        String commRefNum = (String) queryResult[0];
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Commodity record: " + commRefNum, logs);

                        StgCommCode stgCommodity = new StgCommCode();
                        stgCommodity.setCommRefNum(commRefNum);
                        stgCommodity.setCommDesc(Objects.toString(queryResult[1], null));
                        stgCommodity.setHostOrganization(Objects.toString(queryResult[2], null));
                        hostRecordDate = dateUtils.convertTimeZone((Date) queryResult[3], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue());

                        stgCommodity.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgCommodity.setHostLastImportDate(dateUtils.getDateTime());
                        stgCommodity.setHostMrpType(agentInfo.getMrpType());
                        stgCommodity.setHostLastModifiedDate(hostRecordDate);
                        stgCommodity.setTransType("A");
                        stgCommodity.setrStatus("A");

                        response = stgCommCodeDAO.saveCommodityCode(stgCommodity, true, logId, agentInfo, logs);
                        if (canUpdateCurrentDate(hostRecordDate, currentDate)) {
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
                    "InterfaceDeltekToTipQAService.processAgentCommodity Exception: " + e.getMessage(), logs, stackTrace);
            logger.error("InterfaceDeltekToTipQAService.processAgentCommodity Exception ", e);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Commodity");
        }
        return response;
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
    }

    private void populateItemMasterFromView(StgItemMaster stgItemMaster, Object[] queryResult, boolean deltekRevisionInControl) {
        String partNumber = Objects.toString(queryResult[3], null);
        stgItemMaster.setHostOrganization(Objects.toString(queryResult[27], null));
        stgItemMaster.setPartNumber(partNumber);
        int fieldNo = 4;
        stgItemMaster.setPartPlanner(Objects.toString(queryResult[fieldNo++], null));
        stgItemMaster.setClassCode(Objects.toString(queryResult[fieldNo++], null));

        if(deltekRevisionInControl) {
            fieldNo++;
            stgItemMaster.setPartRevision(Objects.toString(queryResult[26], null));
        } else {
            stgItemMaster.setPartRevision(Objects.toString(queryResult[fieldNo++], null));
        }
        stgItemMaster.setPartDesc(Objects.toString(queryResult[fieldNo++], null));
        fieldNo++;
        stgItemMaster.setPartBuyer(Objects.toString(queryResult[fieldNo++], null));
        stgItemMaster.setProdGroup(Objects.toString(queryResult[fieldNo++], null));

        stgItemMaster.setCommRefNum(Objects.toString(queryResult[fieldNo++], null));
        BigDecimal partStdCost = (BigDecimal) queryResult[fieldNo++];
        stgItemMaster.setPartStdCost(partStdCost);
        stgItemMaster.setInvCode(Objects.toString(queryResult[fieldNo++], null));
        stgItemMaster.setFactoryCode(Objects.toString(queryResult[fieldNo++], null));
        Long selfLife = Long.valueOf(String.valueOf(queryResult[fieldNo++]));
        stgItemMaster.setShelfLife(selfLife);
        stgItemMaster.setTraceBySerialNumber(Objects.toString(queryResult[fieldNo++], null));
        stgItemMaster.setTraceByLotCode(Objects.toString(queryResult[fieldNo++], null));
        stgItemMaster.setTraceByDateCode(Objects.toString(queryResult[fieldNo++], null));
        stgItemMaster.setTraceByReceiverNumber(Objects.toString(queryResult[fieldNo++], null));
        stgItemMaster.setUnitOfMeasure(Objects.toString(queryResult[fieldNo++], null));
        stgItemMaster.setModelNumber(Objects.toString(queryResult[fieldNo++], null));
        stgItemMaster.setItemMake(Objects.toString(queryResult[fieldNo++], null));
        stgItemMaster.setItemBuy(Objects.toString(queryResult[fieldNo++], null));
        stgItemMaster.setInspRequired( Objects.toString(queryResult[fieldNo++], null));
        stgItemMaster.setRiPlanningRequired(Objects.toString(queryResult[fieldNo], null));
        fieldNo = 28;
	    stgItemMaster.setTraceByShelfLife(Objects.toString(queryResult[fieldNo], null));
    }

    public Boolean processItemMaster(AgentInfoDTO agentInfo, long logId)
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
            String partTableName = "ITEM_MASTER_PART_TIME";
            String itemTableName = "ITEM_MASTER_ITEM_TIME";
            String cstTableName = "ITEM_MASTER_CST_TIME";
            Boolean deltekRevisionInControl = agentOptions.revisionControl;

            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);

            GHostTableDates hostPartDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), partTableName, interfaceTimeZoneId);
            Date partLastRan = hostPartDateObj.getDateModified();

            GHostTableDates hostItemDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), itemTableName, interfaceTimeZoneId);
            Date itemLastRan = hostItemDateObj.getDateModified();

            GHostTableDates hostCstDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), cstTableName, interfaceTimeZoneId);
            Date cstLastRan = hostCstDateObj.getDateModified();

            Date hostPartRecordDate = null;
            Date hostItemRecordDate = null;
            Date hostCstRecordDate = null;

            Date currentPartDate = null;
            Date currentItemDate = null;
            Date currentCstDate = null;

            SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            if(!isNull(sessionFactoryDel)) {
                try{
                    Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, viewName, agentInfo);

                    if (!isMainViewPresent) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Item Master View: " + viewName + " is missing", logs);
                        return false;
                    }

                    List<Object[]> hostItemMasters = interfaceDeltekToTipQaDAO.getHostItemMasters(sessionFactoryDel, agentOptions, viewName,
                            itemLastRan, partLastRan, cstLastRan, agentInfo);

                    currentPartDate = partLastRan;
                    currentItemDate = itemLastRan;
                    currentCstDate = cstLastRan;

                    for (Object[] queryResult : hostItemMasters) {
                        hostPartRecordDate = dateUtils.convertTimeZone((Date) queryResult[0], interfaceTimeZoneId, "UTC");
                        hostItemRecordDate = dateUtils.convertTimeZone((Date) queryResult[2], interfaceTimeZoneId, "UTC");
                        hostCstRecordDate = dateUtils.convertTimeZone((Date) queryResult[3], interfaceTimeZoneId, "UTC");
                        String partNumber = (String) queryResult[3];
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "ItemMaster record: " + partNumber, logs);
                        StgItemMaster stgItemMaster = new StgItemMaster();
                        populateItemMasterFromView(stgItemMaster, queryResult, deltekRevisionInControl);
                        populateDefaultValuesForItemMaster(stgItemMaster);
                        stgItemMaster.generateDefaultValues(agentInfo);
                        stgItemMaster.setHostLastImportDate(dateUtils.getCurrentUTCDate());
                        stgItemMaster.setHostLastModifiedDate(hostItemRecordDate);

                        response = stgItemMasterDAO.saveItemMaster(stgItemMaster, true, logId, agentInfo, logs);
                        if (canUpdateCurrentDate(hostItemRecordDate, currentItemDate)) {
                            currentItemDate = hostItemRecordDate;
                        }
                        if (canUpdateCurrentDate(hostPartRecordDate, currentPartDate)) {
                            currentPartDate = hostPartRecordDate;
                        }
                        if(!isNull(hostCstRecordDate) && canUpdateCurrentDate(hostCstRecordDate, currentCstDate)) {
                            currentCstDate = hostCstRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostPartDateObj, currentPartDate, partLastRan);
                    interfaceDAO.setAgentHostTableDate(hostItemDateObj, currentItemDate, itemLastRan);
                    interfaceDAO.setAgentHostTableDate(hostCstDateObj, currentCstDate, cstLastRan);
                }
            }
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaService.processItemMaster Exception: " + e.getMessage(), logs, stackTrace);
            logger.error("InterfaceDeltekToTipQaService.processItemMaster Exception ", e);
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

    private void populateWorkOrderFromView(StgWorkOrder stgWorkOrder, Object[] queryResult, String businessUnit) {
        stgWorkOrder.setWorkOrder(Objects.toString(queryResult[0], null));
        stgWorkOrder.setPartNumber(Objects.toString(queryResult[1], null));
        stgWorkOrder.setOrderQty((BigDecimal) queryResult[2]);
        stgWorkOrder.setProject(Objects.toString(queryResult[3], null));
        stgWorkOrder.setJobDate((Date) queryResult[4]);
        stgWorkOrder.setSchCompleteDate((Date) queryResult[5]);
        stgWorkOrder.setPlanner(Objects.toString(queryResult[6], null));
        stgWorkOrder.setPartRevision(Objects.toString(queryResult[7], null));
        stgWorkOrder.setPartStdCost((BigDecimal) queryResult[8]);
        stgWorkOrder.setConfigEffDate((Date) queryResult[12]);
        stgWorkOrder.setBomConfigId(StringHelper.getStringValueFromQueryResult(queryResult[13]));
        stgWorkOrder.setHostOrganization(Objects.toString(queryResult[14], null));
        stgWorkOrder.setWorkSupervisor(StringHelper.getStringValueFromQueryResult(queryResult[16]));
        stgWorkOrder.setWorkOrderStatus(StringHelper.getStringValueFromQueryResult(queryResult[17], "REL"));
        stgWorkOrder.setWarehouse(Objects.toString(queryResult[23], null));
        stgWorkOrder.setWorkOrderType(StringHelper.getStringValueFromQueryResult(queryResult[25], "P"));
        stgWorkOrder.setWorkOrderNoteMtsn(memoService.saveMemo("G", businessUnit, Objects.toString(queryResult[26], null), 0L));
        stgWorkOrder.setMrpRouteRev(stgWorkOrder.getPartRevision());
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
            String tableName = "WORK_ORDER";
            String mainViewName = "TIPQA_WORK_ORDER_V";
            Date lastRan = null;
            Date hostRecordDate = null;
            Date currentDate = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), tableName, interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(agentInfo.getBusinessUnit());
            if (!isNull(sessionFactoryDeltek)) {
                try {
                    boolean mainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, mainViewName, agentInfo);
                    if (!mainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "Work Order agent Error: " + mainViewName + " not found");
                        return false;
                    }

                    SnSetup snSetup = stgWorkOrderDAO.getSnSetup(agentInfo.getBusinessUnit());

                    List<Object[]> hostWorkOrders = interfaceDeltekToTipQaDAO.getHostWorkOrder(sessionFactoryDeltek, agentOptions, mainViewName,
                            lastRan, subAgentWorkOrder, agentInfo);

                    currentDate = lastRan;
                    for (Object[] queryResult : hostWorkOrders) {
                        hostRecordDate = dateUtils.convertTimeZone((Date) queryResult[9], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue());
                        StgWorkOrder stgWorkOrder = new StgWorkOrder();
                        populateWorkOrderFromView(stgWorkOrder, queryResult, agentInfo.getBusinessUnit());
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "WorkOrder record: " + stgWorkOrder.getWorkOrder(), logs);
                        stgWorkOrder.generateDefaultValues(agentInfo);
                        stgWorkOrder.setHostLastImportDate(dateUtils.getDateTime());
                        stgWorkOrder.setHostLastModifiedDate(hostRecordDate);
                        GProject gContract = stgProjectDAO.getProject(agentInfo.getBusinessUnit() ,stgWorkOrder.getProject());
                        stgWorkOrder.setContract(gContract.getContract());

                        response = stgWorkOrderDAO.saveWorkOrder(stgWorkOrder, true, logId, agentInfo, logs);

                        processSubAgentWoAsLotCode(agentInfo, logId, snSetup, stgWorkOrder, logs);
                        processSubAgentWoSNAssign(agentInfo, logId, snSetup, stgWorkOrder, orgIds, logs);

                        if (!isNull(hostRecordDate) && canUpdateCurrentDate(hostRecordDate, currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } catch (Exception ex) {
                    ex.printStackTrace();
                    String stackTrace =  AgentUtil.getStackTraceMessage(ex);
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "InterfaceDeltekToTipQAService.processAgentWorkOrder Exception: " + ex.getMessage(), logs, stackTrace);
                    logger.error("InterfaceDeltekToTipQAService.processAgentWorkOrder Exception: ", ex);
                }  finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);

                }

                // WO Pick List
                if (agentOptions.activateWorkOrderPickList != null && agentOptions.activateWorkOrderPickList && isNull(subAgentWorkOrder)) {
                    response = processSubAgentWoPicklist(agentInfo, logId, logs);
                }

                // WO Routing
                if(isNull(subAgentWorkOrder)) {
                    processSubAgentWoRouting(agentInfo, logId, logs);
                }
                // WO Operations
                if(isNull(subAgentWorkOrder)) {
                    processSubAgentWoOperations(agentInfo, logId, logs);
                }
                /*Work Order BOM*/
                if(isNull(subAgentWorkOrder)) {
                    processAgentWorkOrderBom(agentInfo, logId, agentOptions, logs);
                }
            }
        } catch (Exception ex) {
            String stackTrace =  AgentUtil.getStackTraceMessage(ex);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQAService.processAgentWorkOrder Exception: " + ex.getMessage(), logs, stackTrace);
            logger.error("InterfaceDeltekToTipQAService.processAgentWorkOrder Exception: ", ex);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order");
        }
        return response;
    }



    private boolean populateBomUpperFormView(StgBomUpper stgBomUpper, Object[] upperQueryResult, AgentInfoDTO agentInfo,
                                             long logId, List<AgentLogDTO> logs, String interfaceTimeZoneId) {
        boolean response = true;
        stgBomUpper.setUlPartNumber(StringHelper.getStringValueFromQueryResult(upperQueryResult[0]));
        stgBomUpper.setUlPartRev(StringHelper.getStringValueFromQueryResult(upperQueryResult[1]));
        stgBomUpper.setWorkOrder(StringHelper.getStringValueFromQueryResult(upperQueryResult[2]));
        stgBomUpper.setUlBomMtsn((upperQueryResult[3] != null)? Long.valueOf(String.valueOf(upperQueryResult[3])) : null);
        stgBomUpper.setAttachmentGrp((upperQueryResult[4] != null)? Long.valueOf(String.valueOf(upperQueryResult[4])) : 0L);
        try {
            stgBomUpper.setBomConfigId((upperQueryResult[10] != null) ? Long.parseLong((String) upperQueryResult[10]) : null);
        }catch (Exception e) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    e.getMessage(), logs);
            logger.error(e);
            response = false;
        }
        stgBomUpper.setHostLastModifiedDate(dateUtils.convertTimeZone((Date) upperQueryResult[5], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue()));
        return response;
    }

    private Boolean processAgentWorkOrderBom(AgentInfoDTO agentInfo, long logId, DeltekToQAOptions agentOptions, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        try {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order BOM Upper", logs);
            String mainViewName = "TIPQA_WOBOM_UPPER_V";
            String lowerViewName = "TIPQA_WOBOM_LOWER_V";
            String tableName = "WORK_ORDER_BOM";
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), tableName, interfaceTimeZoneId);
            Date lastRan = hostDateObj.getDateModified();
            if (agentOptions.companyID == null || agentOptions.companyID.isEmpty()) {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Work Order BOM filter 'Company ID' is empty", logs);
                return false;
            }
            Date currentDate = null;
            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            if (!isNull(sessionFactoryDeltek)) {
                try {
                    Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, mainViewName, agentInfo);
                    Boolean lowerViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, lowerViewName, agentInfo);
                    if (!isMainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "Work Order BOM Upper View: " + mainViewName + " is missing");
                        return false;
                    }
                    if(!lowerViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,  //ERROR RETURN ? OR WARNING AND  PROCESS ONLY UPPER
                                "Work Order BOM Lower View: " + lowerViewName + " is missing");
                        return false;
                    }

                    List<Object[]> hostWoBomUpperList = interfaceDeltekToTipQaDAO.getHostWoBomUppers(sessionFactoryDeltek,
                            agentOptions, mainViewName, lastRan, agentInfo);

                    currentDate = lastRan;
                    Date hostRecordDate = null;
                    for (Object[] upperQueryResult : hostWoBomUpperList) {
                        StgBomUpper bomUpper = new StgBomUpper();
                        boolean shouldProcessRecord = populateBomUpperFormView(bomUpper, upperQueryResult, agentInfo, logId, logs, interfaceTimeZoneId);
                        if(shouldProcessRecord) {
                            String workOrder = bomUpper.getWorkOrder();
                            boolean isWorkOrderExist = isWorkOrderExist(workOrder, agentInfo.getBusinessUnit());
                            if (!isWorkOrderExist) {
    //                            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
    //                                    "Work Order BOM record coming to the interface before Work Order", logs);
    //                            continue;
//                                processAgentWorkOrder(agentInfo, logId, workOrder);
                                currentDate = null;
                                continue;
                            }
                            bomUpper.generateDefaultValues(agentInfo);
                            bomUpper.setHostLastImportDate(dateUtils.getCurrentUTCDate());
                            hostRecordDate = bomUpper.getHostLastModifiedDate();
                            stgBomDAO.saveBomUpper(bomUpper, true, logId, agentInfo, logs);
                            processWorkOrderBomLower(agentInfo, logId, agentOptions, logs, workOrder, lowerViewName, bomUpper.getBomUpperId());
                            if (!isNull(hostRecordDate) && !isNull(currentDate) && canUpdateCurrentDate(hostRecordDate, currentDate)) {
                                currentDate = hostRecordDate;
                            }
                        }
                    }
                    response = true;
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                }
            }
        }catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaService.processWorkOrderBomUpper Exception: " + e.getMessage(), logs, stackTrace);
            logger.error("InterfaceDeltekToTipQaService.processWorkOrderBomUpper Exception: ", e);

        } finally {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Completed Work Order Bom Upper", logs);
        }
        return response;
    }


    private void populateBomLowerIdFromView(StgBomLower stgBomLower, Object[] lowerQueryResult, String interfaceTimeZoneId) {
        if(lowerQueryResult != null && lowerQueryResult.length > 0) {
            Number llOrder = (Number) lowerQueryResult[0];
            if(llOrder != null) {
                stgBomLower.setLlOrder(BigDecimal.valueOf(llOrder.longValue()));
            } else {
                stgBomLower.setLlOrder(BigDecimal.ZERO);
            }

            stgBomLower.setLlPartNumber(StringHelper.getStringValueFromQueryResult(lowerQueryResult[1]));
            stgBomLower.setTraceBySerialNumber(StringHelper.getStringValueFromQueryResult(lowerQueryResult[6]));
            stgBomLower.setTraceByLotCode(StringHelper.getStringValueFromQueryResult(lowerQueryResult[7]));
            stgBomLower.setTraceByDateCode((lowerQueryResult[8] != null) ? String.valueOf(lowerQueryResult[8]) : "F");
            stgBomLower.setTraceByReceiverNumber((lowerQueryResult[9] != null) ? String.valueOf(lowerQueryResult[9]) : "F");
            stgBomLower.setLlComponentRelease(StringHelper.getStringValueFromQueryResult(lowerQueryResult[14]));
            stgBomLower.setTraceByUid((lowerQueryResult[20] != null) ? String.valueOf(lowerQueryResult[20]) : "F");
            stgBomLower.setTraceByHeatCode((lowerQueryResult[21] != null) ? String.valueOf(lowerQueryResult[21]) : "F");
            stgBomLower.setTraceByWorkOrder((lowerQueryResult[22] != null) ? String.valueOf(lowerQueryResult[22]) : "F");
            stgBomLower.setTraceByShelfLife(StringHelper.getStringValueFromQueryResult(lowerQueryResult[23]));
            stgBomLower.setTimeControlledItem((lowerQueryResult[25] != null) ? String.valueOf(lowerQueryResult[25]) : "F");
            stgBomLower.setSoftwareRequired((lowerQueryResult[26] != null) ? String.valueOf(lowerQueryResult[26]) : "F");
            stgBomLower.setItemType(StringHelper.getStringValueFromQueryResult(lowerQueryResult[27]));
            stgBomLower.setSoftwareType((lowerQueryResult[28] != null) ? String.valueOf(lowerQueryResult[28]) : "F");
            stgBomLower.setAttachmentGrp((lowerQueryResult[32] != null) ? Long.valueOf(String.valueOf(lowerQueryResult[32])) : 0L);
            stgBomLower.setLlPartRev(StringHelper.getStringValueFromQueryResult(lowerQueryResult[2]));
            stgBomLower.setLlQuantity(lowerQueryResult[3] == null ? BigDecimal.ZERO: (BigDecimal) lowerQueryResult[3]);
            stgBomLower.setLlCustCode((lowerQueryResult[4] != null) ? String.valueOf(lowerQueryResult[4]) : null);
            stgBomLower.setLlRefDesignator(StringHelper.getStringValueFromQueryResult(lowerQueryResult[5]));
            stgBomLower.setLlQtyType(StringHelper.getStringValueFromQueryResult(lowerQueryResult[10]));
            stgBomLower.setLlComponentFindNumber(StringHelper.getStringValueFromQueryResult(lowerQueryResult[11]));
            stgBomLower.setLlComponentLnNumber(lowerQueryResult[12] == null ? null : Long.valueOf(String.valueOf(lowerQueryResult[12])));
            stgBomLower.setLlComponentType(StringHelper.getStringValueFromQueryResult(lowerQueryResult[13]));
            stgBomLower.setLlComponentReleaseDate(dateUtils.convertTimeZone((Date) lowerQueryResult[15], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue()));
            stgBomLower.setLlComponentBomConfigId(StringHelper.getStringValueFromQueryResult(lowerQueryResult[16]));
            stgBomLower.setLlMakeBuy(StringHelper.getStringValueFromQueryResult(lowerQueryResult[17]));
            stgBomLower.setLlEffectStartDate((lowerQueryResult[18] != null) ? (Date) lowerQueryResult[18] : null);
            stgBomLower.setLlEffectEndDate((lowerQueryResult[19] != null) ? (Date) lowerQueryResult[19] : null);
            stgBomLower.setLifeCycleDuration((lowerQueryResult[24] != null) ? Long.valueOf(String.valueOf(lowerQueryResult[24])) : null);
            stgBomLower.setPhantomNextAssembly(StringHelper.getStringValueFromQueryResult(lowerQueryResult[29]));
            stgBomLower.setEcpNumber((lowerQueryResult[30] != null) ? String.valueOf(lowerQueryResult[30]) : null);
            stgBomLower.setLlCustMtsn((lowerQueryResult[31] != null) ? Long.valueOf(String.valueOf(lowerQueryResult[31])) : null);
        }
    }

    public Boolean processWorkOrderBomLower(AgentInfoDTO agentInfo, long logId, DeltekToQAOptions agentOptions, List<AgentLogDTO> logs,
                                            String workOrder,String viewName, long bomUpperId) {
        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "Started Work Order Bom Lower", logs);
        Boolean response = false;
        String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
        try {
            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            if (!isNull(sessionFactoryDeltek)) {
                List<Object[]> hostWoBomLowerList = interfaceDeltekToTipQaDAO.getHostWorkOrderBomLowers(sessionFactoryDeltek, agentOptions, viewName, workOrder);
                for (Object[] lowerQueryResult : hostWoBomLowerList) {
                    StgBomLower stgBomLower = new StgBomLower();
                    stgBomLower.generateDefaultValues(agentInfo);
                    stgBomLower.setBomUpperId(bomUpperId);
                    populateBomLowerIdFromView(stgBomLower, lowerQueryResult, interfaceTimeZoneId);
                    response = stgBomDAO.saveBomLower(stgBomLower, true, logId, agentInfo, logs);
                }
            }
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaService.processWorkOrderBomLower Exception: " + e.getMessage(), logs, stackTrace);
            logger.error("InterfaceDeltekToTipQaService.processWorkOrderBomLower Exception: ", e);

        } finally {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Completed Work Order Bom Lower", logs);
        }
        return response;
    }

    private void populateSnTranStampDefaultValues(IntSnTransTmp intSnTransTmp, AgentInfoDTO agentInfo) {
        intSnTransTmp.setHostMrpType(agentInfo.getMrpType());
        intSnTransTmp.setOperator(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
        intSnTransTmp.setFromHost("T");
        intSnTransTmp.setBusinessUnit(agentInfo.getBusinessUnit());
        intSnTransTmp.setrStatus("A");
    }

    public Boolean processSubAgentWoSNAssign(AgentInfoDTO agentInfo, long logId, SnSetup snSetup, StgWorkOrder workOrder,
                                             String[] orgIds, List<AgentLogDTO> logs) throws Exception {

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
                    "InterfaceDeltekToTipQAService.processSubAgentWoSNAssign Exception: " + e.getMessage(), logs, stackTrace);
        } finally {
            session.close();
        }
        return true;
    }


    @Override
    public Boolean processAgentSnAssign(AgentInfoDTO agentInfo, long logId) throws Exception {

        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started SN Assign");
            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            if(agentOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Sn Assign 'companyID' is empty");
                return false;
            }
            GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
            String tableName = "SNAssign";
            String viewName = "TIPQA_SERIALNUMBER_ASSIGN_V";
            Date lastRan = null;
            Date hostRecordDate = null;
            Date currentDate = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), tableName, interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();

            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            if(!isNull(sessionFactoryDeltek)) {
                try {
                    boolean isViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, viewName, agentInfo);
                    if(!isViewPresent) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "SN Assign View: " + viewName + " is missing", logs);
                        return false;
                    }

                    List<Object[]> hostSnAssign = interfaceDeltekToTipQaDAO.getHostSnAssgign(sessionFactoryDeltek, agentOptions,
                            viewName, lastRan, agentInfo);

                    currentDate = lastRan;
                    for(Object[] queryResult: hostSnAssign) {
                        IntSnTransTmp intSnTransTmp = new IntSnTransTmp();
                        populateSnTranStampFromView(intSnTransTmp, queryResult, interfaceTimeZoneId);
                        populateSnTranStampDefaultValues(intSnTransTmp, agentInfo);
                        String partNumber = intSnTransTmp.getPartNumber();
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                                "Sn Assign record, Part Number : "+partNumber, logs);
                        GItemMaster itemMaster = itemDAO.getItemMaster(partNumber, agentInfo.getBusinessUnit());
                        if(itemMaster == null) {
                            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                    "No item master record is found for Part Number : "+ partNumber, logs);
                            continue;
                        }
                        if("I".equals(itemMaster.getAutoGenSerialNumber())) {
                            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
                                    "Part Number " + partNumber + " is set to Auto-Generate Serial Number in TIPQA. " +
                                            "Serial Numbers from Costpoint will be ignored.'", logs);
                            continue;
                        }
                        if("T".equals(gBusinessUnit.getAutoCreateConfiguration()) && "T".equals(itemMaster.getConfigurationRequired())) {
                            intSnTransTmp.setCreateConfiguration("T");
                        } else {
                           intSnTransTmp.setCreateConfiguration("F");
                        }
                        intSnTransTmp.setHostLastImportDate(dateUtils.getDateTime());
                        businessUnitDAO.saveOrUpdateObject(intSnTransTmp);
                        hostRecordDate = dateUtils.convertTimeZone((Date) queryResult[3], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue());
                        if(!isNull(hostRecordDate) && canUpdateCurrentDate(hostRecordDate, currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                }finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                }
            }

        } catch (Exception e) {
            String stackTrace = AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaService.processAgentSNAssign Exception: " + e.getMessage(), logs, stackTrace);
            logger.error("InterfaceDeltekToTipQaService.processAgentSNAssign Exception: ", e);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Completed SN Assign");

        }
        return response;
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
        if (itemMaster == null) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    String.format("(Work Order: %s) Unable to auto assign work order serial numbers because Item Master record for %s could not found",
                            workOrder.getWorkOrder(), workOrder.getPartNumber()));
            return false;
        }

        if ("F".equals(itemMaster.getSerialNumberUniqueness()) && partFamily == null) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The PartFamily %s from Work Order Part not found in the Item Master",
                            workOrder.getWorkOrder(), itemMaster.getPartFamily()));
            return false;
        }

        GItemMaster itemMasterForGeneration = itemMaster;

        if("F".equals(itemMaster.getSerialNumberUniqueness())) {
            itemMasterForGeneration = partFamily;
        }

        if (!"T".equals(itemMaster.getTraceBySerialNumber())) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The Part %s is not Traced By Serial Number",
                            workOrder.getWorkOrder(), workOrder.getPartNumber()));
            return false;
        }
        if (itemMasterForGeneration != null) {
            if (!"I".equals(itemMasterForGeneration.getAutoGenSerialNumber())) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The Auto Generate Serial Numbers is not set \"From Interface\" for Part %s",
                                workOrder.getWorkOrder(), workOrder.getPartNumber()));
                return false;
            }
            if (StringHelper.isNullorEmpty(itemMasterForGeneration.getStartingSerialNumber())) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The Starting Serial Number is empty for Part %s",
                                workOrder.getWorkOrder(), workOrder.getPartNumber()));
                return false;
            }
            if (StringHelper.isNullorEmpty(itemMasterForGeneration.getSerialNumberUniqueness())) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The Serial Number Uniqueness Control is not set for Part %s",
                                workOrder.getWorkOrder(), workOrder.getPartNumber()));
                return false;
            }
            if ("F".equals(itemMasterForGeneration.getSerialNumberUniqueness()) && StringHelper.isNullorEmpty(itemMasterForGeneration.getPartFamily())) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The Serial Number Uniqueness Control is set to Part Family but Part Family is empty for Part %s",
                                workOrder.getWorkOrder(), workOrder.getPartNumber()));
                return false;
            }
            if (StringHelper.isNullorEmpty(itemMasterForGeneration.getPatternNumber())) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The Serial Number Pattern Format is empty for Part %s",
                                workOrder.getWorkOrder(), workOrder.getPartNumber()));
                return false;
            }
        }
        return true;
    }

    public boolean autoAssignSerialToWorkOrder(AgentInfoDTO agentInfo, StgWorkOrder workOrder, SnSetup snSetup, GItemMaster itemMaster, GBusinessUnit buObject, long logId, GWorkOrderType workOrderType) throws SQLException, IOException {
        List<String> buList = new ArrayList<>();
        buList.add(buObject.getBusinessUnit());
        GItemMaster itemFamily = null;
        if(itemMaster != null) {
            itemFamily = itemDAO.getPartFamily(itemMaster.getPartFamily(), buList);
            if(itemFamily != null && itemFamily.getPartNumber().equals(workOrder.getPartNumber())) {
                itemFamily= itemMaster;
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

        GItemMaster itemMasterForGeneration = itemMaster;
        if("F".equals(itemMaster.getSerialNumberUniqueness())) {
            itemMasterForGeneration = itemFamily;
        }
        List<String> autoAssignSerials = autoGenerateSerialNumber(itemMasterForGeneration, orderQty - totalSn,
                workOrder.getWorkOrder(), logId, agentInfo);

        List<IntSnTransTmp> newSnList = new ArrayList<>();
        String lastSn = itemMasterForGeneration.getLastSerialNumberUsed();
        for (String serialSn : autoAssignSerials) {
            IntSnTransTmp newSn = new IntSnTransTmp();
            newSn.setSerialnum(serialSn);
            newSn.setPartNumber(workOrder.getPartNumber());
            newSn.setWorkOrder(workOrder.getWorkOrder());
            newSn.setHostOrganization(workOrder.getHostOrganization());
            newSn.setComponent(workOrder.getPartNumber());
            newSn.setPartRev(workOrder.getPartRevision());
            newSn.setLotCode("T".equals(buObject.getWorkOrderAsLotCode()) ? workOrder.getWorkOrder():workOrder.getLotCode());
            newSn.setrStatus("A");
            newSn.setOperation(snSetup.getDefaultOpcodeConfig());
            newSn.setOpdatetime(dateUtils.getCurrentUTCDate());
            newSn.setOperator("system");
            newSn.setFromHost("T");
            newSn.setBusinessUnit(workOrder.getBusinessUnit());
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

        itemMasterForGeneration.setLastSerialNumberUsed(lastSn);
        businessUnitDAO.saveOrUpdateObject(itemMasterForGeneration);
        return true;
    }


    private void populatePickListRecordFromView(StgWoPickList stgWoPickList, Object[] queryResult) {
        stgWoPickList.setWorkOrder(StringHelper.getStringValueFromQueryResult(queryResult[0]));
        //stgWoPickList.setPicklistSeqNo(((Integer) queryResult[1]).longValue());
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
        stgWoPickList.setHostOrganization(StringHelper.getStringValueFromQueryResult(queryResult[16]));
    }

    public Boolean processSubAgentWoPicklist(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;

        try {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order Picklist", logs);

            Date lastRan = null;
            Date hostRecordDate = null;
            Date currentDate = null;
            String mainViewName = "TIPQA_WO_PICK_LIST_V";
            String tableName = "WO_PICK_LIST";
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), tableName, interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();

            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;

            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryDeltek)) {
                try {
                    boolean mainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, mainViewName, agentInfo);
                    if (!mainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "Subagent WoPickList Error: " + mainViewName + " not found");
                        return false;
                    }
                    String currentWorkOrder = null;
                    List<Object[]> hostWoPickLists = interfaceDeltekToTipQaDAO.getHostPickLists(sessionFactoryDeltek, agentOptions,
                            mainViewName, lastRan, agentInfo);

                    currentDate = lastRan;
                    for (Object[] queryResult : hostWoPickLists) {
                        hostRecordDate = dateUtils.convertTimeZone((Date) queryResult[15], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue());
                        currentWorkOrder = (String) queryResult[0];

                        boolean workOrderExists = isWorkOrderExist(currentWorkOrder, agentInfo.getBusinessUnit());
                        if (!workOrderExists) {
                            //processAgentWorkOrder(agentInfo, logId, currentWorkOrder);
                            currentDate = null;
                            continue;
                        }
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Work Order Picklist record: " + currentWorkOrder, logs);
                        StgWoPickList stgWoPickList = new StgWoPickList();
                        stgWoPickList.generateDefaultValues(agentInfo);
                        populatePickListRecordFromView(stgWoPickList, queryResult);
                        stgWoPickList.setHostLastImportDate(dateUtils.getDateTime());
                        stgWoPickList.setHostLastModifiedDate(hostRecordDate);
                        response = stgWoPickListDAO.saveWoPickList(stgWoPickList, true, logId, agentInfo, logs);
                        if (!isNull(currentDate) && !isNull(hostRecordDate) && canUpdateCurrentDate(hostRecordDate, currentDate)) {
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
                    "InterfaceDeltekToTipQaService.processSubagentWoPickList: " + e.getMessage(), logs, stackTrace);
            logger.error("InterfaceDeltekToTipQaService.processSubagentWoPickList: ", e);
        } finally {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order PickList", logs);
        }
        return response;
    }

    private void populateIntSnTransTmpFieldsFromWorkOrder (IntSnTransTmp intSnTransTmp, StgWorkOrder workOrder, GBusinessUnit buObject) throws SQLException {
        intSnTransTmp.setPartNumber(workOrder.getPartNumber());
        intSnTransTmp.setWorkOrder(workOrder.getWorkOrder());
        intSnTransTmp.setHostOrganization(workOrder.getHostOrganization());
        intSnTransTmp.setComponent(workOrder.getPartNumber());
        intSnTransTmp.setPartRev(workOrder.getPartRevision());
        intSnTransTmp.setLotCode(workOrder.getWorkOrder());
        intSnTransTmp.setLotCode("T".equals(buObject.getWorkOrderAsLotCode()) ? workOrder.getWorkOrder():workOrder.getLotCode());
        intSnTransTmp.setrStatus("P");
        intSnTransTmp.setSerialnum(null);
        intSnTransTmp.setOpdatetime(dateUtils.getDateTime());
        intSnTransTmp.setOperator("system");
        intSnTransTmp.setFromHost("T");
        intSnTransTmp.setCreateConfiguration("T");
        intSnTransTmp.setAttachmentGrp(0L);
    }

    public Boolean processSubAgentWoAsLotCode(AgentInfoDTO agentInfo, long logId, SnSetup snSetup, StgWorkOrder workOrder, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        try {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order as LotCode", logs);

            GItemMaster itemMaster = stgWorkOrderDAO.getRouteInfo(workOrder.getPartNumber(), agentInfo.getBusinessUnit());
            GBusinessUnit buObject = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
            boolean shouldRunLotCodeAgent = "T".equals(buObject.getAutoCreateLotConfiguration()) &&
                    "T".equals(buObject.getWorkOrderAsLotCode()) &&
                    "T".equals(snSetup.getActivateTraceItemConfig()) &&
                    (itemMaster != null) && "T".equals(itemMaster.getConfigurationRequired()) &&
                    "T".equals(itemMaster.getTraceByLotCode()) &&
                    "F".equals(itemMaster.getTraceBySerialNumber());

            if (shouldRunLotCodeAgent) {
                IntSnTransTmp intSnTransTmp = new IntSnTransTmp();
                populateIntSnTransTmpFieldsFromWorkOrder(intSnTransTmp, workOrder, buObject);
                intSnTransTmp.setBusinessUnit(agentInfo.getBusinessUnit());
                if (snSetup.getDefaultOpcodeConfig() != null) {
                    intSnTransTmp.setOperation(snSetup.getDefaultOpcodeConfig());
                } else {
                    intSnTransTmp.setOperation(EnumTypes.WO_SUBAGENT_LOTCODE.DEFAULT_ASSIGN_OPERATION.getValue());
                }
                response = stgWorkOrderDAO.saveIntSnTransTmp(intSnTransTmp, true, logId, agentInfo);
            }
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQAService.processSubAgentWoAsLotCode Exception: " + e.getMessage(), logs, stackTrace);
            logger.error("InterfaceDeltekToTipQAService.processSubAgentWoAsLotCode Exception: ", e);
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
            String mainViewName = "TIPQA_WO_OPERATIONS_V";
            String tableName = "OPERATION";
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), tableName, interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();
            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            if (!isNull(sessionFactoryDeltek)) {
                try {
                    boolean mainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, mainViewName, agentInfo);
                    if (!mainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "SubAgentWoOperation Error: " + mainViewName + " not found");
                        return false;
                    }

                    List<Object[]> hostOperations = interfaceDeltekToTipQaDAO.getHostWoOperations(sessionFactoryDeltek, agentOptions,
                            mainViewName, lastRan, agentInfo);
                    currentDate = lastRan;
                    for (Object[] queryResult : hostOperations) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Operation record: " + (String) queryResult[9], logs);
                        hostRecordDate = dateUtils.convertTimeZone((Date) queryResult[0], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue());
                        StgOperation stgOperation = new StgOperation();
                        stgOperation.generateDefaultValues(agentInfo);
                        stgOperation.setHostLastImportDate(dateUtils.getCurrentUTCDate());
                        stgOperation.setHostLastModifiedDate(hostRecordDate);
                        stgOperation.setHostOrganization(Objects.toString(queryResult[1], null));
                        stgOperation.setOperationCode(StringHelper.getStringValueFromQueryResult(queryResult[9]));
                        response = stgOperationDAO.saveOperation(stgOperation, true, logId, agentInfo, logs);
                        if (canUpdateCurrentDate(hostRecordDate, currentDate)) {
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
                    "InterfaceDeltekToTipQaService.processSubAgentWoOperation Exception: " + e.getMessage(), logs, stackTrace);
            logger.error("InterfaceDeltekToTipQaService.processSubAgentWoOperation Exception: ", e);
        } finally {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order Operation", logs);
        }
        return response;
    }


    private void populateRouteHeaderFromView(StgWorkOrderRouteHeader stgWorkOrderRouteHeader, Object[] queryResult, String interfaceTimeZoneId) {
        stgWorkOrderRouteHeader.setHostLastModifiedDate(dateUtils.convertTimeZone((Date) queryResult[0], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue()));
        stgWorkOrderRouteHeader.setHostOrganization(StringHelper.getStringValueFromQueryResult(queryResult[1]));
        stgWorkOrderRouteHeader.setWorkOrder(StringHelper.getStringValueFromQueryResult(queryResult[3]));
        stgWorkOrderRouteHeader.setMrpRouteRev(StringHelper.getStringValueFromQueryResult(queryResult[5]));
        stgWorkOrderRouteHeader.setTemplateRouteNumberUsed(1L);
        stgWorkOrderRouteHeader.setWorkOrderStatus("REL");
    }

    private void populateWoOperationStepsFromView(StgWorkOrderOperationSteps stgWorkOrderOperationSteps, Object[] queryResult) {
        stgWorkOrderOperationSteps.setOpControlInspection(Objects.toString(queryResult[5], null));
        stgWorkOrderOperationSteps.setOpControlManufacturing(Objects.toString(queryResult[6], null));
        stgWorkOrderOperationSteps.setOpControlOsp(Objects.toString(queryResult[7], null));
        stgWorkOrderOperationSteps.setOperationCode(Objects.toString(queryResult[9], null));
        stgWorkOrderOperationSteps.setStepOrder(stgWorkOrderOperationSteps.convertToLong(queryResult[10]));
        stgWorkOrderOperationSteps.setStepOrderSub(stgWorkOrderOperationSteps.convertToLong(queryResult[11]));
        stgWorkOrderOperationSteps.setWorkCenter(Objects.toString(queryResult[13], null));
        stgWorkOrderOperationSteps.setStepOrderDesc(Objects.toString(queryResult[15], null));
        stgWorkOrderOperationSteps.setLaunchExternalType("N");
        stgWorkOrderOperationSteps.setAltOperation("N");

    }

    private boolean processWorkOrderOperationSteps(SessionFactory sessionFactory, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs,
                                                   String viewName, long routeHeaderId, String workOrder, String hostOrganization) throws Exception {
        Boolean response = false;
        List<Object[]> hostOperationSteps = interfaceDeltekToTipQaDAO.getHostOperationSteps(sessionFactory, viewName, workOrder, hostOrganization);
        for(Object queryResult[] : hostOperationSteps) {
            StgWorkOrderOperationSteps stgWorkOrderOperationSteps = new StgWorkOrderOperationSteps();
            stgWorkOrderOperationSteps.generateDefaultValues(agentInfo);
            populateWoOperationStepsFromView(stgWorkOrderOperationSteps, queryResult);
            stgWorkOrderOperationSteps.setHostLastImportDate(dateUtils.getCurrentUTCDate());
            stgWorkOrderOperationSteps.setWorkOrderRouteHeaderId(routeHeaderId);
            if (null != stgWorkOrderOperationSteps.getAltOperation()) {
                stgWorkOrderOperationSteps.setOperationStatus(("Y".equals(stgWorkOrderOperationSteps.getAltOperation())) ? "A" : "W");
            }
            response = stgWorkOrderOperationStepsDAO.saveWorkOrderOperationSteps(stgWorkOrderOperationSteps, true, logId, agentInfo, logs);
        }
        return  response;
    }

    public boolean processSubAgentWoRouting(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        boolean response = false;
        try {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order Routing", logs);
            Date lastRan = null;
            Date hostRecordDate = null;
            Date currentDate = null;
            String mainViewName = "TIPQA_WO_ROUTINGS_V";
            String operationStepViewName = "TIPQA_WO_OPERATIONS_V";
            String tableName = "WO_ROUTING";
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), tableName, interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();

            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            if (!isNull(sessionFactoryDeltek)) {
                try {
                    boolean mainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, mainViewName, agentInfo);
                    boolean operationStepViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, operationStepViewName, agentInfo);

                    if (!mainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "WO Routing subagent Error: " + mainViewName + " not found");
                        return false;
                    }
                    if(!operationStepViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "WO Routing subagent Error: " + operationStepViewName + " not found");
                        return false;
                    }

                    List<Object[]> hostWoRouting = interfaceDeltekToTipQaDAO.getHostWorkOrderRoutings(sessionFactoryDeltek,
                            agentOptions, mainViewName, lastRan, agentInfo);

                    currentDate = lastRan;
                    Object[] prevHeader = {null, null, null};
                    Object[] curHeader = new Object[3];
                    long routeHeaderId = 0;

                    for (Object[] queryResult : hostWoRouting) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Work Order Routing record: " + queryResult[3].toString(), logs);
                        StgWorkOrderRouteHeader stgWoRouteHeader = new StgWorkOrderRouteHeader();

                        populateRouteHeaderFromView(stgWoRouteHeader, queryResult, interfaceTimeZoneId);
                        String organizationId = stgWoRouteHeader.getHostOrganization() ;
                        String routeCode = StringHelper.getStringValueFromQueryResult(queryResult[4]);
                        String workOrder = stgWoRouteHeader.getWorkOrder();
                        hostRecordDate = stgWoRouteHeader.getHostLastModifiedDate();
                        curHeader[0] = organizationId;
                        curHeader[1] = routeCode;
                        curHeader[2] = workOrder;
                        if (!Arrays.equals(prevHeader, curHeader)) {
                            stgWoRouteHeader.generateDefaultValues(agentInfo);
                            stgWoRouteHeader.setHostLastImportDate(dateUtils.getCurrentUTCDate());
                            response = stgWorkOrderRouteHeaderDAO.saveWorkOrderRouteHeader(stgWoRouteHeader, true, logId, agentInfo, logs);
                            prevHeader = Arrays.copyOf(curHeader, curHeader.length);
                            StgWorkOrderRouteHeader savedStgRouteHeader = stgWorkOrderRouteHeaderDAO.getStgRouteHeader(organizationId, workOrder, agentInfo.getBusinessUnit());
                            if (savedStgRouteHeader != null) {
                                routeHeaderId = savedStgRouteHeader.getWorkOrderRouteHeaderId();
                            }
                            processWorkOrderOperationSteps(sessionFactoryDeltek, agentInfo, logId, logs, operationStepViewName,routeHeaderId, workOrder, organizationId);
                        }
                         if (!isNull(hostRecordDate) && canUpdateCurrentDate(hostRecordDate, currentDate)) {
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
                    "InterfaceDeltekToTipQaService.processSubagentWoRouting Exception: " + e.getMessage(), logs, stackTrace);
            logger.error("InterfaceDeltekToTipQaService.processSubagentWoRouting Exception: ", e);
        } finally {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Wo Routing", logs);
        }
        return response;
    }
    

    @Override
    public Boolean processAgentASL(AgentInfoDTO agentInfo, long logId) throws Exception {
        boolean isSuccessful = false;

        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ASL Agent", logs);
            Date lastRan;
            Date hostRecordDate;
            Date currentDate = null;
            
            DeltekToQAOptions agentOptions;
            GHostTableDates hostDate;
            String viewName = "TIPQA_APPROVED_SUPPLIER_LIST_V";

            agentOptions = getDeltekOptions(agentInfo);
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            hostDate = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "ASL");
            lastRan = hostDate.getDateModified();
            if(agentOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "ASL filter 'companyID' is empty");
                return false;
            }
            SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            
            if (!isNull(sessionFactoryDel)) {
                try {
                    Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, viewName, agentInfo);

                    if (!isMainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "ASL View: " + viewName + " is missing");
                        return false;
                    }

                    List<Object[]> hostASLs = interfaceDeltekToTipQaDAO.getASLData(viewName, lastRan, agentOptions,
                            sessionFactoryDel, agentInfo);

                    currentDate = lastRan;
                    for (Object[] queryResult : hostASLs) {

                        hostRecordDate = (Date) (queryResult[4]);
                        hostRecordDate = dateUtils.convertTimeZone(hostRecordDate, interfaceTimeZoneId, "UTC");
                        
                        StgAsl asl = new StgAsl();
                        asl.setSupplierNumber(StringHelper.getStringValueFromQueryResult(queryResult[0]));
                        asl.setPartNumber(StringHelper.getStringValueFromQueryResult(queryResult[1]));
                        asl.setStatus((StringHelper.getStringValueFromQueryResult(queryResult[2])));
                        asl.setSiteCode(StringHelper.getStringValueFromQueryResult(queryResult[3], "N/A"));
                        asl.setHostOrganization(StringHelper.getStringValueFromQueryResult(queryResult[5]));
                        asl.generateDefaultValues(agentInfo);
                        asl.setHostImportedAt(dateUtils.getCurrentUTCDate());

                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, String.format("ASL Record: (%s, %s, %s, %s)",
                                asl.getSiteCode(),
                                asl.getCommodityCode(),
                                asl.getPartNumber(),
                                asl.getSupplierNumber()
                        ), logs);

                        isSuccessful = stgAslDAO.saveASL(asl, true, logId, agentInfo, logs);

                        if (isSuccessful && canUpdateCurrentDate(hostRecordDate, currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                }  finally {
                    interfaceDAO.setAgentHostTableDate(hostDate, currentDate, lastRan);
                }
            }
        } catch (Exception ex) {
            logger.error("InterfaceDeltekToTipQaService.processAgentASL Exception ", ex);
            String stackTrace =  AgentUtil.getStackTraceMessage(ex);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Error in ASL Agent: " + ex.getMessage(), logs, stackTrace);
        } finally {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed ASL Agent", logs);
            agentLog.pushAgentLog(logs, true);
        }
        return isSuccessful;
    }


    public Boolean processAgentVendor(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;
        try {
            response = processVendor(agentInfo, logId);
            response = processSubAgentVendorSites(agentInfo, logId) && response;
        } catch (Exception e) {
            logger.error("InterfaceDeltekToTipQaService.processAgentVendor Exception ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaService.processAgentVendor Exception: " + e.getMessage(), stackTrace);
        }
        return response;
    }

    private Boolean processVendor(AgentInfoDTO agentInfo, long logId) throws Exception {
        List<AgentLogDTO> logs = new ArrayList<>();
        Boolean response = false;
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Vendor");

        DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
        if(agentOptions.companyID.isEmpty()) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Vendor filter 'companyID' is empty");
            return false;
        }

        SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);
        
        if(!isNull(sessionFactoryDel)) {
            
            Date lastRan = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "VENDOR", interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();
            Date hostRecordDate = null;
            Date currentDate = null;
            try {
                final String viewName = "TIPQA_VENDOR_V";
                Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, viewName, agentInfo);
                if(!isMainViewPresent) {
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Vendor View: " + viewName + " is missing", logs);
                    return false;
                }
                List<Object[]> hostVendor = interfaceDeltekToTipQaDAO.getVendorData(viewName, lastRan, agentOptions, sessionFactoryDel, agentInfo);

                currentDate = lastRan;
                for (Object[] queryResult : hostVendor) {
                    hostRecordDate = dateUtils.convertTimeZone((Date) queryResult[0], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue());
                    String vNumber = Objects.toString(queryResult[1], null);
                    String vType = Objects.toString(queryResult[3], null);
                    String vName = Objects.toString(queryResult[2], null);
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Vendor record: vNumber " + vNumber,logs);
                    StgVendor stgVendor = new StgVendor();
                    stgVendor.setTransType("A");
                    stgVendor.setVNumber(vNumber);
                    stgVendor.setBusinessUnit(agentInfo.getBusinessUnit());
                    stgVendor.setVName(vName);
                    stgVendor.setVType(vType);
                    stgVendor.setSubtierType("P");
                    stgVendor.setrStatus("A");
                    stgVendor.setHostLastModifiedDate(hostRecordDate);
                    stgVendor.setHostLastImportDate(dateUtils.getCurrentUTCDate());
                    stgVendor.setHostMrpType(agentInfo.getMrpType());
                    stgVendor.setHostOrganization(Objects.toString(queryResult[4], null));
                    response = stgVendorDAO.saveVendor(stgVendor, true, logId, agentInfo, logs);
                    if (canUpdateCurrentDate(hostRecordDate, currentDate)) {
                        currentDate = hostRecordDate;
                    }
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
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
        
        DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
        if(agentOptions.companyID.isEmpty()) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Vendor Sites filter 'companyID' is empty");
            return false;
        }
        SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);
  
        if (!isNull(sessionFactoryDel)) {
            String deltekSupplierSiteCode =  agentOptions.siteCodeUFR;
      
            Date lastRan = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "VENDOR_SITE", interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();
            Date hostRecordDate = null;
            Date currentDate = null;
            try {
                final String viewName = "TIPQA_VENDOR_SITES_V";
                Boolean viewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, viewName, agentInfo);
                if (!viewPresent) {
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Vendor Sites View: " + viewName + " is missing", logs);
                    return false;
                }
                List<Object[]> hostVendorSites = interfaceDeltekToTipQaDAO.getVendorSiteData(viewName, lastRan, agentOptions,
                        sessionFactoryDel, agentInfo);

                currentDate = lastRan;
                
                for (Object[] queryResult : hostVendorSites) {
                    hostRecordDate = dateUtils.convertTimeZone((Date) queryResult[22], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue());
                    StgVendorSites vendorSites = new StgVendorSites();
                    vendorSites.setTransType("A");
                    int index = 0;
                    String vNumber = Objects.toString(queryResult[index++], null);
                    String siteCode = Objects.toString(queryResult[index++], null);
                    vendorSites.setvNumber(vNumber);
                    vendorSites.setSiteCode(siteCode);
                    vendorSites.setAdd1(Objects.toString(queryResult[index++], null));
                    vendorSites.setAdd2(Objects.toString(queryResult[index++], null));
                    vendorSites.setAdd3(Objects.toString(queryResult[index++], null));
                    vendorSites.setCity(Objects.toString(queryResult[index++], null));
                    vendorSites.setState(Objects.toString(queryResult[index++], null));
                    vendorSites.setZip(Objects.toString(queryResult[index++], null));
                    vendorSites.setProvince(Objects.toString(queryResult[index++], null));
                    vendorSites.setCounty(Objects.toString(queryResult[index++], null));
                    vendorSites.setCountry(Objects.toString(queryResult[index++], null));
                    vendorSites.setPhone(Objects.toString(queryResult[index++], null));
                    vendorSites.setFax(Objects.toString(queryResult[index++], null));
                    vendorSites.setWww(Objects.toString(queryResult[index++], null));
                    vendorSites.setContact1(Objects.toString(queryResult[index++], null));
                    vendorSites.setContact1Phone(Objects.toString(queryResult[index++], null));
                    vendorSites.setContact1Email(Objects.toString(queryResult[index++], null));
                    vendorSites.setContact2(Objects.toString(queryResult[index++], null));
                    vendorSites.setContact2Phone(Objects.toString(queryResult[index++], null));
                    vendorSites.setContact2Email(Objects.toString(queryResult[index++], null));
                    String usageForReport = Objects.toString(queryResult[index++], null);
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
                    if (canUpdateCurrentDate(hostRecordDate, currentDate)) {
                        currentDate = hostRecordDate;
                    }
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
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

            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            if(agentOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Vendor filter 'companyID' is empty");
                return false;
            }

            String mainViewName = "TIPQA_PROJECT_V";
            String projTimeStampName = "PROJECT_PROJ_TIME_STAMP";
            String abbrvTimeStampName = "PROJECT_ABBRV_TIME_STAMP";

            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);

            GHostTableDates hostLastProjTimeStampObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), projTimeStampName, interfaceTimeZoneId);
            Date lastProjTimeStamp = hostLastProjTimeStampObj.getDateModified();
            
            GHostTableDates hostLastAbbrvTimeStampObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), abbrvTimeStampName, interfaceTimeZoneId);
            Date lastAbbrvTimeStamp = hostLastAbbrvTimeStampObj.getDateModified();

            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            
            if (!isNull(sessionFactoryDeltek)) {
                Date currentProjTimeStamp = null;
                Date currentAbbrvTimeStamp = null;
                
                try {
                    boolean mainViewExists = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, mainViewName, agentInfo);
                    if (!mainViewExists) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Project View:" + mainViewName + " is missing");
                        return false;
                    }
                    
                    List<Object[]> hostProjects = interfaceDeltekToTipQaDAO.getHostProject(sessionFactoryDeltek, agentOptions,
                            mainViewName, lastProjTimeStamp, lastAbbrvTimeStamp, agentInfo);


                    currentProjTimeStamp = lastProjTimeStamp;
                    currentAbbrvTimeStamp = lastAbbrvTimeStamp;
                    
                    for (Object[] queryResult : hostProjects) {
                        Date hostAbbrvTimeStamp = dateUtils.convertTimeZone((Date) queryResult[0], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue());
                        Date hostProjTimeStamp = dateUtils.convertTimeZone((Date) queryResult[1], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue());
                        String project = Objects.toString(queryResult[2], null);
                        
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Project record: " + project, logs);
                        
                        StgProject stgProject = new StgProject();
                        stgProject.setTransType("A");
                        stgProject.setrStatus("A");
                        stgProject.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgProject.setHostOrganization(Objects.toString(queryResult[5], null));
                        stgProject.setHostLastImportDate(dateUtils.getDateTime());
                        stgProject.setHostMrpType(agentInfo.getMrpType());
                        stgProject.setHostLastModifiedDate(hostProjTimeStamp);
                        stgProject.setProject(project);
                        stgProject.setContract(Objects.toString(queryResult[3], null));
                        stgProject.setPriorityRating(Objects.toString(queryResult[4], null));
                        stgProject.setProjectDesc(Objects.toString(queryResult[6], null));
                        stgProject.setUseProjMrbAppr("F");

                        response = stgProjectDAO.saveProject(stgProject, true, logId, agentInfo, logs);
                        
                        if (canUpdateCurrentDate(hostProjTimeStamp, currentProjTimeStamp)) {
                            currentProjTimeStamp = hostProjTimeStamp;
                        }
                        
                        if (canUpdateCurrentDate(hostAbbrvTimeStamp, currentAbbrvTimeStamp)) {
                            currentAbbrvTimeStamp = hostAbbrvTimeStamp;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostLastProjTimeStampObj, currentProjTimeStamp, lastProjTimeStamp);
                    interfaceDAO.setAgentHostTableDate(hostLastAbbrvTimeStampObj, currentAbbrvTimeStamp, lastAbbrvTimeStamp);
                }
            }
        }
        catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQAService.processAgentProject Exception: " + e.getMessage(), logs, stackTrace);
        }
        finally{
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Project");
        }
        return response;
    }
    
    public Boolean processSubAgentCustomerSite(AgentInfoDTO agentInfo, long logId, String customerSiteViewName, DeltekToQAOptions agentOptions, SessionFactory sessionFactoryDel, List<AgentLogDTO> logs) throws Exception{
        Boolean response = true;
        Date lastRan = null;
        Date hostRecordDate = null;
        Date currentDate = null;
        GHostTableDates hostDate = null;
        if (!isNull(sessionFactoryDel)) {
            try {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Customer Sites", logs);
                String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
                hostDate = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "CUSTOMER_SITE", interfaceTimeZoneId);
                lastRan = hostDate.getDateModified();
                List<Object[]> hostCustomerSites = interfaceDeltekToTipQaDAO.getCustomerSiteData(customerSiteViewName, lastRan,
                        agentOptions, sessionFactoryDel, agentInfo);
                currentDate = lastRan;

                for (Object[] queryResult : hostCustomerSites) {
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Customer Sites record: " + queryResult[0], logs);

                    hostRecordDate = dateUtils.convertTimeZone((Date) (queryResult[19]), interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue());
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
                    if (canUpdateCurrentDate(hostRecordDate, currentDate)) {
                        currentDate = hostRecordDate;
                    }
                }
            } catch (Exception e) {
                logger.error("InterfaceDeltekToTipQaService.processAgentCustomer Save Exception ", e);
                String stackTrace =  AgentUtil.getStackTraceMessage(e);
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "InterfaceDeltekToTipQaService.processAgentCustomer Exception: " + e.getMessage(), logs, stackTrace);
            } finally {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Customer Sites", logs);
                interfaceDAO.setAgentHostTableDate(hostDate, currentDate, lastRan);
            }
        }
        return response;
    }

     @Override
    public Boolean processAgentCustomer(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;

      
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            Date lastRan;
            Date hostRecordDate;
            Date currentDate = null;

            DeltekToQAOptions agentOptions;
            GHostTableDates hostDate;

            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Customer");
            String customerViewName = "TIPQA_CUSTOMER_V";
            String customerSiteViewName = "TIPQA_CUSTOMER_SITES_V";

            agentOptions = getDeltekOptions(agentInfo);
            if(agentOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Customer filter 'companyID' is empty");
                return false;
            }

            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            hostDate = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "CUSTOMER", interfaceTimeZoneId);
            lastRan = hostDate.getDateModified();
            SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryDel)) {
                
                try {
                    Boolean isCustomerViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, customerViewName, agentInfo);
                    Boolean isCustomerSiteViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, customerSiteViewName, agentInfo);

                    if (!isCustomerViewPresent || !isCustomerSiteViewPresent) {
                        String message = "Customer View : ";
                        message += isCustomerViewPresent == true ? customerSiteViewName : customerViewName;
                        message += " is missing";
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, message);
                        return false;
                    }

                    List<Object[]> hostCustomers = interfaceDeltekToTipQaDAO.getCustomerData(customerViewName, lastRan,
                            agentOptions, sessionFactoryDel, agentInfo);
                    currentDate = lastRan;

                    for (Object[] queryResult : hostCustomers) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Customer record: " + queryResult[0], logs);

                        hostRecordDate = dateUtils.convertTimeZone((Date)queryResult[4], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue());
                        
                        StgCustomer stgCustomer = new StgCustomer();
                        stgCustomer.generateDefaultValues(agentInfo);
                        stgCustomer.setHostLastModifiedDate(hostRecordDate);
                        stgCustomer.setHostOrganization(StringHelper.getStringValueFromQueryResult(queryResult[3], ""));
                        stgCustomer.setCustomerNumber(StringHelper.getStringValueFromQueryResult(queryResult[0], ""));
                        stgCustomer.setHostCustomerId(StringHelper.getStringValueFromQueryResult(queryResult[1], ""));
                        stgCustomer.setCustomerName(StringHelper.getStringValueFromQueryResult(queryResult[2], ""));
                        stgCustomer.setHostLastImportDate(dateUtils.getCurrentUTCDate());

                        response = stgCustomerDAO.saveCustomer(stgCustomer, true, logId, agentInfo, logs);
                        if (canUpdateCurrentDate(hostRecordDate, currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } catch (Exception e) {
                    logger.error("InterfaceDeltekToTipQaService.processAgentCustomer Save Exception ", e);
                    String stackTrace =  AgentUtil.getStackTraceMessage(e);
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "InterfaceDeltekToTipQaService.processAgentCustomer Exception: " + e.getMessage(), logs, stackTrace);
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDate, currentDate, lastRan);
                }
            }

            response = response & processSubAgentCustomerSite(agentInfo, logId, customerSiteViewName, agentOptions, sessionFactoryDel, logs); 
            
            } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaService.processAgentCustomer Exception: " + e.getMessage(), logs, stackTrace);
            logger.error("InterfaceDeltekToTipQaService.processAgentCustomer Exception ", e);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Completed Customer");
        }
        return response;
    }
    StgPoLineItem getStgPoLineItemObject (Object[] queryResult, AgentInfoDTO agentInfo) throws Exception {
        InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(agentInfo);
        String databaseType = (interfaceProfile == null) ? null : interfaceProfile.getInterfaceDbType();
        String poNumber = Objects.toString(queryResult[3], null);
        StgPoLineItem stgPoLineItem = new StgPoLineItem();
        String poLineStatus = Objects.toString(queryResult[14], null);
        String orgId = Objects.toString(queryResult[23], null);
        long poLine = ((Number) queryResult[5]).longValue();

        if ("V".equals(poLineStatus)) {
            stgPoLineItem.setrStatus("I");
        } else {
            stgPoLineItem.setrStatus("A");
        }

        stgPoLineItem.setHostLastModifiedDate((Date) queryResult[0]);
        stgPoLineItem.setHostOrganization(orgId);

        long releaseNum = ((Number) queryResult[4]).longValue();
        long shipmentNum = ((Number) queryResult[6]).longValue();

        stgPoLineItem.setPoNumber(poNumber);
        stgPoLineItem.setReleaseNum(releaseNum);
        stgPoLineItem.setPoLine(poLine);
        stgPoLineItem.setShipmentNum(shipmentNum);
        stgPoLineItem.setShipmentQty(isNull(queryResult[7]) ? null : ((Number) queryResult[7]).longValue());
        stgPoLineItem.setScheduleDate((Date) queryResult[8]);
        stgPoLineItem.setDateMrpNeeded((Date) queryResult[9]);
        stgPoLineItem.setDateOrgPromised((Date) queryResult[10]);
        stgPoLineItem.setPartNumber(Objects.toString(queryResult[11], null));
        stgPoLineItem.setPartRevision(Objects.toString(queryResult[12], null));
        stgPoLineItem.setSupplier(Objects.toString(queryResult[13], null));
        stgPoLineItem.setSiteCode(Objects.toString(queryResult[27], null));
        stgPoLineItem.setSupplierPartNumber(Objects.toString(queryResult[25], null));
        stgPoLineItem.setPoLineStatus(poLineStatus);
        stgPoLineItem.setInspRequired(Objects.toString(queryResult[15], null));
        stgPoLineItem.setPurchaseType(Objects.toString(queryResult[18], null));
        if("Oracle".equals(databaseType)) {
            stgPoLineItem.setPurchaseHeaderText(stgPoLineItem.clobToString((Clob)queryResult[16]));
            stgPoLineItem.setPurchaseText(stgPoLineItem.clobToString((Clob) queryResult[17]));
        } else {
            stgPoLineItem.setPurchaseHeaderText(Objects.toString(queryResult[16], null));
            stgPoLineItem.setPurchaseText(Objects.toString(queryResult[17], null));
        }
        stgPoLineItem.setContractHeader(Objects.toString(queryResult[19], null));
        stgPoLineItem.setContractLineItem((Long)queryResult[20]);
        stgPoLineItem.setPriorityRating(Objects.toString(queryResult[21], null));
        stgPoLineItem.setMfgPartNumber(Objects.toString(queryResult[24], null));
        stgPoLineItem.setTransType("A");
        stgPoLineItem.setBusinessUnit(agentInfo.getBusinessUnit());
        stgPoLineItem.setHostLastImportDate(dateUtils.getCurrentUTCDate());
        stgPoLineItem.setHostMrpType(agentInfo.getMrpType());

        return stgPoLineItem;
    }
    private Boolean processSubTaskPoLineItem(AgentInfoDTO agentInfo, long logId, String viewName, DeltekToQAOptions agentOptions, SessionFactory sessionFactoryDel, List<AgentLogDTO> logs) throws Exception{
        Boolean response = true;    
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Po Line Item");
            if (!isNull(sessionFactoryDel)) {
                Date poLineTimeStamp = null;
                Date hrdNoteTimeStamp = null;
                Date lnNoteTimeStamp = null;

                String poLineTable = "PO_LINE_ITEM_TABLE";
                String hrdNoteTable = "PO_LINE_HARD_NOTE_TABLE";
                String lnNoteTable = "PO_LINE_LN_NOTE_TABLE";

                String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
                GHostTableDates poLineObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), poLineTable, interfaceTimeZoneId);
                poLineTimeStamp = poLineObj.getDateModified();

                GHostTableDates hrdNoteObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), hrdNoteTable, interfaceTimeZoneId);
                hrdNoteTimeStamp = hrdNoteObj.getDateModified();

                GHostTableDates lnNoteObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), lnNoteTable, interfaceTimeZoneId);
                lnNoteTimeStamp = lnNoteObj.getDateModified();

                Date hostPoLineTimeStamp = null;
                Date hostHrdNoteTimeStamp = null;
                Date hostLnNoteTimeStamp = null;
                Date currentPoLineTimeStamp = null;
                Date currentHrdNoteTimeStamp = null;
                Date currentLnNoteTimeStamp = null;
                try {
                    Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, viewName, agentInfo);

                    if (!isMainViewPresent) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Po Line View: " + viewName + " is missing", logs);
                        return false;
                    }

                    //Under TQ-1788, it was instructued to use multiple timestamp and we are saving all timestamp as well
                    //this behavior is common to some other agent as well where view does not have last update field

                    List<Object[]> poLines = interfaceDeltekToTipQaDAO.getPOLineItemData(viewName, poLineTimeStamp, hrdNoteTimeStamp,
                            lnNoteTimeStamp, agentOptions, sessionFactoryDel, agentInfo);

                    currentPoLineTimeStamp = poLineTimeStamp;

                    currentHrdNoteTimeStamp = hrdNoteTimeStamp;

                    currentLnNoteTimeStamp = lnNoteTimeStamp;


                    for (Object[] queryResult : poLines) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Po Line Item record: " + (String) queryResult[3], logs);
                        StgPoLineItem stgPoLineItem =  getStgPoLineItemObject(queryResult, agentInfo);

                        hostPoLineTimeStamp = dateUtils.convertTimeZone((Date) queryResult[0], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue());
                        hostHrdNoteTimeStamp = dateUtils.convertTimeZone((Date) queryResult[1], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue());
                        hostLnNoteTimeStamp = dateUtils.convertTimeZone((Date) queryResult[2], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue());

                        response = stgPoLineDAO.savePoLine(stgPoLineItem, true, logId, agentInfo, logs);

                        if (!isNull(hostPoLineTimeStamp) && canUpdateCurrentDate(hostPoLineTimeStamp, currentPoLineTimeStamp)) {
                            currentPoLineTimeStamp = hostPoLineTimeStamp;
                        }
                        if (!isNull(hostHrdNoteTimeStamp) && canUpdateCurrentDate(hostHrdNoteTimeStamp, currentHrdNoteTimeStamp)) {
                            currentHrdNoteTimeStamp = hostHrdNoteTimeStamp;
                        }
                        if (!isNull(hostLnNoteTimeStamp) && canUpdateCurrentDate(hostLnNoteTimeStamp, currentLnNoteTimeStamp)) {
                            currentLnNoteTimeStamp = hostLnNoteTimeStamp;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(poLineObj, currentPoLineTimeStamp, poLineTimeStamp);
                    interfaceDAO.setAgentHostTableDate(hrdNoteObj, currentHrdNoteTimeStamp, hrdNoteTimeStamp);
                    interfaceDAO.setAgentHostTableDate(lnNoteObj, currentLnNoteTimeStamp, lnNoteTimeStamp);
                    agentLog.pushAgentLog(logs, true);
                }
            }
        } finally {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Po Line Item");
        }
        return response;
    }
    StgPoLineItemClause getStgPoLineItemClauseObject(Object[] queryResults, AgentInfoDTO agentInfo) throws Exception {
        String clauseCode = Objects.toString(queryResults[4], null);
        String clauseDes = Objects.toString(queryResults[5], null);
        StgPoLineItemClause stgPoLineItemClause = new StgPoLineItemClause();

        Number poLine = (Number) queryResults[3];
        stgPoLineItemClause.setBusinessUnit(agentInfo.getBusinessUnit());
        stgPoLineItemClause.setPoNumber(Objects.toString(queryResults[2], null));
        stgPoLineItemClause.setPoLine(poLine.longValue());
        stgPoLineItemClause.setClauseCode(clauseCode);
        stgPoLineItemClause.setClauseDesc(clauseDes);
        stgPoLineItemClause.setTransType("A");
        stgPoLineItemClause.setrStatus("A");
        stgPoLineItemClause.setReleaseNum((queryResults[10] != null)? ((Number)queryResults[10]).longValue() : 0L);
        stgPoLineItemClause.setShipmentNum(1);
        stgPoLineItemClause.setHostLastImportDate(dateUtils.getCurrentUTCDate());
        stgPoLineItemClause.setHostMrpType(agentInfo.getMrpType());
        stgPoLineItemClause.setHostLastModifiedDate((Date) queryResults[0]);
        stgPoLineItemClause.setHostOrganization(Objects.toString(queryResults[8], null));

        return stgPoLineItemClause;
    }

    private StgClauseCode getStgClauseCodeObject(Object[] queryResults, AgentInfoDTO agentInfo) throws Exception {
        StgClauseCode stgClauseCode = new StgClauseCode();
        InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(agentInfo);
        String databaseType = (interfaceProfile == null) ? null : interfaceProfile.getInterfaceDbType();
        stgClauseCode.setClauseCode(Objects.toString(queryResults[4], null));
        stgClauseCode.setClauseDesc(Objects.toString(queryResults[5], null));

        if("Oracle".equals(databaseType)) {
            stgClauseCode.setClauseText(stgClauseCode.clobToString((Clob)queryResults[6]));
        } else {
            stgClauseCode.setClauseText(Objects.toString(queryResults[6], null));
        }
        stgClauseCode.setTransType("A");
        stgClauseCode.setrStatus("A");
        stgClauseCode.setBusinessUnit(agentInfo.getBusinessUnit());
        stgClauseCode.setHostLastImportDate(dateUtils.getCurrentUTCDate());
        stgClauseCode.setHostLastModifiedDate((Date) queryResults[1]);
        stgClauseCode.setHostOrganization( Objects.toString(queryResults[8], null));
        stgClauseCode.setHostMrpType(agentInfo.getMrpType());
        return stgClauseCode;
    }
    private Boolean processSubTaskPoClause(AgentInfoDTO agentInfo, long logId, String viewName, DeltekToQAOptions agentOptions, SessionFactory sessionFactoryDel, List<AgentLogDTO> logs) throws Exception{
        Boolean response = false;
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Po Clause");

            if (!isNull(sessionFactoryDel)) {

                Date poClauseTimeStamp = null;
                Date stdTxtTimeStamp = null;

                String poClauseTable = "PO_Clause_CLAUSE_TABLE";
                String poLineStdTxtTimeStampTable = "PO_Clause_STD_TXT_TABLE";

                String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);

                GHostTableDates poLineClauseObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), poClauseTable, interfaceTimeZoneId);
                poClauseTimeStamp = poLineClauseObj.getDateModified();

                GHostTableDates stdTxtTimeStampObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(),
                        poLineStdTxtTimeStampTable, interfaceTimeZoneId);
                stdTxtTimeStamp = stdTxtTimeStampObj.getDateModified();

                Date hostPoClauseTimeStamp = null;
                Date hostStdTxtTimeStamp = null;

                Date currentPoClauseTimeStamp = null;
                Date currentStdTxtTimeStamp = null;
                try {

                    List<Object[]> hostQualityClause = interfaceDeltekToTipQaDAO.getPOLineClauseData(viewName, poClauseTimeStamp,
                            stdTxtTimeStamp, agentOptions, sessionFactoryDel, agentInfo);
                    if(isNull(poClauseTimeStamp)) {
                        poClauseTimeStamp = dateUtils.getDateForMissingGHostTableDate();
                    }

                    if(isNull(stdTxtTimeStamp)) {
                        stdTxtTimeStamp = dateUtils.getDateForMissingGHostTableDate();
                    }

                    currentPoClauseTimeStamp = poClauseTimeStamp;
                    currentStdTxtTimeStamp = stdTxtTimeStamp;

                    for (Object[] queryResults : hostQualityClause) {
                        hostPoClauseTimeStamp = dateUtils.convertTimeZone((Date) queryResults[0], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue());
                        hostStdTxtTimeStamp = dateUtils.convertTimeZone((Date) queryResults[1], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue());
                        String clauseCode = Objects.toString(queryResults[4], null);

                        GClauseCode gClauseCode = stgPoLineDAO.getClauseCode(agentInfo.getBusinessUnit(), clauseCode);
                        if (isNull(gClauseCode)) {
                            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                    "GClauseCode does not exist for : " + clauseCode, logs);
                            continue;
                        }

                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Po Clause record: " + clauseCode, logs);

                        StgClauseCode stgClauseCode = getStgClauseCodeObject(queryResults, agentInfo);

                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Clause Code record: " + stgClauseCode.getClauseCode(),logs);

                        response = stgPoLineDAO.saveClauseCode(stgClauseCode, true, logId, agentInfo, logs);

                        if (!isNull(hostPoClauseTimeStamp) && canUpdateCurrentDate(hostPoClauseTimeStamp, currentPoClauseTimeStamp)) {
                            currentPoClauseTimeStamp = hostPoClauseTimeStamp;
                        }

                        if (!isNull(hostStdTxtTimeStamp) && canUpdateCurrentDate(hostStdTxtTimeStamp, currentStdTxtTimeStamp)) {
                            currentStdTxtTimeStamp = hostStdTxtTimeStamp;
                        }

                    }
  
                } finally {
                    interfaceDAO.setAgentHostTableDate(poLineClauseObj, currentPoClauseTimeStamp, poClauseTimeStamp);
                    interfaceDAO.setAgentHostTableDate(stdTxtTimeStampObj, currentStdTxtTimeStamp, stdTxtTimeStamp);
                    agentLog.pushAgentLog(logs, true);
                }
            }
        } finally {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Po Clause");
        }
        return response;
    }
    
     @Override
    public Boolean processAgentPoLine(AgentInfoDTO agentInfo, long logId)
            throws Exception {

        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();

        try {
            
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Po Line Item");

            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            if (agentOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Po Line filter 'companyID' is empty");
                return  false;
            }
            SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);
    
            String viewName = "TIPQA_PO_LINE_ITEM_V";
            String viewNameForClause = "TIPQA_PO_LINE_CLAUSE_V";
            Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, viewName, agentInfo);

            if (!isMainViewPresent) {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Po Line View: " + viewName + " is missing", logs);
                return false;
            }
            
            response = processSubTaskPoLineItem(agentInfo, logId, viewName, agentOptions, sessionFactoryDel,  logs);
            response &= insertItemClauseRelatedToQualityClause(agentInfo, logId, viewNameForClause, agentOptions, sessionFactoryDel,  logs);

        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            logger.error("InterfaceDeltekToTipQaService.processAgentPoLine Exception ", e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaService.processAgentPoLine Exception: " + e.getMessage(), stackTrace);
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
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "ROUTING", interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();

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
                    List<String> viewNames = new ArrayList<>();
                    viewNames.add(routeViewName);
                    viewNames.add(operationViewName);
                    List<Object[]> hostRouting = interfaceDeltekToTipQaDAO.getRoutingDataFromView(viewNames, lastRan, agentOptions,
                            sessionFactoryDEL, agentInfo);

                    currentDate = lastRan;

                    for (Object[] queryResult : hostRouting) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Routing record: " + (String) queryResult[4], logs);

                        hostRecordDate = dateUtils.convertTimeZone((Date) queryResult[0], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue());

                        StgRouting stgRouting = new StgRouting();
                        stgRouting.generateDefaultValues(agentInfo);
                        stgRouting.setHostLastModifiedDate(hostRecordDate);
                        stgRouting.setHostOrganization((queryResult[1] != null)? queryResult[1].toString() : "");

                        stgRouting.setRouteCode(Objects.toString(queryResult[3], null));
                        stgRouting.setRouteDesc(Objects.toString(queryResult[4], null));
                        stgRouting.setMrpRouteRev(Objects.toString(queryResult[5], null));
                        stgRouting.setRouteType(Objects.toString(queryResult[6], null));
                        stgRouting.setRouteReleased(Objects.toString(queryResult[7], null));
                        stgRouting.setRouteNumber((queryResult[8] != null)? ((Number)queryResult[8]).longValue() : 1L);

                        stgRouting.setStepOrder((queryResult[11] != null)? ((Number)queryResult[11]).longValue() : 0L); // default not given

                        stgRouting.setOperationCode((queryResult[12] != null)? (String) queryResult[12] : "  ");

                        stgRouting.setRoutingSequenceId(1L);

                        stgRouting.setSupersedePrev("F");
                        stgRouting.setLaunchExternalType("N");
                        stgRouting.setAltOperation("N");
                        stgRouting.setHostLastImportDate(dateUtils.getCurrentUTCDate());
                        stgRouting.setStepOrderSub((queryResult[13] != null)? ((Number)queryResult[13]).longValue() : 1L);
                        stgRouting.setWorkCenter(Objects.toString(queryResult[14], null));
                        response = stgRoutingDAO.saveRouting(stgRouting, true, logId, agentInfo, logs);
                        if (canUpdateCurrentDate(hostRecordDate, currentDate)) {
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
                    "InterfaceDeltekToTipQAService.processAgentRouting Exception: " + e.getMessage(), logs, stackTrace);
            logger.error("InterfaceDeltekToTipQAService.processAgentRouting Exception ", e);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Routing");
        }
        return response;
    }


    public Boolean processSubAgentOperations(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws Exception {
        // OPERATION
        Boolean response = false;
        try {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Operation Subagent", logs);

            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;

            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "OPERATION");
            lastRan = hostDateObj.getDateModified();

            String mainViewName = "TIPQA_OPERATION_V";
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
                    currentDate = lastRan;

                    List<Object[]> hostOperations = interfaceDeltekToTipQaDAO.getOperationsDataFromView(mainViewName, lastRan,
                            agentOptions, sessionFactoryDEL, agentInfo);
                    for (Object[] queryResult : hostOperations) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Operation record: " + (String) queryResult[2], logs);

                        hostRecordDate = (Date) queryResult[0];

                        StgOperation stgOperation = new StgOperation();
                        stgOperation.setrStatus("A");
                        stgOperation.setTransType("A");
                        stgOperation.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgOperation.setHostMrpType(agentInfo.getMrpType());
                        stgOperation.setHostLastImportDate(dateUtils.getCurrentUTCDate());
                        stgOperation.setHostLastModifiedDate(hostRecordDate);
                        stgOperation.setHostOrganization(Objects.toString(queryResult[1], null));
                        stgOperation.setOperationCode(Objects.toString(queryResult[2], null));
                        stgOperation.setOperationDesc((queryResult[3] != null) ? queryResult[3].toString() : "");

                        response = stgOperationDAO.saveOperation(stgOperation, true, logId, agentInfo, logs);
                        if (canUpdateCurrentDate(hostRecordDate, currentDate)) {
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
                    "InterfaceDeltekToTipQAService.processSubAgentOperation Exception: " + e.getMessage(), logs, stackTrace);
            logger.error("InterfaceDeltekToTipQAService.processSubAgentOperation Exception ", e);
        } finally {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Operation", logs);
        }

        return response;
    }

    @Override
    public Boolean processAgentOperation(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Agent Operation", logs);
            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            Date lastRan = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "OPERATION", interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();

            Date hostRecordDate = null;
            Date currentDate = null;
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

                    currentDate = lastRan;

                    List<Object[]> hostOperations = interfaceDeltekToTipQaDAO.getOperationsDataFromView(viewName, lastRan, agentOptions,
                            sessionFactoryDEL, agentInfo);

                    for (Object[] queryResult: hostOperations) {
                        hostRecordDate = dateUtils.convertTimeZone((Date) queryResult[0], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue());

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
                        if (canUpdateCurrentDate(hostRecordDate, currentDate)) {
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
                    "InterfaceDeltekToTipQAService.processAgentOperation Exception: " + e.getMessage(), logs, stackTrace);
            logger.error("InterfaceDeltekToTipQAService.processAgentOperation Exception ", e);
        } finally {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Operation", logs);
            agentLog.pushAgentLog(logs, true);
        }
        return response;
    }

    @Override
    public Boolean processAgentRepairOrder(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;

        return response;
    }


    private void populateReceiverFromView(StgReceiver stgReceiver, Object[] queryResult, Boolean unitOfMeasure) {
        stgReceiver.setHostLastModifiedDate((Date) queryResult[0]);
        Long receiptLine = stgReceiver.convertToLong(queryResult[5]);
        stgReceiver.setReceiverNum(Objects.toString(queryResult[6], null));
        stgReceiver.setPartNumber(Objects.toString(queryResult[8], null));
        stgReceiver.setPartRevision(Objects.toString(queryResult[9], null));
        stgReceiver.setSupplier(Objects.toString(queryResult[10], null));
        stgReceiver.setSiteCode(Objects.toString(queryResult[11], null));
        stgReceiver.setManufacturer(Objects.toString(queryResult[12], null));
        stgReceiver.setProject(Objects.toString(queryResult[13], null));
        stgReceiver.setPoNumber(Objects.toString(queryResult[14], null));
        Long lineNumber =  stgReceiver.convertToLong(queryResult[15]);
        Long releaseNum =  stgReceiver.convertToLong(queryResult[16]);
        Long shipmentNum =  stgReceiver.convertToLong(queryResult[17]);
        stgReceiver.setCommRefNum(Objects.toString(queryResult[21], null));
        stgReceiver.setHostOrderNumber(Objects.toString(queryResult[22], null));
        stgReceiver.setInspRequired(Objects.toString(queryResult[23], null));
        BigDecimal lotQty = (BigDecimal) queryResult[18];
        lotQty = ((lotQty == null) ? (BigDecimal) queryResult[24] : lotQty);
        BigDecimal lotQtyUom = (BigDecimal) queryResult[25];
        stgReceiver.setDateRec((Date) queryResult[27]);
        stgReceiver.setDueDate((Date) queryResult[28]);
        stgReceiver.setPurchPrice((BigDecimal)queryResult[30]);
        stgReceiver.setFactoryCode(Objects.toString(queryResult[31], null));
        stgReceiver.setLocation(Objects.toString(queryResult[32], null));
        stgReceiver.setWarehouse(Objects.toString(queryResult[34], null));
        stgReceiver.setDateCompleted((Date)queryResult[35]);
        stgReceiver.setPartBuyer(Objects.toString(queryResult[36], null));
        stgReceiver.setHostOrganization(Objects.toString(queryResult[39], null));
        stgReceiver.setUnitOfMeasure(Objects.toString(queryResult[40], null));

        if(BigDecimal.ZERO.compareTo(lotQty) == 0) {
            stgReceiver.setTransType("D");
        }
        stgReceiver.setInspOrigin("R");
        stgReceiver.setTransactionType("RECEIVE");
        stgReceiver.setAttachmentGrp(0);
        stgReceiver.setAttachmentOnlyUpdate("F");
        stgReceiver.setStepOrder(BigDecimal.ONE.longValue());
        stgReceiver.setShipmentNum(shipmentNum);
        stgReceiver.setLineNumber(lineNumber);
        stgReceiver.setReleaseNum(releaseNum);
        stgReceiver.setReceiptLine(receiptLine);
        if(!isNull(unitOfMeasure) && unitOfMeasure) {
            stgReceiver.setLotQty(lotQtyUom);
        } else {
            stgReceiver.setLotQty(lotQty);
        }
    }

    private Date getMaxReceiverDate(Object [] receiverQueryResult, String interfaceTimeZoneId) {
        Date headerTimeStamp = dateUtils.convertTimeZone((Date) receiverQueryResult[0], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue());
        Date lineTimeStamp = dateUtils.convertTimeZone((Date) receiverQueryResult[1], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue());
        Date poLineTimeStamp = dateUtils.convertTimeZone((Date) receiverQueryResult[2], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue());
        Date maxTimeStamp = headerTimeStamp;
        if(!isNull(poLineTimeStamp) && canUpdateCurrentDate(poLineTimeStamp, maxTimeStamp)) {
            maxTimeStamp = poLineTimeStamp;
        }
        if(!isNull(lineTimeStamp) && canUpdateCurrentDate(lineTimeStamp, maxTimeStamp)) {
            maxTimeStamp = lineTimeStamp;
        }
        return maxTimeStamp;
    }

    @Override
    public Boolean processAgentReceiver(AgentInfoDTO agentInfo, long logId)
            throws Exception{
        Boolean response = false;
        final String viewName = "TIPQA_RECEIVER_V";
        final  String subAgentViewName = "TIPQA_RECEIVER_TRANSACT_V";
        final String tableName = "RECEIVER";
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
           DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
           if (isNull(agentOptions.substitutePartNumber) || agentOptions.substitutePartNumber.isEmpty()) {
               agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                       " Parameter \"Substitute Value when Item Number is not provided on Receiver\" is not setup for processing RI in Deltek Receiver agent Options tab");
               return false;
           }

           if (agentOptions.companyID.isEmpty()) {
               agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Receiver filter 'companyID' is empty");
               return false;
           }
           Boolean unitOfMeasure = agentOptions.unitOfMeasureControl;
           agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Sub Agent Receiver");
           String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
           GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), tableName, interfaceTimeZoneId);
           Date lastRan = hostDateObj.getDateModified();
           String startDateStr = agentOptions.startDate;


           Date hostRecordDate = null;
           Date currentDate = null;
           SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            Date startDate = null;
            if(!StringHelper.isNullorEmpty(startDateStr)) {
                SimpleDateFormat dateFormatter = new SimpleDateFormat("MM/dd/yyyy");
                startDate = dateFormatter.parse(startDateStr);
            }
            String[] poLineTypes = null;
            if(!StringHelper.isNullorEmpty(agentOptions.pOLineTypes)) {
                poLineTypes = agentOptions.pOLineTypes.split(";");
            }
            if (!isNull(sessionFactoryDel)) {
               try {
                   Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, viewName, agentInfo);
                   Boolean subAgentViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, subAgentViewName, agentInfo);
                   if (!isMainViewPresent) {
                       agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Receiver View: " + viewName + " is missing", logs);
                       return false;
                   }

                   if (!subAgentViewPresent) {
                       agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING, "Serial Num View: " + subAgentViewName + " is missing", logs);
                   }

                   List<Object[]> hostReceivers = interfaceDeltekToTipQaDAO.getHostReceivers(sessionFactoryDel, agentOptions,
                           viewName, lastRan, startDate, poLineTypes, agentInfo);

                   currentDate = lastRan;
                   for (Object[] queryResult : hostReceivers) {
                       agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                               "Receiver Record : " + (String) queryResult[6], logs);
                       StgReceiver stgReceiver = new StgReceiver();
                       stgReceiver.generateDefaultValues(agentInfo);
                       populateReceiverFromView(stgReceiver, queryResult, unitOfMeasure);
                       stgReceiver.setHostLastImportDate(dateUtils.getCurrentUTCDate());
                       hostRecordDate = getMaxReceiverDate(queryResult, interfaceTimeZoneId);
                       String partNumber = stgReceiver.getPartNumber();
                       BigDecimal lotQty = stgReceiver.getLotQty();
                       if (StringUtils.isBlank(partNumber) && BigDecimal.ZERO.compareTo(lotQty) < 0) {
                           partNumber = agentOptions.substitutePartNumber;
                           if(StringUtils.isBlank(partNumber)) {
                               agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
                                       "Both Receiver Part Number and Substitute Part Number are blank", logs);
                           } else {
                               agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
                                       "Receiver came with NULL Part Number, replaced with " + partNumber, logs);
                               stgReceiver.setPartNumber(partNumber);
                           }
                       }
                       response = stgReceiverDAO.saveReceiver(stgReceiver, true, logId, agentInfo, logs);
                       if (!isNull(hostRecordDate) && canUpdateCurrentDate(hostRecordDate, currentDate)) {
                           currentDate = hostRecordDate;
                       }
                       if (subAgentViewPresent) {
                           processSubAgentSerialNum(stgReceiver, agentInfo, sessionFactoryDel, logId, logs, subAgentViewName, unitOfMeasure);
                       }
                   }
               }  finally {
                   interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
               }
           }
       } catch (Exception e) {
           String stackTrace = AgentUtil.getStackTraceMessage(e);
           agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                   "InterfaceDeltekToTipQaService.processAgentReceiver Exception: " + e.getMessage(), logs, stackTrace);
           logger.error("InterfaceDeltekToTipQaService.processAgentReceiver Exception: ", e);
       } finally {
           agentLog.pushAgentLog(logs, true);
           agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Receiver");
       }
        return  response;
    }

    private void populateSerialNumRecordFromVew(StgSerialNum serialNum, Object[] queryResult, Boolean unitOfMeasure) {
        serialNum.setDateCode(Objects.toString(queryResult[1], null));
        BigDecimal quantity = null;
        if(!isNull(unitOfMeasure) && unitOfMeasure) {
            quantity = (BigDecimal) queryResult[3];
        } else {
            quantity = (BigDecimal) queryResult[2];
        }
        serialNum.setQuantity(quantity);
        serialNum.setLotCode( Objects.toString(queryResult[6], null));
        serialNum.setAction(Objects.toString(queryResult[7], null));
        serialNum.setSerialNumber(Objects.toString(queryResult[5], null));
        serialNum.setHostSerialLotSubKey(convertBigDecimalToLong(queryResult[9]));
    }

    private void processSubAgentSerialNum(StgReceiver stgReceiver, AgentInfoDTO agentInfo, SessionFactory sessionFactoryDel,
                                           long logId, List<AgentLogDTO> logs,String viewName,  Boolean unitOfMeasure) throws Exception {
        try {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Started Serial Num Subagent" , logs);

            List<Object[]> hostSerialNumbers = interfaceDeltekToTipQaDAO.getHostSerialNumbers(sessionFactoryDel, stgReceiver.getHostOrganization(),
                    viewName, stgReceiver.getReceiverNum());
            for (Object[] queryResult : hostSerialNumbers) {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Serial Number Record: Serial Number: " + (String) queryResult[5] , logs);
                StgSerialNum serialNum = new StgSerialNum();
                serialNum.generateDefaultValues(agentInfo);
                populateSerialNumRecordFromVew(serialNum, queryResult, unitOfMeasure);
                serialNum.setReceiverNum(stgReceiver.getReceiverNum());
                serialNum.setHostOrganization(stgReceiver.getHostOrganization());
                serialNum.setHostOrderNumber(stgReceiver.getHostOrderNumber());
                serialNum.setHostLastImportDate(stgReceiver.getHostLastImportDate());


                stgSerialNumDAO.saveSerialNum(serialNum, true, logId, agentInfo, logs);
            }
        } catch (Exception e) {
            logger.error("InterfaceDeltekToTipQaService.processSubAgentSerialNum Exception", e);
        } finally {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Completed Serial Num Subagent" , logs);
        }
    }

    private String[] getOrganizationIDFilters(DeltekToQAOptions agentOptions) {
        String organizationID = agentOptions.companyID;
        return organizationID.split(";");
    }

    private DeltekToQAOptions getDeltekOptions(AgentInfoDTO agentInfo) {
        return agentInfo.getInterfaceOptions().deltekToQAOptions;
    }



    @Override
    public Boolean processAgentDepartment(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        final String viewName = "TIPQA_DEPARTMENT_V";
        final String tableName = "DEPARTMENT";
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Agent Department ");
            if (agentOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Department filter 'companyID' is empty");
                return false;
            }
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), tableName, interfaceTimeZoneId);
            Date lastRan = null;
            lastRan = hostDateObj.getDateModified();

            Date hostRecordDate = null;
            Date currentDate = null;
            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if(!isNull(sessionFactoryDeltek)) {

                try {
                    Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, viewName, agentInfo);
                    if (!isMainViewPresent) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Department View: " + viewName + " is missing", logs);
                        return false;
                    }
                    List<Object[]> hostDepartments = interfaceDeltekToTipQaDAO.getHostDepartmentRecords(sessionFactoryDeltek,
                            agentOptions, viewName, lastRan, agentInfo);
                    currentDate = lastRan;
                    for (Object[] queryResult : hostDepartments) {
                        String deptCode = StringHelper.getStringValueFromQueryResult(queryResult[2]);
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Department Record: Department Code: " + deptCode, logs);
                        StgDepartment stgDepartment = new StgDepartment();
                        hostRecordDate = dateUtils.convertTimeZone((Date) queryResult[0], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue());
                        stgDepartment.generateDefaultValues(agentInfo);
                        stgDepartment.setDeptNumber(StringHelper.getStringValueFromQueryResult(queryResult[1]));
                        stgDepartment.setDeptCode(deptCode);
                        stgDepartment.setDeptName(StringHelper.getStringValueFromQueryResult(queryResult[3]));
                        stgDepartment.setHostOrganization(StringHelper.getStringValueFromQueryResult(queryResult[4]));
                        stgDepartment.setHostLastModifiedDate(hostRecordDate);
                        stgDepartment.setHostLastImportDate(dateUtils.getCurrentUTCDate());

                        response = stgDepartmentDAO.saveStgDepartment(stgDepartment, true, logId, agentInfo, logs);
                        if (canUpdateCurrentDate(hostRecordDate, currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                }
            }
        } catch (Exception e) {
            String stackTrace = AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaService.processAgentDepartment Exception: " + e.getMessage(), logs, stackTrace);
            logger.error("InterfaceDeltekToTipQaService.processAgentDepartment Exception ", e);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Department");
        }
        return  response;
    }

    @Override
    public Boolean processAgentWorkCenter(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        final String viewName = "TIPQA_WORK_CENTER_V";
        final String tableName = "WORK_CENTER";
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            if (agentOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Work Center filter 'companyID' is empty");
                return false;
            }
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Agent Work Center ");
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), tableName, interfaceTimeZoneId);
            Date lastRan = null;
            lastRan = hostDateObj.getDateModified();

            Date hostRecordDate = null;
            Date currentDate = null;
            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryDeltek)) {
                try {

                    Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, viewName, agentInfo);

                    if (!isMainViewPresent) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "Work Center View: " + viewName + " is missing", logs);
                        return false;
                    }
                    List<Object[]> hostWorkCenters = interfaceDeltekToTipQaDAO.getHostWorkCenters(sessionFactoryDeltek, agentOptions, viewName,
                            lastRan, agentInfo);

                    currentDate = lastRan;

                    for (Object[] queryResult : hostWorkCenters) {
                        StgWorkCenter stgWorkCenter = new StgWorkCenter();
                        hostRecordDate = dateUtils.convertTimeZone((Date) queryResult[0], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue());
                        stgWorkCenter.generateDefaultValues(agentInfo);
                        stgWorkCenter.setHostOrganization(StringHelper.getStringValueFromQueryResult(queryResult[1]));
                        stgWorkCenter.setHostLastModifiedDate(hostRecordDate);
                        stgWorkCenter.setHostLastImportDate(dateUtils.getCurrentUTCDate());
                        stgWorkCenter.setWorkCenter(StringHelper.getStringValueFromQueryResult(queryResult[4]));
                        stgWorkCenter.setWcDesc(StringHelper.getStringValueFromQueryResult(queryResult[5]));

                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Work Center Record: Work Center: " + stgWorkCenter.getWorkCenter(), logs);

                        response = stgWorkCenterDAO.saveStgWorkCenter(stgWorkCenter, true, logId, agentInfo, logs);
                        if (canUpdateCurrentDate(hostRecordDate, currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                }
            }
        }catch (Exception e) {
            String stackTrace = AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaService.processAgentWorkCenter Exception: " + e.getMessage(), logs, stackTrace);
            logger.error("InterfaceDeltekToTipQaService.processAgentWorkCenter Exception: ", e);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Center");
        }
        return  response;
    }
    
    @Override
    public Boolean processAgentPersonnel(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        
        List<AgentLogDTO> logs = new ArrayList<>();
        GHostTableDates hostDateObj = null; 
        Date lastRan = null;
        Date hostRecordDate = null;
        Date currentDate = null;
        
        SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);

        if(!isNull(sessionFactoryDeltek)) {
            try {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Agent Personnel ");
                final String viewName = "TIPQA_PERSONNEL_V";
                final String tableName = "PERSONNEL";
                Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, viewName, agentInfo);

                if (!isMainViewPresent) {
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Personnel View: " + viewName + " is missing", logs);
                    return false;
                }
 
                DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
                if(agentOptions.companyID.isEmpty()) {
                    agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Personnel filter 'companyID' is empty");
                    return false;
                }
                String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
                hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), tableName, interfaceTimeZoneId);
                lastRan = hostDateObj.getDateModified();
                
                List<Object[]> hostPersonnel = interfaceDeltekToTipQaDAO.getPersonnelData(viewName, lastRan, agentOptions,
                        sessionFactoryDeltek, agentInfo);

                currentDate = lastRan;
                
                for(Object[] queryResult : hostPersonnel) {
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Personnel Record: Personnel Id: " + (String) queryResult[4],logs);
                    hostRecordDate = dateUtils.convertTimeZone((Date) queryResult[0], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue());
                    
                    StgPersonnel stgPersonnel = interfaceDeltekToTipQaDAO.getStgPersonnelObject(queryResult, agentInfo);
                    response = stgPersonnelDAO.saveOrUpdatePersonnel(stgPersonnel, true, logId, agentInfo, logs);
                    
                    StgPersonnelBum stgPersonnelBum = interfaceDeltekToTipQaDAO.getStgPersonnelBumObject(queryResult, agentInfo);
                    response = stgPersonnelBumDAO.saveOrUpdatePersonnelBum(stgPersonnelBum, true, logId, agentInfo, logs);
                    
                    if(canUpdateCurrentDate(hostRecordDate, currentDate)) {
                        currentDate = hostRecordDate;
                    }
                }
            
            } catch (Exception e) {
                logger.error("InterfaceDeltekToTipQaService.processAgentPersonnel Exception ", e);
                String stackTrace =  AgentUtil.getStackTraceMessage(e);
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "InterfaceDeltekToTipQaService.processAgentPersonnel Exception: " + e.getMessage(),logs, stackTrace);
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                agentLog.pushAgentLog(logs, true);
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Personnel");
                
            }
        }
        return  response;
    }

    private Long convertBigDecimalToLong(Object object) {
        if(object == null) {
            return  null;
        }
        BigDecimal value = (BigDecimal) object;
        return value.longValue();
    }

    private void populateSnTranStampFromView(IntSnTransTmp intSnTransTmp, Object[] queryResult, String interfaceTimeZoneId) {
        int fieldNo = 0;
        intSnTransTmp.setPartNumber(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setSerialnum(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setWorkOrder(Objects.toString(queryResult[fieldNo++], null));
        fieldNo++; // timestamp
        intSnTransTmp.setOperation(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setAttachmentGrp(convertBigDecimalToLong(queryResult[fieldNo++]));
        intSnTransTmp.setOpdatetime(dateUtils.convertTimeZone((Date) queryResult[fieldNo++], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue()));
        intSnTransTmp.setOperator(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setDefectnum(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setComponent(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setDesignate(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setCompvend(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setTransTmpMtsn((Long) queryResult[fieldNo++]);
        intSnTransTmp.setOperresp(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setQueTimeHrs((BigDecimal) queryResult[fieldNo++]); //15
        intSnTransTmp.setRetestInsp(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setDefectQty(convertBigDecimalToLong(queryResult[fieldNo++]));
        BigDecimal ncSn =  (BigDecimal) queryResult[fieldNo++];
        intSnTransTmp.setNcsn(ncSn == null ? null : ncSn.longValue());
        BigDecimal chamber =  (BigDecimal) queryResult[fieldNo++];
        intSnTransTmp.setChamber(chamber == null ? null : chamber.byteValue());
        intSnTransTmp.setTestSet(Objects.toString(queryResult[fieldNo++], null));
        BigDecimal system =  (BigDecimal) queryResult[fieldNo++];
        intSnTransTmp.setSystem(system == null ? null : system.byteValue());
        intSnTransTmp.setStation(Objects.toString(queryResult[fieldNo++], null));
        BigDecimal channel = (BigDecimal) queryResult[fieldNo++];
        intSnTransTmp.setChannel(channel == null ? null : channel.byteValue());
        intSnTransTmp.setCycle(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setTemp(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setVoltage(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setVib(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setNotesMtsn(convertBigDecimalToLong(queryResult[fieldNo++]));
        intSnTransTmp.setFailureSn(convertBigDecimalToLong(queryResult[fieldNo++]));
        intSnTransTmp.setFailureGrouping(convertBigDecimalToLong(queryResult[fieldNo++]));
        intSnTransTmp.setFailureParent(convertBigDecimalToLong(queryResult[fieldNo++]));
        intSnTransTmp.setEssSessionSn(convertBigDecimalToLong(queryResult[fieldNo++]));
        intSnTransTmp.setEssTestdate((Date) queryResult[fieldNo++]);
        intSnTransTmp.setEssSetNumber(convertBigDecimalToLong(queryResult[fieldNo++]));
        intSnTransTmp.setEssSetPosition(convertBigDecimalToLong(queryResult[fieldNo++]));
        intSnTransTmp.setEssSetPosition(convertBigDecimalToLong(queryResult[fieldNo++]));  //35
        intSnTransTmp.setDefectPopupSn(convertBigDecimalToLong(queryResult[fieldNo++]));
        intSnTransTmp.setTestCycle(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setTestTime(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setEti(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setFailDepOnEnv(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setAmbient(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setBurninTemp(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setBurninTempDesc(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setVibrLvl(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setVibrLvlDesc(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setOtherEnv(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setBit(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setFunctional(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setAtp(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setAte(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setVisual(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setPhotometrics(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setOtherDetect(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setOtherDetectDesc(Objects.toString(queryResult[fieldNo++], null));
        fieldNo++;
        fieldNo++;
        intSnTransTmp.setPartRev(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setPrevWorkOrder(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setNcnumber(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setNcLetter(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setLineQty(convertBigDecimalToLong(queryResult[fieldNo++]));
        fieldNo++;
        fieldNo++;
        intSnTransTmp.setWorkCenter(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setDateCode(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setAccepted(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setDateCodeQuantity(convertBigDecimalToLong(queryResult[fieldNo++]));
        intSnTransTmp.setLotCode(Objects.toString(queryResult[fieldNo++], null));
        fieldNo++;
        fieldNo++;
        fieldNo++;
        fieldNo++;
        intSnTransTmp.setStoredUid(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setRawUid(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setConcatenatedUid(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setLabelPrinted(Objects.toString(queryResult[fieldNo++], null));
        intSnTransTmp.setHostOrganization(Objects.toString(queryResult[fieldNo], null));
    }

    Boolean canUpdateCurrentDate(Date hostRecordDate, Date currentDate){
        return (hostRecordDate.compareTo(currentDate) > 0);
    }


    Boolean processAgentPoClause(AgentInfoDTO agentInfo, long logId) throws Exception{


        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();

        try {

            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Po Clause");

            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            if (agentOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Po Clause filter 'companyID' is empty");
                return  false;
            }
            SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            String viewNameForClause = "TIPQA_PO_LINE_CLAUSE_V";
            Boolean isClauseViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, viewNameForClause, agentInfo);

            if (!isClauseViewPresent) {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Po Clause View: " + viewNameForClause + " is missing", logs);
                return false;
            }

            response = processSubTaskPoClause(agentInfo, logId, viewNameForClause, agentOptions, sessionFactoryDel,  logs);

        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            logger.error("InterfaceDeltekToTipQaService.processAgentPoClause Exception ", e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaService.processAgentPoClause Exception: " + e.getMessage(), stackTrace);
        }
        return response;
    }

    @Override
    public Boolean processAgentItemMaster(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;
        try {
            response = processItemMaster(agentInfo, logId);
            response = processSubAgentAltItem(agentInfo, logId) && response;
        } catch (Exception e) {
            logger.error("InterfaceDeltekToTipQaService.processAgentItemMaster Exception ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaService.processAgentItemMaster Exception: " + e.getMessage(), stackTrace);
        }
        return response;
    }

    private Boolean processSubAgentAltItem(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        DeltekToQAOptions agentOptions;

        try {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Alternate Item", logs);

            agentOptions = getDeltekOptions(agentInfo);

            if (agentOptions.companyID == null || agentOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Alternate Item filter 'Company Id' is empty");
                return false;
            }

            String altItemViewName = "TIPQA_ALT_ITEM_V";
            String altItemTableName = "ALT_PART";

            SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            Date hostAltItemRecordDate = null;
            Date currentDate = null;

            GHostTableDates hostAltItemDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), altItemTableName);
            Date altItemLastRan = hostAltItemDateObj.getDateModified();

            if (!isNull(sessionFactoryDel)) {
                try {
                    Boolean isAltItemViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, altItemViewName, agentInfo);

                    if (!isAltItemViewPresent) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Alternate Item View: " + altItemViewName + " is missing", logs);
                        return false;
                    }

                    List<Object[]> hostAltItems = interfaceDeltekToTipQaDAO.getHostAltItems(sessionFactoryDel, agentOptions, altItemViewName,
                            altItemLastRan, agentInfo);

                    currentDate = altItemLastRan;

                    for (Object[] queryResult : hostAltItems) {
                        int resultIndex = 0;
                        hostAltItemRecordDate = (Date) queryResult[resultIndex++];
                        String partNumber = (String) queryResult[resultIndex++];
                        long altPartSeqNo = Long.valueOf(String.valueOf(queryResult[resultIndex++]));
                        String supplierPartNumber = (String) queryResult[5];
                        String mfgPartNumber = (String) queryResult[8];

                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Alternate Item: Part Number: " + partNumber + "; Sequence: " + altPartSeqNo +
                                        "; Mfg. PN: " + mfgPartNumber + "; Supplier PN: " + supplierPartNumber, logs);

                        StgAltItem stgAltItem = new StgAltItem();
                        stgAltItem.setPartNumber(partNumber);
                        stgAltItem.setAltPartSeqNo(altPartSeqNo);
                        stgAltItem.setPreferredPart(queryResult[resultIndex] == null ? null : queryResult[resultIndex].toString()); //3
                        resultIndex++;
                        stgAltItem.setSupplier((String) queryResult[resultIndex++]); //4
                        stgAltItem.setSupplierPartNumber(supplierPartNumber);
                        resultIndex++;
                        stgAltItem.setSupplierPartRev((String) queryResult[resultIndex++]);
                        stgAltItem.setManufacturer((String) queryResult[resultIndex++]);
                        stgAltItem.setMfgPartNumber(mfgPartNumber);
                        resultIndex++;
                        stgAltItem.setMfgPartRev((String) queryResult[resultIndex++]);
                        stgAltItem.setHostOrganization((String) queryResult[resultIndex++]);

                        stgAltItem.generateDefaultValues(agentInfo);

                        stgAltItem.setHostLastImportDate(dateUtils.getCurrentUTCDate());
                        stgAltItem.setHostLastModifiedDate(hostAltItemRecordDate);

                        response = stgAltItemDAO.saveAltItem(stgAltItem, true, logId, agentInfo, logs);
                        if (canUpdateCurrentDate(hostAltItemRecordDate, currentDate)) {
                            currentDate = hostAltItemRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostAltItemDateObj, currentDate, altItemLastRan);
                }
            }
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaService.processSubagentAltItem: " + e.getMessage(), logs, stackTrace);
            logger.error("InterfaceDeltekToTipQaService.processSubagentAltItem: ", e);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Alternate Item");
        }
        return response;
    }


    private Boolean insertItemClauseRelatedToQualityClause(AgentInfoDTO agentInfo, long logId, String viewName, DeltekToQAOptions agentOptions, SessionFactory sessionFactoryDel, List<AgentLogDTO> logs) throws Exception{
        Boolean response = false;
        try {

            if (!isNull(sessionFactoryDel)) {

                Date poLineClauseTimeStamp = null;
                Date stdTxtTimeStamp = null;

                String poLineClauseTable = "PO_LINE_CLAUSE_TABLE";
                String poLineStdTxtTimeStampTable = "PO_LINE_STD_TXT_TABLE";

                String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
                GHostTableDates poLineClauseObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), poLineClauseTable, interfaceTimeZoneId);
                poLineClauseTimeStamp = poLineClauseObj.getDateModified();

                GHostTableDates stdTxtTimeStampObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), poLineStdTxtTimeStampTable, interfaceTimeZoneId);
                stdTxtTimeStamp = stdTxtTimeStampObj.getDateModified();

                Date hostPoLineClauseTimeStamp = null;
                Date hostStdTxtTimeStamp = null;

                Date currentPoLineClauseTimeStamp = null;
                Date currentStdTxtTimeStamp = null;
                try {

                    List<Object[]> hostQualityClause = interfaceDeltekToTipQaDAO.getPOLineClauseData(viewName, poLineClauseTimeStamp,
                            stdTxtTimeStamp, agentOptions, sessionFactoryDel, agentInfo);
                    if(isNull(poLineClauseTimeStamp)) {
                        poLineClauseTimeStamp = dateUtils.getDateForMissingGHostTableDate();
                    }

                    if(isNull(stdTxtTimeStamp)) {
                        stdTxtTimeStamp = dateUtils.getDateForMissingGHostTableDate();
                    }

                    currentPoLineClauseTimeStamp = poLineClauseTimeStamp;
                    currentStdTxtTimeStamp = stdTxtTimeStamp;

                    for (Object[] queryResults : hostQualityClause) {

                        StgPoLineItemClause stgPoLineItemClause = getStgPoLineItemClauseObject(queryResults, agentInfo);
                        hostPoLineClauseTimeStamp = dateUtils.convertTimeZone((Date) queryResults[0], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue());
                        hostStdTxtTimeStamp = dateUtils.convertTimeZone((Date) queryResults[1], interfaceTimeZoneId, EnumTypes.TIMEZONE_ID.UTC.getValue());

                        response = stgPoLineDAO.savePoLineItemClasue(stgPoLineItemClause, true, logId, agentInfo, logs);
                        if (!isNull(hostPoLineClauseTimeStamp) && canUpdateCurrentDate(hostPoLineClauseTimeStamp, currentPoLineClauseTimeStamp)) {
                            currentPoLineClauseTimeStamp = hostPoLineClauseTimeStamp;
                        }

                        if (!isNull(hostStdTxtTimeStamp) && canUpdateCurrentDate(hostStdTxtTimeStamp, currentStdTxtTimeStamp)) {
                            currentStdTxtTimeStamp = hostStdTxtTimeStamp;
                        }

                    }

                } finally {
                    interfaceDAO.setAgentHostTableDate(poLineClauseObj, currentPoLineClauseTimeStamp, poLineClauseTimeStamp);
                    interfaceDAO.setAgentHostTableDate(stdTxtTimeStampObj, currentStdTxtTimeStamp, stdTxtTimeStamp);
                }
            }
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaService.insertItemClauseRelatedToQualityClause: " + e.getMessage(), logs, stackTrace);
            logger.error("InterfaceDeltekToTipQaService.insertItemClauseRelatedToQualityClause: ", e);
        }
        finally {
            agentLog.pushAgentLog(logs, true);
        }
        return response;
    }

    private List<String> autoGenerateSerialNumber(GItemMaster itemMasterForGeneration, int targetNumberOfSerials,
                                                  String workOrder, long logId, AgentInfoDTO agentInfo) throws IOException, SQLException {
        List<String> serialList = new ArrayList<>();
        boolean removeStarting = false;
        String startingSerial = "";

        if (!StringHelper.isNullorEmpty(itemMasterForGeneration.getLastSerialNumberUsed())) {
            startingSerial = itemMasterForGeneration.getLastSerialNumberUsed();
            removeStarting = true;
            targetNumberOfSerials += 1;
        } else if (!StringHelper.isNullorEmpty(itemMasterForGeneration.getStartingSerialNumber())) {
            startingSerial = itemMasterForGeneration.getStartingSerialNumber();
        }

        if(serialNumberRangeService.serialPatternMatch(itemMasterForGeneration.getPatternNumber(), itemMasterForGeneration.getStartingSerialNumber())){
            SerialNumberRangeRequestDTO serialNumberRangeRequestDTO = new SerialNumberRangeRequestDTO();
            serialNumberRangeRequestDTO.setStartingSerial(startingSerial);
            if(!StringHelper.isNullorEmpty(itemMasterForGeneration.getEndingSerialNumber())) {
                serialNumberRangeRequestDTO.setEndingSerial(itemMasterForGeneration.getEndingSerialNumber());
            }
            serialNumberRangeRequestDTO.setBusinessUnit(itemMasterForGeneration.getBusinessUnit());
            serialNumberRangeRequestDTO.setPartNumber(itemMasterForGeneration.getPartNumber());
            serialNumberRangeRequestDTO.setSerialPattern(itemMasterForGeneration.getPatternNumber());
            serialNumberRangeRequestDTO.setQuantity(targetNumberOfSerials);
            serialNumberRangeRequestDTO.setRemoveStarting(removeStarting);
            serialNumberRangeRequestDTO.setCheckDupPnSn("P");
            serialNumberRangeRequestDTO.setModuleType("G");
            serialNumberRangeRequestDTO.setSnUniqueOrSnPn("P");

            SerialNumberRangeResponseDTO responseDTO = serialNumberRangeService.getSerialNumberRangeAuto(serialNumberRangeRequestDTO);
            if(!StringHelper.isNullorEmpty(responseDTO.getMessage())){
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        String.format("(Work Order: %s) Unable to auto assign work order serial numbers because %s",
                                workOrder, responseDTO.getMessage()));
            }else{
                serialList = responseDTO.getSerialNumbers();
            }
        }
        return serialList;
    }
}
