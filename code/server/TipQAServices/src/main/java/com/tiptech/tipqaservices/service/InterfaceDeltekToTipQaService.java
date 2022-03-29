// LINT_TAG 8D1628F0060FC3BB5957DC4EFE81C3036ED814D6DCB853F59F9DD5480CE654F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.GProjectTaskDAO;
import com.tiptech.tipqadatamodel.dao.GSerialAssignDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDeltekViewsToTipQaDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.StgAltItemDAO;
import com.tiptech.tipqadatamodel.dao.StgAslDAO;
import com.tiptech.tipqadatamodel.dao.StgBomDAO;
import com.tiptech.tipqadatamodel.dao.StgCommCodeDAO;
import com.tiptech.tipqadatamodel.dao.StgCustomerDAO;
import com.tiptech.tipqadatamodel.dao.StgDepartmentDAO;
import com.tiptech.tipqadatamodel.dao.StgInventoryTransactionsDAO;
import com.tiptech.tipqadatamodel.dao.StgItemMasterDAO;
import com.tiptech.tipqadatamodel.dao.StgOperationDAO;
import com.tiptech.tipqadatamodel.dao.StgPersonnelBumDAO;
import com.tiptech.tipqadatamodel.dao.StgPersonnelDAO;
import com.tiptech.tipqadatamodel.dao.StgPoLineDAO;
import com.tiptech.tipqadatamodel.dao.StgProjectDAO;
import com.tiptech.tipqadatamodel.dao.StgReceiverDAO;
import com.tiptech.tipqadatamodel.dao.StgRoutingDAO;
import com.tiptech.tipqadatamodel.dao.StgSerialAssignDAO;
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
import com.tiptech.tipqadatamodel.domain.GItemMasterExt;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.GWorkOrderType;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.STGInventoryTransaction;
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
import com.tiptech.tipqadatamodel.domain.StgSerialAssign;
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
import com.tiptech.tipqadatamodel.dto.InterfaceAgentLogDTO;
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
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;

import static java.util.Objects.isNull;

/**
 * @author muntasir
 */
@Repository(value = "InterfaceDeltekToTipQaService")
@Scope("singleton")
public class InterfaceDeltekToTipQaService extends InterfaceDeltekService {

    final static Logger logger = LogManager.getLogger(InterfaceDeltekToTipQaService.class);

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
    private InterfaceDeltekViewsToTipQaDAO interfaceDeltekToTipQaDAO;

    @Autowired
    private StgAltItemDAO stgAltItemDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private SerialNumberRangeService serialNumberRangeService;

    @Autowired
    private StgSerialAssignDAO stgSerialAssignDAO;

    @Autowired
    private StgInventoryTransactionsDAO stgInventoryTransactionsDAO;

    @Autowired
    private GProjectTaskDAO gProjectTaskDAO;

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
    public Boolean processAgentBom(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;

        Date lastRan;
        Date hostRecordDate;
        Date currentDate = null;

        DeltekToQAOptions agentOptions;
        GHostTableDates hostDate;

        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        try {

            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Bom");

            agentOptions = getDeltekOptions(agentInfo);

            if (agentOptions.companyID == null || agentOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "BOM filter 'Company Id' is empty");
                return false;
            }

            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);

            hostDate = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "BOM", interfaceTimeZoneId);
            lastRan = hostDate.getDateModified();
            String viewName = "TIPQA_BOM_V";
            SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            String mainViewName = getFullyQualifiedViewName(viewName, getSchemaName(sessionFactoryDel));
            if (!isNull(sessionFactoryDel)) {
                Session session = sessionFactoryDel.openSession();
                try {


                    Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, viewName, agentInfo);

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

                    SnSetup snSetup = stgWorkOrderDAO.getSnSetup(agentInfo.getBusinessUnit());

                    for (Object[] queryResult : hostBomList) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }

                        hostRecordDate = (Date)queryResult[0];
                        StgBomUpper stgBomUpper = new StgBomUpper();
                        stgBomUpper.generateDefaultValues(agentInfo);
                        stgBomUpper.setHostLastModifiedDate(hostRecordDate);
                        stgBomUpper.setWorkOrder(StringHelper.getStringValueFromQueryResult(queryResult[23], snSetup.getSubstWorkOrder()));
                        stgBomUpper.setHostOrganization(StringHelper.getStringValueFromQueryResult(queryResult[24], ""));
                        stgBomUpper.setUlPartNumber(StringHelper.getStringValueFromQueryResult(queryResult[1]));
                        stgBomUpper.setUlPartRev(StringHelper.getStringValueFromQueryResult(queryResult[2], snSetup.getSubstPartRev()));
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
                        stgBomLower.setLlComponentReleaseDate((Date) queryResult[18]);
                        stgBomLower.setLlEffectStartDate((Date) queryResult[21]);
                        stgBomLower.setLlEffectEndDate((Date) queryResult[22]);
                        stgBomLower.setLlRefDesignator(StringHelper.trimAndGetNullOrNonBlankStringFromQueryResult(queryResult[9]));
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
                        stgBomLower.setSoftwareType("N");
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
                    interfaceDAO.setAgentHostTableDate(hostDate, currentDate, lastRan, interfaceTimeZoneId);
                    session.close();
                }
            }

        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekToTipQAService.processAgentBom", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Bom", interfaceAgentLogDTO);
        }
        return response;
    }

    @Override
    public Boolean processAgentCommodity(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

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
                    String viewStr = "TIPQA_COMM_CODE_V";
                    String viewName = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactoryDeltek));
                    Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, viewStr, agentInfo);

                    if (!isMainViewPresent) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Commodity View: " + viewName + " is missing", logs);
                        return false;
                    }

                    List<Object[]> hostCommodities = interfaceDeltekToTipQaDAO.getCommodityData(viewName, lastRan, agentOptions,
                            sessionFactoryDeltek, agentInfo);

                    currentDate = lastRan;

                    for (Object[] queryResult : hostCommodities) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }

                        String commRefNum = (String) queryResult[0];
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Commodity record: " + commRefNum, logs);

                        StgCommCode stgCommodity = new StgCommCode();
                        stgCommodity.setCommRefNum(commRefNum);
                        stgCommodity.setCommDesc(Objects.toString(queryResult[1], null));
                        stgCommodity.setHostOrganization(Objects.toString(queryResult[2], null));
                        hostRecordDate = (Date) queryResult[3];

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
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                }
            }

        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekToTipQAService.processAgentCommodity", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Commodity", interfaceAgentLogDTO);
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

    public Boolean processItemMaster(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ItemMaster");
            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            if(agentOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Item Master filter 'companyID' is empty");
                return false;
            }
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
            String viewStr = "TIPQA_ITEM_MASTER_V";
            String viewName = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactoryDel));

            if(!isNull(sessionFactoryDel)) {
                try{
                    Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, viewStr, agentInfo);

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
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        hostPartRecordDate = (Date) queryResult[0];
                        hostItemRecordDate = (Date) queryResult[1];
                        hostCstRecordDate = (Date) queryResult[2];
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
                    interfaceDAO.setAgentHostTableDate(hostPartDateObj, currentPartDate, partLastRan, interfaceTimeZoneId);
                    interfaceDAO.setAgentHostTableDate(hostItemDateObj, currentItemDate, itemLastRan, interfaceTimeZoneId);
                    interfaceDAO.setAgentHostTableDate(hostCstDateObj, currentCstDate, cstLastRan, interfaceTimeZoneId);
                }
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekToTipQaService.processItemMaster", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Item Master", interfaceAgentLogDTO);
        }
        return response;
    }

    @Override
    public Boolean processAgentWorkOrder(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception{
        return processAgentWorkOrderPriorToSnAssign(interfaceAgentLogDTO, true);
    }

    @Override
    public Boolean processAgentSnAssign(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return processAgentWorkOrderPriorToSnAssign(interfaceAgentLogDTO, false);
    }

    /**
     * this method is called for both "SN Assign" and "Work Order" agents, which ensures that the Work Order agent always runs prior to SNAssign.
     * @param interfaceAgentLogDTO
     * @param isFromWOrkOrder
     * @throws Exception
     */
    private Boolean processAgentWorkOrderPriorToSnAssign(InterfaceAgentLogDTO interfaceAgentLogDTO, Boolean isFromWOrkOrder) throws Exception{
        Boolean response;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        if (!isFromWOrkOrder) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "SNAssign is running the Work Order Agent prior to processing records");
        }
        response = this.processAgentWorkOrder(interfaceAgentLogDTO, null);

        if (isFromWOrkOrder) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Work Order Agent is now running the SNAssign Agent");
        }
        response &= processAgentSnAssignHost(interfaceAgentLogDTO);

        return  response;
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
        stgWorkOrder.setWorkOrderType(StringHelper.getStringValueFromQueryResult(queryResult[25], "S")); //S - Standard workorder
        stgWorkOrder.setWorkOrderNoteMtsn(memoService.saveMemo("G", businessUnit, Objects.toString(queryResult[26], null), 0L));
        stgWorkOrder.setMrpRouteRev(stgWorkOrder.getPartRevision());
        stgWorkOrder.setBldInvtAbbrv(Objects.toString(queryResult[27], null));
        stgWorkOrder.setBldProjAbbvr(Objects.toString(queryResult[28], null));
        stgWorkOrder.setSasyInvtAbbrv(Objects.toString(queryResult[29], null));
        stgWorkOrder.setRmInvtAbbrv(Objects.toString(queryResult[30], null));
        stgWorkOrder.setCsInvtAbbrv(Objects.toString(queryResult[31], null));
    }

    public Boolean processAgentWorkOrder(InterfaceAgentLogDTO interfaceAgentLogDTO, String subAgentWorkOrder)      // subAgentWorkOrder is not null if its run from its subagent
            throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        logger.trace("Deltek Work order agent info DTO is : "+agentInfo.toString());
        long logId = interfaceAgentLogDTO.getLogId();
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order");
            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            logger.trace("Deltek Work order agent to QA Options are : "+agentOptions.toString());
            if(agentOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Work Order filter 'companyID' is empty");
                return false;
            }

            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            String[] orgIds = getOrganizationIDFilters(agentOptions);
            logger.trace("Deltek Work order agent organization IDs are : "+ (orgIds != null ? Arrays.toString(orgIds): "Empty"));
            String tableName = "WORK_ORDER";
            String viewStr = "TIPQA_WORK_ORDER_V";
            String mainViewName = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactoryDeltek));

            Date lastRan = null;
            Date hostRecordDate = null;
            Date currentDate = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), tableName, interfaceTimeZoneId);
            logger.trace("Deltek Work order GHostTable Dates are : "+ (hostDateObj != null ? hostDateObj: "NULL"));
            lastRan = hostDateObj.getDateModified();
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(agentInfo.getBusinessUnit());
            if (!isNull(sessionFactoryDeltek)) {
                try {
                    boolean mainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, viewStr, agentInfo);
                    if (!mainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "Work Order agent Error: " + mainViewName + " not found");
                        return false;
                    }

                    SnSetup snSetup = stgWorkOrderDAO.getSnSetup(agentInfo.getBusinessUnit());
                    logger.trace("Deltek Work order agent SNSETUP details retrieved are : "+ (snSetup != null ? snSetup: "NULL"));

                    List<Object[]> hostWorkOrders = interfaceDeltekToTipQaDAO.getHostWorkOrder(sessionFactoryDeltek, agentOptions, mainViewName,
                            lastRan, subAgentWorkOrder, agentInfo);

                    logger.trace("No. of Deltek Work orders  retrieved from ERP is : "+ hostWorkOrders.size());
                    currentDate = lastRan;
                    for (Object[] queryResult : hostWorkOrders) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        hostRecordDate = (Date) queryResult[9];
                        StgWorkOrder stgWorkOrder = new StgWorkOrder();
                        populateWorkOrderFromView(stgWorkOrder, queryResult, agentInfo.getBusinessUnit());
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "WorkOrder record: " + stgWorkOrder.getWorkOrder(), logs);
                        stgWorkOrder.generateDefaultValues(agentInfo);
                        stgWorkOrder.setHostLastImportDate(dateUtils.getDateTime());
                        stgWorkOrder.setHostLastModifiedDate(hostRecordDate);
                        logger.trace("Deltek WO Agent : About to check the Project details for the WorkOrder");
                        GProject gContract = stgProjectDAO.getProject(agentInfo.getBusinessUnit() ,stgWorkOrder.getProject());
                        stgWorkOrder.setContract(gContract.getContract());
                        logger.trace("About to save the WO record in STG WORK_ORDER Table : "+ stgWorkOrder);
                        response = stgWorkOrderDAO.saveWorkOrder(stgWorkOrder, true, logId, agentInfo, logs);
                        logger.trace("About to process WO Subagent as lot code. And the STG WO Save response is : "+ response);
                        processSubAgentWoAsLotCode(snSetup, stgWorkOrder, interfaceAgentLogDTO);
                        logger.trace("Done reviewing and processing WO Subagent as lot code and about to review and process WOSNAssign");
                        // WO SN Assign
                        if (agentOptions != null && agentOptions.activateWorkOrderSNAssign != null && agentOptions.activateWorkOrderSNAssign && isNull(subAgentWorkOrder)) {
                            processSubAgentWoSNAssign(snSetup, stgWorkOrder, orgIds, interfaceAgentLogDTO);
                            logger.trace("Done reviewing and processing WO Subagent as for SN Assignments");
                        }

                        if (!isNull(hostRecordDate) && canUpdateCurrentDate(hostRecordDate, currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } catch (Exception ex) {
                    logExceptionForAgent(ex, "InterfaceDeltekToTipQAService.processAgentWorkOrder", interfaceAgentLogDTO);
                    logger.error(ex);
                }  finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);

                }

                // WO Pick List
                if (agentOptions.activateWorkOrderPickList != null && agentOptions.activateWorkOrderPickList && isNull(subAgentWorkOrder)) {
                    response = processSubAgentWoPicklist(interfaceAgentLogDTO);
                }

                // process Operations SubAgent
                if (agentOptions.activateWORouting != null && agentOptions.activateWORouting && isNull(subAgentWorkOrder)) {
                    processSubAgentOperations(interfaceAgentLogDTO);
                }

                // WO Routing // this is WOOperation Subagent
                if (agentOptions.activateWORouting != null && agentOptions.activateWORouting && isNull(subAgentWorkOrder)) {
                    processSubAgentWoRouting(interfaceAgentLogDTO);
                }

                /*Work Order BOM*/
                if (agentOptions.activateWOBOM != null && agentOptions.activateWOBOM && isNull(subAgentWorkOrder)) {
                    processAgentWorkOrderBom(interfaceAgentLogDTO);
                }
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceDeltekToTipQAService.processAgentWorkOrder", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Work Order", interfaceAgentLogDTO);
        }
        return response;
    }



    private boolean populateBomUpperFormView(StgBomUpper stgBomUpper, Object[] upperQueryResult, AgentInfoDTO agentInfo,
                                             long logId, List<AgentLogDTO> logs) {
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
        stgBomUpper.setHostLastModifiedDate((Date) upperQueryResult[5]);
        return response;
    }

    private Boolean processAgentWorkOrderBom(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;

        try {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order BOM Upper", logs);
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
            String viewStr = "TIPQA_WOBOM_UPPER_V";
            String mainViewName = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactoryDeltek));
            String lowerViewStr = "TIPQA_WOBOM_LOWER_V";
            String lowerViewName = getFullyQualifiedViewName(lowerViewStr, getSchemaName(sessionFactoryDeltek));

            if (!isNull(sessionFactoryDeltek)) {
                try {
                    Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, viewStr, agentInfo);
                    Boolean lowerViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, lowerViewStr, agentInfo);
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
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        StgBomUpper bomUpper = new StgBomUpper();
                        boolean shouldProcessRecord = populateBomUpperFormView(bomUpper, upperQueryResult, agentInfo, logId, logs);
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
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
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


    private void populateBomLowerIdFromView(StgBomLower stgBomLower, Object[] lowerQueryResult) {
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
            stgBomLower.setSoftwareType((lowerQueryResult[28] != null) ? String.valueOf(lowerQueryResult[28]) : "N");
            stgBomLower.setAttachmentGrp((lowerQueryResult[32] != null) ? Long.valueOf(String.valueOf(lowerQueryResult[32])) : 0L);
            stgBomLower.setLlPartRev(StringHelper.getStringValueFromQueryResult(lowerQueryResult[2]));
            stgBomLower.setLlQuantity(lowerQueryResult[3] == null ? BigDecimal.ZERO: (BigDecimal) lowerQueryResult[3]);
            stgBomLower.setLlCustCode((lowerQueryResult[41] != null) ? String.valueOf(lowerQueryResult[41]) : null);
            stgBomLower.setLlRefDesignator(StringHelper.trimAndGetNullOrNonBlankStringFromQueryResult(lowerQueryResult[5]));
            stgBomLower.setLlQtyType(StringHelper.getStringValueFromQueryResult(lowerQueryResult[10]));
            stgBomLower.setLlComponentFindNumber(StringHelper.getStringValueFromQueryResult(lowerQueryResult[11]));
            stgBomLower.setLlComponentLnNumber(lowerQueryResult[12] == null ? null : Long.valueOf(String.valueOf(lowerQueryResult[12])));
            stgBomLower.setLlComponentType(StringHelper.getStringValueFromQueryResult(lowerQueryResult[13]));
            stgBomLower.setLlComponentReleaseDate((Date) lowerQueryResult[15]);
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
        try {
            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            if (!isNull(sessionFactoryDeltek)) {
                List<Object[]> hostWoBomLowerList = interfaceDeltekToTipQaDAO.getHostWorkOrderBomLowers(sessionFactoryDeltek, agentOptions, viewName, workOrder);
                for (Object[] lowerQueryResult : hostWoBomLowerList) {
                    StgBomLower stgBomLower = new StgBomLower();
                    stgBomLower.generateDefaultValues(agentInfo);
                    stgBomLower.setBomUpperId(bomUpperId);
                    populateBomLowerIdFromView(stgBomLower, lowerQueryResult);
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

    private void populateSnTranStampDefaultValues(StgSerialAssign stgSerialAssign, AgentInfoDTO agentInfo) {
        stgSerialAssign.setHostMrpType(agentInfo.getMrpType());
        stgSerialAssign.setOperator(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
        stgSerialAssign.setFromHost("T");
        stgSerialAssign.setBusinessUnit(agentInfo.getBusinessUnit());
        stgSerialAssign.setrStatus("A");
    }

    public Boolean processSubAgentWoSNAssign(SnSetup snSetup, StgWorkOrder workOrder, String[] orgIds, InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {

        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();

        GBusinessUnit buObject = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
        List<String> buList = new ArrayList<>();
        buList.add(buObject.getBusinessUnit());
        buList.add(buObject.getParentBu());

        GItemMaster itemMaster = stgWorkOrderDAO.getRouteInfo(workOrder.getPartNumber(), agentInfo.getBusinessUnit(), buList);

        List<GWorkOrderType> typeList = stgWorkOrderDAO.getWorkOrderType(workOrder.getWorkOrderType(), buList);
        GWorkOrderType workOrderType = null;
        if (!(typeList.isEmpty() || typeList.get(0) == null)) {
            workOrderType = typeList.get(0);
        }

        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order SN Assign", logs);
        SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);
        Session session = sessionFactoryDeltek.openSession();
        try {
            autoAssignSerialToWorkOrder(agentInfo, workOrder, snSetup, itemMaster, buObject, logId, logs, workOrderType);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order SN Assign", logs);
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekToTipQAService.processSubAgentWoSNAssign", interfaceAgentLogDTO);
        } finally {
            session.close();
        }
        return true;
    }

    public Boolean processAgentSnAssignHost(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {

        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started SN Assign");
            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            if(agentOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Sn Assign 'companyID' is empty");
                return false;
            }
            GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
            List<String> businessUnitList = businessUnitDAO.getBusinessUnitList(agentInfo.getBusinessUnit());
            String tableName = "SNAssign";
            Date lastRan = null;
            Date hostRecordDate = null;
            Date currentDate = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), tableName, interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();

            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            String viewStr = "TIPQA_WO_TRANSACT_ASSIGN_V";
            String viewName = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactoryDeltek));

            if(!isNull(sessionFactoryDeltek)) {
                try {
                    boolean isViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, viewStr, agentInfo);
                    if(!isViewPresent) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "SN Assign View: " + viewName + " is missing", logs);
                        return false;
                    }

                    List<Object[]> hostSnAssign = interfaceDeltekToTipQaDAO.getHostSnAssgign(sessionFactoryDeltek, agentOptions,
                            viewName, lastRan, agentInfo);

                    currentDate = lastRan;
                    Map<String, String> workOrderToLotCodeMap = new HashMap<>();
                    for(Object[] queryResult: hostSnAssign) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        StgSerialAssign stgSerialAssign = new StgSerialAssign();
                        populateSnTranStampFromView(stgSerialAssign, queryResult);
                        populateSnTranStampDefaultValues(stgSerialAssign, agentInfo);

                        if(!StringHelper.isNullorEmpty(stgSerialAssign.getLotCode())
                                && !decideWhetherToProcessLotTracedSnAssign(sessionFactoryDeltek, agentInfo, viewName, stgSerialAssign, workOrderToLotCodeMap, logs, logId)) {
                            continue;
                        }

                        String partNumber = stgSerialAssign.getPartNumber();
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                                "Sn Assign record, Part Number : "+partNumber, logs);
                        GItemMaster itemMaster = itemDAO.getItemMaster(partNumber, businessUnitList);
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
                            stgSerialAssign.setCreateConfiguration("T");
                        } else {
                           stgSerialAssign.setCreateConfiguration("F");
                        }
                        stgSerialAssign.setHostLastImportDate(dateUtils.getCurrentUTCDate());
                        stgSerialAssignDAO.saveOrUpdateStgSerialAssign(stgSerialAssign, logId, agentInfo, logs);
                        hostRecordDate = (Date) queryResult[3];
                        if(!isNull(hostRecordDate) && canUpdateCurrentDate(hostRecordDate, currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                }finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                }
            }

        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekToTipQaService.processAgentSNAssign", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("SN Assign", interfaceAgentLogDTO);
        }
        return response;
    }

    public boolean decideWhetherToProcessLotTracedSnAssign(SessionFactory sessionFactoryDeltek, AgentInfoDTO agentInfo, String viewName, StgSerialAssign stgSerialAssign,
                                                           Map<String, String> workOrderToLotCodeMap, List<AgentLogDTO> logs, long logId) {
        if(!StringHelper.isNullorEmpty(stgSerialAssign.getWorkOrder())) {
            if(!workOrderToLotCodeMap.containsKey(stgSerialAssign.getWorkOrder())) {
                List<Object[]> hostSnSpecificToWoWithLotCode = interfaceDeltekToTipQaDAO.getOneLotSpecificHostSnAssignByWo(sessionFactoryDeltek, viewName, agentInfo,
                        stgSerialAssign.getWorkOrder(), stgSerialAssign.getPartNumber());
                Object[] woSpecificHostSnAssign = hostSnSpecificToWoWithLotCode.get(0);
                String lotCodeFromErp = ((String) woSpecificHostSnAssign[2]);
                if(stgSerialAssign.getLotCode().equals(lotCodeFromErp)) {
                    workOrderToLotCodeMap.put(stgSerialAssign.getWorkOrder(), stgSerialAssign.getLotCode());
                    return true;
                } else {
                    return decideOnMultipleLotAssignedTransacts(stgSerialAssign, workOrderToLotCodeMap.get(stgSerialAssign.getWorkOrder()), stgSerialAssign.getLotCode(), agentInfo, logs, logId);
                }
            } else {
                return decideOnMultipleLotAssignedTransacts(stgSerialAssign, workOrderToLotCodeMap.get(stgSerialAssign.getWorkOrder()), stgSerialAssign.getLotCode(), agentInfo, logs, logId);
            }
        }
        return true;
    }

    public boolean decideOnMultipleLotAssignedTransacts(StgSerialAssign stgSerialAssign, String primaryAssignedLotCode, String skippedLotCode, AgentInfoDTO agentInfo, List<AgentLogDTO> logs, long logId) {
        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "Multiple lots assigned to this work order, assigning Lot : " + primaryAssignedLotCode + " as the primary.", logs);
        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "Skipped Lot code: " + skippedLotCode + " as a primary lot code is already assigned", logs);
        if(!StringHelper.isNullorEmpty(stgSerialAssign.getSerialnum())) {
            stgSerialAssign.setLotCode(null);
            return true;
        }
        return false;
    }

    public boolean saveOracleSnToWorkOrder(AgentInfoDTO agentInfo, StgWorkOrder workOrder, GItemMaster itemMaster, GBusinessUnit buObject, long logId, List<AgentLogDTO> logs, List<StgSerialAssign> finalList) throws Exception {

        List<GSerialAssign> existingSerialList = serialAssignDAO.getGSerialAssignRecords(workOrder.getWorkOrder(), workOrder.getBusinessUnit());
        List<StgSerialAssign> existingIntSerialList = stgWorkOrderDAO.getStgSnTransForWorkOrder(workOrder.getWorkOrder(), workOrder.getBusinessUnit());
        int orderQty = workOrder.getOrderQty() == null ? 0 : workOrder.getOrderQty().intValue();
        int totalSn = existingSerialList.size() + existingIntSerialList.size();
        for (StgSerialAssign sn : finalList) {
            if (totalSn >= orderQty) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The total Serial Numbers assigned in G_SERIAL_ASSIGN and STG_SERIAL_ASSIGN combined %d already met or exceeds the Quantity Requested %d",
                                workOrder.getWorkOrder(), totalSn, orderQty));
                break;
            }
            totalSn++;
            stgSerialAssignDAO.saveOrUpdateStgSerialAssign(sn, logId, agentInfo, logs);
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
            GItemMasterExt gItemMasterExt = itemDAO.getItemMasterExt(itemMaster.getPartNumber(), itemMaster.getBusinessUnit());
            if (gItemMasterExt != null && "T".equals(gItemMasterExt.getAutoGenSnWorkOrder())) {
                if (StringHelper.isNullorEmpty(gItemMasterExt.getWoSnSuffPattern())) {
                    agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The Serial Number Pattern Format is empty for Part %s",
                                    workOrder.getWorkOrder(), workOrder.getPartNumber()));
                    return false;
                }
            } else {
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
        }
        return true;
    }

    public boolean autoAssignSerialToWorkOrder(AgentInfoDTO agentInfo, StgWorkOrder workOrder, SnSetup snSetup, GItemMaster itemMaster, GBusinessUnit buObject, long logId, List<AgentLogDTO> logs, GWorkOrderType workOrderType) throws Exception {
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
        List<StgSerialAssign> existingIntSerialList = stgWorkOrderDAO.getStgSnTransForWorkOrder(workOrder.getWorkOrder(), workOrder.getBusinessUnit());
        int orderQty = workOrder.getOrderQty() == null ? 0 : workOrder.getOrderQty().intValue();
        int totalSn = existingSerialList.size() + existingIntSerialList.size();
        if (totalSn >= orderQty) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The total Serial Numbers assigned in G_SERIAL_ASSIGN and STG_SERIAL_ASSIGN combined %d already met or exceeds the Quantity Requested %d",
                            workOrder.getWorkOrder(), totalSn, orderQty));
            return false;
        }

        GItemMaster itemMasterForGeneration = itemMaster;
        if("F".equals(itemMaster.getSerialNumberUniqueness())) {
            itemMasterForGeneration = itemFamily;
        }
        List<String> autoAssignSerials = autoGenerateSerialNumber(itemMasterForGeneration, orderQty - totalSn,
                workOrder.getWorkOrder(), logId, agentInfo);
       // vm.domain.currentBuRecord.activateOutSnAssignments
        String fromHostSnFlag = "F";
        if(buObject != null && "T".equals(buObject.getActivateOutSnAssignments())) {
            fromHostSnFlag = "T";
        }

        List<StgSerialAssign> newSnList = new ArrayList<>();
        String lastSn = itemMasterForGeneration.getLastSerialNumberUsed();
        for (String serialSn : autoAssignSerials) {
            StgSerialAssign newSn = new StgSerialAssign();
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
            newSn.setFromHost(fromHostSnFlag);//vm.domain.currentBuRecord.activateOutSnAssignments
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
            newSn.setHostMrpType(agentInfo.getMrpType());
            newSn.setHostLastImportDate(dateUtils.getCurrentUTCDate());
            newSnList.add(newSn);
            lastSn = serialSn;
        }
        stgSerialAssignDAO.saveOrUpdateStgSerialAssign(newSnList, logId, agentInfo, logs);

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

    public Boolean processSubAgentWoPicklist(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();

        try {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order Picklist", logs);

            Date lastRan = null;
            Date hostRecordDate = null;
            Date currentDate = null;
            String tableName = "WO_PICK_LIST";
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), tableName, interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();

            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;

            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            String viewStr = "TIPQA_WO_PICK_LIST_V";
            String mainViewName = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactoryDeltek));

            if (!isNull(sessionFactoryDeltek)) {
                try {
                    boolean mainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, viewStr, agentInfo);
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
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        hostRecordDate = (Date) queryResult[15];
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
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                }
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekToTipQaService.processSubagentWoPickList", interfaceAgentLogDTO);
        } finally {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order PickList", logs);
        }
        return response;
    }

    private void populateStgSerialAssignFieldsFromWorkOrder(StgSerialAssign stgSerialAssign, StgWorkOrder workOrder, GBusinessUnit buObject) throws SQLException {
        stgSerialAssign.setPartNumber(workOrder.getPartNumber());
        stgSerialAssign.setWorkOrder(workOrder.getWorkOrder());
        stgSerialAssign.setHostOrganization(workOrder.getHostOrganization());
        stgSerialAssign.setComponent(workOrder.getPartNumber());
        stgSerialAssign.setPartRev(workOrder.getPartRevision());
        stgSerialAssign.setLotCode(workOrder.getWorkOrder());
        stgSerialAssign.setLotCode("T".equals(buObject.getWorkOrderAsLotCode()) ? workOrder.getWorkOrder():workOrder.getLotCode());
        stgSerialAssign.setrStatus("P");
        stgSerialAssign.setSerialnum(null);
        stgSerialAssign.setOpdatetime(dateUtils.getDateTime());
        stgSerialAssign.setOperator("system");
        stgSerialAssign.setFromHost("T");
        stgSerialAssign.setCreateConfiguration("T");
        stgSerialAssign.setAttachmentGrp(0L);
        stgSerialAssign.setHostLastImportDate(dateUtils.getCurrentUTCDate());
    }

    public Boolean processSubAgentWoAsLotCode(SnSetup snSetup, StgWorkOrder workOrder, InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        try {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order as LotCode", logs);
            List<String> businessUnitList = businessUnitDAO.getBusinessUnitList(agentInfo.getBusinessUnit());
            GItemMaster itemMaster = stgWorkOrderDAO.getRouteInfo(workOrder.getPartNumber(), agentInfo.getBusinessUnit(), businessUnitList);
            GBusinessUnit buObject = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
            boolean shouldRunLotCodeAgent = "T".equals(buObject.getAutoCreateLotConfiguration()) &&
                    "T".equals(buObject.getWorkOrderAsLotCode()) &&
                    "T".equals(snSetup.getActivateTraceItemConfig()) &&
                    (itemMaster != null) && "T".equals(itemMaster.getConfigurationRequired()) &&
                    "T".equals(itemMaster.getTraceByLotCode()) &&
                    "F".equals(itemMaster.getTraceBySerialNumber());

            if (shouldRunLotCodeAgent) {
                StgSerialAssign stgSerialAssign = new StgSerialAssign();
                stgSerialAssign.setHostMrpType(agentInfo.getMrpType());
                populateStgSerialAssignFieldsFromWorkOrder(stgSerialAssign, workOrder, buObject);
                stgSerialAssign.setBusinessUnit(agentInfo.getBusinessUnit());
                if (snSetup.getDefaultOpcodeConfig() != null) {
                    stgSerialAssign.setOperation(snSetup.getDefaultOpcodeConfig());
                } else {
                    stgSerialAssign.setOperation(EnumTypes.WO_SUBAGENT_LOTCODE.DEFAULT_ASSIGN_OPERATION.getValue());
                }
                response = stgSerialAssignDAO.saveOrUpdateStgSerialAssignAsLotCodeSubagent(stgSerialAssign, logId, agentInfo, logs);
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekToTipQAService.processSubAgentWoAsLotCode", interfaceAgentLogDTO);
        } finally {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order as LotCode", logs);
        }
        return response;
    }


    private void populateRouteHeaderFromView(StgWorkOrderRouteHeader stgWorkOrderRouteHeader, Object[] queryResult) {
        stgWorkOrderRouteHeader.setHostLastModifiedDate((Date) queryResult[0]);
        stgWorkOrderRouteHeader.setHostOrganization(StringHelper.getStringValueFromQueryResult(queryResult[1]));
        stgWorkOrderRouteHeader.setWorkOrder(StringHelper.getStringValueFromQueryResult(queryResult[3]));
        stgWorkOrderRouteHeader.setMrpRouteRev(StringHelper.getStringValueFromQueryResult(queryResult[5]));
        stgWorkOrderRouteHeader.setTemplateRouteNumberUsed(stgWorkOrderRouteHeader.convertToLong(queryResult[8]));
        stgWorkOrderRouteHeader.setWorkOrderStatus("REL");
    }

    private void populateWoOperationStepsFromView(StgWorkOrderOperationSteps stgWorkOrderOperationSteps, Object[] queryResult) {
        stgWorkOrderOperationSteps.setOpControlInspection(Objects.toString(queryResult[5], null));
        stgWorkOrderOperationSteps.setOpControlManufacturing(Objects.toString(queryResult[6], null));
        stgWorkOrderOperationSteps.setOpControlOsp(Objects.toString(queryResult[7], null));
        stgWorkOrderOperationSteps.setOperationCode(Objects.toString(queryResult[9], null));
        stgWorkOrderOperationSteps.setStepOrder(stgWorkOrderOperationSteps.convertToLong(queryResult[10]));
        stgWorkOrderOperationSteps.setStepOrderSub(stgWorkOrderOperationSteps.convertToLong(queryResult[11]));
        stgWorkOrderOperationSteps.setOperationHours((BigDecimal) queryResult[12]);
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

    public boolean processSubAgentWoRouting(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();

        try {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order Routing", logs);
            Date lastRan = null;
            Date hostRecordDate = null;
            Date currentDate = null;
            String tableName = "WO_ROUTING";
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), tableName, interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();

            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            String viewStr = "TIPQA_WO_ROUTINGS_V";
            String mainViewName = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactoryDeltek));
            String operationStepViewStr = "TIPQA_WO_OPERATIONS_V";
            String operationStepViewName = getFullyQualifiedViewName(operationStepViewStr, getSchemaName(sessionFactoryDeltek));

            if (!isNull(sessionFactoryDeltek)) {
                try {
                    boolean mainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, viewStr, agentInfo);
                    boolean operationStepViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, operationStepViewStr, agentInfo);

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
                            agentOptions, mainViewName, operationStepViewName, lastRan, agentInfo);

                    currentDate = lastRan;
                    Object[] prevHeader = {null, null, null};
                    Object[] curHeader = new Object[3];
                    long routeHeaderId = 0;

                    for (Object[] queryResult : hostWoRouting) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Work Order Routing record: " + queryResult[3].toString(), logs);
                        StgWorkOrderRouteHeader stgWoRouteHeader = new StgWorkOrderRouteHeader();

                        populateRouteHeaderFromView(stgWoRouteHeader, queryResult);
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
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                }
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekToTipQaService.processSubagentWoRouting", interfaceAgentLogDTO);
        } finally {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Wo Routing", logs);
        }
        return response;
    }


    @Override
    public Boolean processAgentASL(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        boolean isSuccessful = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ASL Agent", logs);
            Date lastRan;
            Date hostRecordDate;
            Date currentDate = null;

            DeltekToQAOptions agentOptions;
            GHostTableDates hostDate;

            agentOptions = getDeltekOptions(agentInfo);
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            hostDate = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "ASL", interfaceTimeZoneId);
            lastRan = hostDate.getDateModified();
            if(agentOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "ASL filter 'companyID' is empty");
                return false;
            }
            SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            String viewStr = "TIPQA_APPROVED_SUPPLIER_LIST_V";
            String viewName = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactoryDel));

            GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());

            if (!isNull(sessionFactoryDel)) {
                try {
                    Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, viewStr, agentInfo);

                    if (!isMainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "ASL View: " + viewName + " is missing");
                        return false;
                    }

                    List<Object[]> hostASLs = interfaceDeltekToTipQaDAO.getASLData(viewName, lastRan, agentOptions,
                            sessionFactoryDel, agentInfo);

                    currentDate = lastRan;
                    for (Object[] queryResult : hostASLs) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }

                        hostRecordDate = (Date) (queryResult[4]);
                        StgAsl asl = new StgAsl();
                        asl.setSupplierNumber(StringHelper.getStringValueFromQueryResult(queryResult[0]));
                        asl.setPartNumber(StringHelper.getStringValueFromQueryResult(queryResult[1]));
                        asl.setStatus((StringHelper.getStringValueFromQueryResult(queryResult[2])));
                        asl.setSiteCode(StringHelper.getStringValueFromQueryResult(queryResult[3], gBusinessUnit.getDefaultSiteCode()));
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
                    interfaceDAO.setAgentHostTableDate(hostDate, currentDate, lastRan, interfaceTimeZoneId);
                }
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceDeltekToTipQAService.processAgentASL", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("ASL", interfaceAgentLogDTO);
        }
        return isSuccessful;
    }


    public Boolean processAgentVendor(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        try {
            response = processVendor(interfaceAgentLogDTO);
            response = processSubAgentVendorSites(interfaceAgentLogDTO) && response;
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceDeltekToTipQAService.processAgentVendor", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Vendor", interfaceAgentLogDTO);
        }
        return response;
    }

    private Boolean processVendor(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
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
                String viewStr = "TIPQA_VENDOR_V";
                final String viewName = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactoryDel));
                Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, viewStr, agentInfo);
                if(!isMainViewPresent) {
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Vendor View: " + viewName + " is missing", logs);
                    return false;
                }
                List<Object[]> hostVendor = interfaceDeltekToTipQaDAO.getVendorData(viewName, lastRan, agentOptions, sessionFactoryDel, agentInfo);

                currentDate = lastRan;
                for (Object[] queryResult : hostVendor) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    hostRecordDate = (Date) queryResult[0];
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
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                agentLog.pushAgentLog(logs, true);
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Vendor");

            }
        }
        return response;
    }

    private Boolean processSubAgentVendorSites(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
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
                String viewStr = "TIPQA_VENDOR_SITES_V";
                final String viewName = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactoryDel));
                Boolean viewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, viewStr, agentInfo);
                if (!viewPresent) {
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Vendor Sites View: " + viewName + " is missing", logs);
                    return false;
                }
                List<Object[]> hostVendorSites = interfaceDeltekToTipQaDAO.getVendorSiteData(viewName, lastRan, agentOptions,
                        sessionFactoryDel, agentInfo);

                currentDate = lastRan;

                for (Object[] queryResult : hostVendorSites) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    hostRecordDate = (Date) queryResult[22];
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
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                agentLog.pushAgentLog(logs, true);
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Vendor Sites");
            }
        }
        return  response;
    }

    @Override
    public Boolean processAgentProject(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Project");

            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            if(agentOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Vendor filter 'companyID' is empty");
                return false;
            }

            String projTimeStampName = "PROJECT_PROJ_TIME_STAMP";
            String abbrvTimeStampName = "PROJECT_ABBRV_TIME_STAMP";

            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);

            GHostTableDates hostLastProjTimeStampObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), projTimeStampName, interfaceTimeZoneId);
            Date lastProjTimeStamp = hostLastProjTimeStampObj.getDateModified();

            GHostTableDates hostLastAbbrvTimeStampObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), abbrvTimeStampName, interfaceTimeZoneId);
            Date lastAbbrvTimeStamp = hostLastAbbrvTimeStampObj.getDateModified();

            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            String viewStr = "TIPQA_PROJECT_V";
            String mainViewName = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactoryDeltek));

            if (!isNull(sessionFactoryDeltek)) {
                Date currentProjTimeStamp = null;
                Date currentAbbrvTimeStamp = null;

                try {
                    boolean mainViewExists = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, viewStr, agentInfo);
                    if (!mainViewExists) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Project View:" + mainViewName + " is missing");
                        return false;
                    }

                    List<Object[]> hostProjects = interfaceDeltekToTipQaDAO.getHostProject(sessionFactoryDeltek, agentOptions,
                            mainViewName, lastProjTimeStamp, lastAbbrvTimeStamp, agentInfo);


                    currentProjTimeStamp = lastProjTimeStamp;
                    currentAbbrvTimeStamp = lastAbbrvTimeStamp;

                    for (Object[] queryResult : hostProjects) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        Date hostAbbrvTimeStamp = (Date) queryResult[0];
                        Date hostProjTimeStamp = (Date) queryResult[1];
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
                    interfaceDAO.setAgentHostTableDate(hostLastProjTimeStampObj, currentProjTimeStamp, lastProjTimeStamp, interfaceTimeZoneId);
                    interfaceDAO.setAgentHostTableDate(hostLastAbbrvTimeStampObj, currentAbbrvTimeStamp, lastAbbrvTimeStamp, interfaceTimeZoneId);
                }
            }
        }
        catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekToTipQAService.processAgentProject", interfaceAgentLogDTO);
        }
        finally{
            completeAgentLogForAgent("Project", interfaceAgentLogDTO);
        }
        return response;
    }

    public Boolean processSubAgentCustomerSite(AgentInfoDTO agentInfo, long logId, String customerSiteViewName, DeltekToQAOptions agentOptions, SessionFactory sessionFactoryDel, List<AgentLogDTO> logs) throws Exception{
        Boolean response = true;
        Date lastRan = null;
        Date hostRecordDate = null;
        Date currentDate = null;
        GHostTableDates hostDate = null;
        String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
        if (!isNull(sessionFactoryDel)) {
            try {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Customer Sites", logs);
                hostDate = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "CUSTOMER_SITE", interfaceTimeZoneId);
                lastRan = hostDate.getDateModified();
                List<Object[]> hostCustomerSites = interfaceDeltekToTipQaDAO.getCustomerSiteData(customerSiteViewName, lastRan,
                        agentOptions, sessionFactoryDel, agentInfo);
                currentDate = lastRan;

                for (Object[] queryResult : hostCustomerSites) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Customer Sites record: " + queryResult[0], logs);

                    hostRecordDate = (Date) (queryResult[19]);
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
                interfaceDAO.setAgentHostTableDate(hostDate, currentDate, lastRan, interfaceTimeZoneId);
            }
        }
        return response;
    }

     @Override
    public Boolean processAgentCustomer(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;


        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            Date lastRan;
            Date hostRecordDate;
            Date currentDate = null;

            DeltekToQAOptions agentOptions;
            GHostTableDates hostDate;

            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Customer");

            agentOptions = getDeltekOptions(agentInfo);
            if(agentOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Customer filter 'companyID' is empty");
                return false;
            }

            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            hostDate = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "CUSTOMER", interfaceTimeZoneId);
            lastRan = hostDate.getDateModified();
            SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            String customerViewStr = "TIPQA_CUSTOMER_V";
            String customerViewName = getFullyQualifiedViewName(customerViewStr, getSchemaName(sessionFactoryDel));
            String customerSiteViewStr = "TIPQA_CUSTOMER_SITES_V";
            String customerSiteViewName = getFullyQualifiedViewName(customerSiteViewStr, getSchemaName(sessionFactoryDel));

            if (!isNull(sessionFactoryDel)) {

                try {
                    Boolean isCustomerViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, customerViewStr, agentInfo);
                    Boolean isCustomerSiteViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, customerSiteViewStr, agentInfo);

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
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Customer record: " + queryResult[0], logs);

                        hostRecordDate = (Date)queryResult[4];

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
                    logExceptionForAgent(e, "InterfaceDeltekToTipQaService.processAgentCustomer", interfaceAgentLogDTO);
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDate, currentDate, lastRan, interfaceTimeZoneId);
                }
            }

            response = response & processSubAgentCustomerSite(agentInfo, logId, customerSiteViewName, agentOptions, sessionFactoryDel, logs);

        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekToTipQaService.processAgentCustomer", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Customer", interfaceAgentLogDTO);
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
                String viewStr = "TIPQA_PO_LINE_ITEM_V";
                try {
                    Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, viewStr, agentInfo);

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
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Po Line Item record: " + (String) queryResult[3], logs);
                        StgPoLineItem stgPoLineItem =  getStgPoLineItemObject(queryResult, agentInfo);

                        hostPoLineTimeStamp = (Date) queryResult[0];
                        hostHrdNoteTimeStamp =(Date) queryResult[1];
                        hostLnNoteTimeStamp = (Date) queryResult[2];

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
                    interfaceDAO.setAgentHostTableDate(poLineObj, currentPoLineTimeStamp, poLineTimeStamp, interfaceTimeZoneId);
                    interfaceDAO.setAgentHostTableDate(hrdNoteObj, currentHrdNoteTimeStamp, hrdNoteTimeStamp, interfaceTimeZoneId);
                    interfaceDAO.setAgentHostTableDate(lnNoteObj, currentLnNoteTimeStamp, lnNoteTimeStamp, interfaceTimeZoneId);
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
        StgPoLineItemClause stgPoLineItemClause = new StgPoLineItemClause();

        Number poLine = (Number) queryResults[2];
        stgPoLineItemClause.setBusinessUnit(agentInfo.getBusinessUnit());
        stgPoLineItemClause.setPoNumber(Objects.toString(queryResults[1], null));
        stgPoLineItemClause.setPoLine(poLine.longValue());
        stgPoLineItemClause.setClauseCode(clauseCode);
        stgPoLineItemClause.setTransType("A");
        stgPoLineItemClause.setrStatus("A");
        stgPoLineItemClause.setReleaseNum((queryResults[3] != null)? ((Number)queryResults[3]).longValue() : 0L);
        stgPoLineItemClause.setShipmentNum(1);
        stgPoLineItemClause.setHostLastImportDate(dateUtils.getCurrentUTCDate());
        stgPoLineItemClause.setHostMrpType(agentInfo.getMrpType());
        stgPoLineItemClause.setHostLastModifiedDate((Date) queryResults[0]);
        stgPoLineItemClause.setHostOrganization(Objects.toString(queryResults[5], null));

        return stgPoLineItemClause;
    }

    private StgClauseCode getStgClauseCodeObject(Object[] queryResults, AgentInfoDTO agentInfo) throws Exception {
        StgClauseCode stgClauseCode = new StgClauseCode();
        InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(agentInfo);
        String databaseType = (interfaceProfile == null) ? null : interfaceProfile.getInterfaceDbType();
        stgClauseCode.setClauseCode(Objects.toString(queryResults[0], null));
        stgClauseCode.setClauseDesc(Objects.toString(queryResults[1], null));

        if("Oracle".equals(databaseType)) {
            stgClauseCode.setClauseText(stgClauseCode.clobToString((Clob)queryResults[2]));
        } else {
            stgClauseCode.setClauseText(Objects.toString(queryResults[2], null));
        }

        String hostRStatus = Objects.toString(queryResults[3], null);
        if (hostRStatus != null && "I".equals(hostRStatus)) {
            stgClauseCode.setTransType("D");
        } else {
            stgClauseCode.setTransType("A");
        }

        stgClauseCode.setrStatus("A");
        stgClauseCode.setBusinessUnit(agentInfo.getBusinessUnit());
        stgClauseCode.setHostLastImportDate(dateUtils.getCurrentUTCDate());
        stgClauseCode.setHostOrganization(Objects.toString(queryResults[4], null));
        stgClauseCode.setHostLastModifiedDate((Date) queryResults[5]);
        stgClauseCode.setHostMrpType(agentInfo.getMrpType());
        return stgClauseCode;
    }
    private Boolean processSubTaskPoClause(AgentInfoDTO agentInfo, long logId, String viewName, DeltekToQAOptions agentOptions, SessionFactory sessionFactoryDel, List<AgentLogDTO> logs) throws Exception{
        Boolean response = false;
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Po Clause");

            if (!isNull(sessionFactoryDel)) {
                String poClauseStdTxtTable = "PO_Clause_STD_TXT_TABLE";
                String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);

                GHostTableDates stdTxtTimeStampObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(),
                        poClauseStdTxtTable, interfaceTimeZoneId);

                Date stdTxtTimeStamp = null;
                stdTxtTimeStamp = stdTxtTimeStampObj.getDateModified();

                Date hostStdTxtTimeStamp = null;
                Date currentStdTxtTimeStamp = null;

                try {
                    List<Object[]> hostQualityClause = interfaceDeltekToTipQaDAO.getPoClauseData(viewName, stdTxtTimeStamp,
                            agentOptions, sessionFactoryDel, agentInfo);

                    currentStdTxtTimeStamp = stdTxtTimeStamp;

                    for (Object[] queryResults : hostQualityClause) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        hostStdTxtTimeStamp = (Date) queryResults[5];
                        String clauseCode = Objects.toString(queryResults[0], null);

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

                        if (!isNull(hostStdTxtTimeStamp) && canUpdateCurrentDate(hostStdTxtTimeStamp, currentStdTxtTimeStamp)) {
                            currentStdTxtTimeStamp = hostStdTxtTimeStamp;
                        }
                    }

                } finally {
                    interfaceDAO.setAgentHostTableDate(stdTxtTimeStampObj, currentStdTxtTimeStamp, stdTxtTimeStamp, interfaceTimeZoneId);
                    agentLog.pushAgentLog(logs, true);
                }
            }
        } finally {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Po Clause");
        }
        return response;
    }

     @Override
    public Boolean processAgentPoLine(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {

        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {

            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Po Line Item");

            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            if (agentOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Po Line filter 'companyID' is empty");
                return  false;
            }
            SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            String viewStr = "TIPQA_PO_LINE_ITEM_V";
            String viewName = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactoryDel));
            String viewStrClause = "TIPQA_PO_LINE_CLAUSE_V";
            String viewNameForClause = getFullyQualifiedViewName(viewStrClause, getSchemaName(sessionFactoryDel));
            Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, viewStr, agentInfo);

            if (!isMainViewPresent) {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Po Line View: " + viewName + " is missing", logs);
                return false;
            }

            response = processSubTaskPoLineItem(agentInfo, logId, viewName, agentOptions, sessionFactoryDel,  logs);
            response &= insertItemClauseRelatedToQualityClause(agentInfo, logId, viewNameForClause, agentOptions, sessionFactoryDel,  logs);

        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekToTipQaService.processAgentPoLine", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("PO Line", interfaceAgentLogDTO);
        }
        return response;
    }

    @Override
    public Boolean processAgentRouting(InterfaceAgentLogDTO interfaceAgentLogDTO) throws  Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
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
                    String viewStr = "TIPQA_ROUTINGS_V";
                    String routeViewName = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactoryDEL));
                    boolean mainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDEL, viewStr, agentInfo);
                    if (!mainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "Routing agent Error: " + routeViewName + " not found");
                        return false;
                    }
                    String operationViewStr = "TIPQA_ROUTE_OPERATIONS_V";
                    String operationViewName = getFullyQualifiedViewName(operationViewStr, getSchemaName(sessionFactoryDEL));
                    mainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDEL, operationViewStr, agentInfo);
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
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Routing record: " + (String) queryResult[4], logs);

                        hostRecordDate = (Date) queryResult[0];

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
                        stgRouting.setStepOrderDesc(Objects.toString(queryResult[15], null));

                        stgRouting.setOperationCode((queryResult[12] != null)? (String) queryResult[12] : "  ");
                        stgRouting.setOperationDesc(Objects.toString(queryResult[15], null));

                        stgRouting.setRoutingSequenceId(1L);

                        stgRouting.setSupersedePrev("F");
                        stgRouting.setLaunchExternalType("N");
                        stgRouting.setAltOperation("N");
                        stgRouting.setHostLastImportDate(dateUtils.getCurrentUTCDate());
                        stgRouting.setStepOrderSub((queryResult[13] != null)? ((Number)queryResult[13]).longValue() : 1L);
                        stgRouting.setWorkCenter(Objects.toString(queryResult[14], null));
                        stgRouting.setOperationHours((BigDecimal) queryResult[16]);
                        response = stgRoutingDAO.saveRouting(stgRouting, true, logId, agentInfo, logs);
                        if (canUpdateCurrentDate(hostRecordDate, currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                    session.close();
                }
            }

            // process Operations SubAgent
            processSubAgentOperations(interfaceAgentLogDTO);

        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekToTipQAService.processAgentRouting", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Routing", interfaceAgentLogDTO);
        }
        return response;
    }


    public Boolean processSubAgentOperations(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        // OPERATION
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        try {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Operation Subagent", logs);
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;

            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "OPERATION", interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();

            Date hostRecordDate = null;
            Date currentDate = null;

            String[] orgIds;

            SessionFactory sessionFactoryDEL = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            String viewStr = "TIPQA_OPERATION_V";
            String mainViewName = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactoryDEL));

            if (!isNull(sessionFactoryDEL)) {
                Session session = sessionFactoryDEL.openSession();
                try {
                    boolean mainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDEL, viewStr, agentInfo);
                    if (!mainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "SubAgentOperations Error: " + mainViewName + " not found");
                        return false;
                    }
                    currentDate = lastRan;

                    List<Object[]> hostOperations = interfaceDeltekToTipQaDAO.getOperationsDataFromView(mainViewName, lastRan,
                            agentOptions, sessionFactoryDEL, agentInfo);
                    for (Object[] queryResult : hostOperations) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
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
                        stgOperation.setOpControlInspection((queryResult[4] != null) ? queryResult[4].toString() : "F");
                        stgOperation.setOpControlManufacturing((queryResult[5] != null) ? queryResult[5].toString() : "F");
                        stgOperation.setOpControlOsp((queryResult[6] != null) ? queryResult[6].toString() : "F");

                        response = stgOperationDAO.saveOperation(stgOperation, true, logId, agentInfo, logs);
                        if (canUpdateCurrentDate(hostRecordDate, currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                    session.close();
                }
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekToTipQAService.processSubAgentOperation", interfaceAgentLogDTO);
        } finally {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Operation", logs);
        }

        return response;
    }

    @Override
    public Boolean processAgentOperation(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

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
                String viewStr = "TIPQA_OPERATION_V";
                String viewName = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactoryDEL));
                Boolean isViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDEL, viewStr, agentInfo);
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
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        hostRecordDate =(Date) queryResult[0];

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
                        stgOperation.setOpControlInspection((queryResult[4] != null) ? queryResult[4].toString() : "F");
                        stgOperation.setOpControlManufacturing((queryResult[5] != null) ? queryResult[5].toString() : "F");
                        stgOperation.setOpControlOsp((queryResult[6] != null) ? queryResult[6].toString() : "F");
                        response = stgOperationDAO.saveOperation(stgOperation, true, logId, agentInfo, logs);
                        if (canUpdateCurrentDate(hostRecordDate, currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                    session.close();
                }
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekToTipQAService.processAgentOperation", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Operation", interfaceAgentLogDTO);
        }
        return response;
    }

    @Override
    public Boolean processAgentRepairOrder(InterfaceAgentLogDTO interfaceAgentLogDTO)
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

    private Date getMaxReceiverDate(Object [] receiverQueryResult) {
        Date headerTimeStamp = (Date) receiverQueryResult[0];
        Date lineTimeStamp = (Date) receiverQueryResult[1];
        Date poLineTimeStamp = (Date) receiverQueryResult[2];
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
    public Boolean processAgentReceiver(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception{
        Boolean response = false;
        final String tableName = "RECEIVER";
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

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
            String viewStr = "TIPQA_RECEIVER_V";
            final String viewName = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactoryDel));
            String subAgentViewStr = "TIPQA_RECEIVER_TRANSACT_V";
            final  String subAgentViewName = getFullyQualifiedViewName(subAgentViewStr, getSchemaName(sessionFactoryDel));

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
                   Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, viewStr, agentInfo);
                   Boolean subAgentViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, subAgentViewStr, agentInfo);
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
                       if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                           break;
                       }
                       agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                               "Receiver Record : " + (String) queryResult[6], logs);
                       StgReceiver stgReceiver = new StgReceiver();
                       String stgReceiverNum = (String) queryResult[6];
                       StgReceiver oldStgReceiverRecord = stgReceiverDAO.getStgReceiverRecordforDeltek(stgReceiverNum, agentInfo.getBusinessUnit());
                       if (oldStgReceiverRecord != null) {
                           stgReceiver = oldStgReceiverRecord;
                       }
                       stgReceiver.generateDefaultValues(agentInfo);
                       populateReceiverFromView(stgReceiver, queryResult, unitOfMeasure);
                       stgReceiver.setHostLastImportDate(dateUtils.getCurrentUTCDate());
                       hostRecordDate = getMaxReceiverDate(queryResult);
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
                       if (oldStgReceiverRecord != null) {
                           response = stgReceiverDAO.saveReceiver(stgReceiver, false, logId, agentInfo, logs);
                       } else {
                           response = stgReceiverDAO.saveReceiver(stgReceiver, true, logId, agentInfo, logs);
                       }
                       if (!isNull(hostRecordDate) && canUpdateCurrentDate(hostRecordDate, currentDate)) {
                           currentDate = hostRecordDate;
                       }
                       if (subAgentViewPresent) {
                           processSubAgentSerialNum(stgReceiver, agentInfo, sessionFactoryDel, logId, logs, subAgentViewName);
                       }
                   }
               }  finally {
                   interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
               }
           }
       } catch (Exception e) {
           logExceptionForAgent(e, "InterfaceDeltekToTipQaService.processAgentReceiver", interfaceAgentLogDTO);
       } finally {
            completeAgentLogForAgent("Receiver", interfaceAgentLogDTO);
       }
        return  response;
    }

    private void populateSerialNumRecordFromVew(StgSerialNum serialNum, Object[] queryResult) {
        serialNum.setSerialNumber(Objects.toString(queryResult[1], null));
        serialNum.setQuantity(queryResult[4] == null ? BigDecimal.ONE : (BigDecimal) queryResult[4]);
        serialNum.setLotCode( Objects.toString(queryResult[5], null));
        serialNum.setAction(Objects.toString(queryResult[15], null));
        serialNum.setHostSerialLotSubKey(convertBigDecimalToLong(queryResult[18]));
        serialNum.setDateCode(Objects.toString(queryResult[3], null));
        serialNum.setHeatCode(Objects.toString(queryResult[7], null));
        serialNum.setTraceCode(Objects.toString(queryResult[17], null));
        serialNum.setManufacturer(Objects.toString(queryResult[9], null));
        serialNum.setShelfLifeExpire((Date) queryResult[14]);
        serialNum.setCustom1(Objects.toString(queryResult[19], null));
        serialNum.setCustom2(Objects.toString(queryResult[20], null));
        serialNum.setCustom3(Objects.toString(queryResult[21], null));
    }

    private void processSubAgentSerialNum(StgReceiver stgReceiver, AgentInfoDTO agentInfo, SessionFactory sessionFactoryDel,
                                           long logId, List<AgentLogDTO> logs,String viewName) throws Exception {
        try {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Started Serial Num Subagent" , logs);

            List<Object[]> hostSerialNumbers = interfaceDeltekToTipQaDAO.getHostSerialNumbers(sessionFactoryDel, stgReceiver.getHostOrganization(),
                    viewName, stgReceiver.getReceiverNum());
            for (Object[] queryResult : hostSerialNumbers) {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Serial Number Record: Serial Number: " + (String) queryResult[1] , logs);
                StgSerialNum serialNum = new StgSerialNum();
                serialNum.generateDefaultValues(agentInfo);
                populateSerialNumRecordFromVew(serialNum, queryResult);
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
    public Boolean processAgentDepartment(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        final String tableName = "DEPARTMENT";
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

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
            String viewStr = "TIPQA_DEPARTMENT_V";
            final String viewName = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactoryDeltek));

            if(!isNull(sessionFactoryDeltek)) {

                try {
                    Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, viewStr, agentInfo);
                    if (!isMainViewPresent) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Department View: " + viewName + " is missing", logs);
                        return false;
                    }
                    List<Object[]> hostDepartments = interfaceDeltekToTipQaDAO.getHostDepartmentRecords(sessionFactoryDeltek,
                            agentOptions, viewName, lastRan, agentInfo);
                    currentDate = lastRan;
                    for (Object[] queryResult : hostDepartments) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        String deptCode = StringHelper.getStringValueFromQueryResult(queryResult[2]);
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Department Record: Department Code: " + deptCode, logs);
                        StgDepartment stgDepartment = new StgDepartment();
                        hostRecordDate = (Date) queryResult[0];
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
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                }
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekToTipQaService.processAgentDepartment", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Department", interfaceAgentLogDTO);
        }
        return  response;
    }

    @Override
    public Boolean processAgentWorkCenter(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        final String tableName = "WORK_CENTER";
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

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
            String viewStr = "TIPQA_WORK_CENTER_V";
            final String viewName = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactoryDeltek));

            if (!isNull(sessionFactoryDeltek)) {
                try {

                    Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, viewStr, agentInfo);

                    if (!isMainViewPresent) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "Work Center View: " + viewName + " is missing", logs);
                        return false;
                    }
                    List<Object[]> hostWorkCenters = interfaceDeltekToTipQaDAO.getHostWorkCenters(sessionFactoryDeltek, agentOptions, viewName,
                            lastRan, agentInfo);

                    currentDate = lastRan;

                    for (Object[] queryResult : hostWorkCenters) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        StgWorkCenter stgWorkCenter = new StgWorkCenter();
                        hostRecordDate = (Date) queryResult[0];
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
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                }
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekToTipQaService.processAgentWorkCenter", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Work Center", interfaceAgentLogDTO);
        }
        return  response;
    }

    @Override
    public Boolean processAgentPersonnel(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;

        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        GHostTableDates hostDateObj = null;
        Date lastRan = null;
        Date hostRecordDate = null;
        Date currentDate = null;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
        SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);

        if(!isNull(sessionFactoryDeltek)) {
            try {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Agent Personnel ");
                String viewStr = "TIPQA_PERSONNEL_V";
                final String viewName = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactoryDeltek));
                final String tableName = "PERSONNEL";
                Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, viewStr, agentInfo);

                if (!isMainViewPresent) {
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Personnel View: " + viewName + " is missing", logs);
                    return false;
                }

                DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
                if(agentOptions.companyID.isEmpty()) {
                    agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Personnel filter 'companyID' is empty");
                    return false;
                }
                hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), tableName, interfaceTimeZoneId);
                lastRan = hostDateObj.getDateModified();

                List<Object[]> hostPersonnel = interfaceDeltekToTipQaDAO.getPersonnelData(viewName, lastRan, agentOptions,
                        sessionFactoryDeltek, agentInfo);

                currentDate = lastRan;

                for(Object[] queryResult : hostPersonnel) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Personnel Record: Personnel Id: " + (String) queryResult[4],logs);
                    hostRecordDate = (Date) queryResult[0];

                    StgPersonnel stgPersonnel = interfaceDeltekToTipQaDAO.getStgPersonnelObject(queryResult, agentInfo);
                    response = stgPersonnelDAO.saveOrUpdatePersonnel(stgPersonnel, true, logId, agentInfo, logs);

                    StgPersonnelBum stgPersonnelBum = interfaceDeltekToTipQaDAO.getStgPersonnelBumObject(queryResult, agentInfo);
                    response = stgPersonnelBumDAO.saveOrUpdatePersonnelBum(stgPersonnelBum, true, logId, agentInfo, logs);

                    if(canUpdateCurrentDate(hostRecordDate, currentDate)) {
                        currentDate = hostRecordDate;
                    }
                }

            } catch (Exception e) {
                logExceptionForAgent(e, "InterfaceDeltekToTipQaService.processAgentPersonnel", interfaceAgentLogDTO);
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                completeAgentLogForAgent("Personnel", interfaceAgentLogDTO);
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

    private void populateSnTranStampFromView(StgSerialAssign stgSerialAssign, Object[] queryResult) {
        int fieldNo = 0;
        stgSerialAssign.setPartNumber(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setSerialnum(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setWorkOrder(Objects.toString(queryResult[fieldNo++], null));
        fieldNo++; // timestamp
        stgSerialAssign.setOperation(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setAttachmentGrp(convertBigDecimalToLong(queryResult[fieldNo++]));
        stgSerialAssign.setOpdatetime((Date) queryResult[fieldNo++]);
        stgSerialAssign.setOperator(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setDefectnum(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setComponent(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setDesignate(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setCompvend(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setTransTmpMtsn((Long) queryResult[fieldNo++]);
        stgSerialAssign.setOperresp(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setQueTimeHrs((BigDecimal) queryResult[fieldNo++]); //15
        stgSerialAssign.setRetestInsp(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setDefectQty(convertBigDecimalToLong(queryResult[fieldNo++]));
        BigDecimal ncSn =  (BigDecimal) queryResult[fieldNo++];
        stgSerialAssign.setNcsn(ncSn == null ? null : ncSn.longValue());
        BigDecimal chamber =  (BigDecimal) queryResult[fieldNo++];
        stgSerialAssign.setChamber(chamber == null ? null : chamber.byteValue());
        stgSerialAssign.setTestSet(Objects.toString(queryResult[fieldNo++], null));
        BigDecimal system =  (BigDecimal) queryResult[fieldNo++];
        stgSerialAssign.setSystem(system == null ? null : system.byteValue());
        stgSerialAssign.setStation(Objects.toString(queryResult[fieldNo++], null));
        BigDecimal channel = (BigDecimal) queryResult[fieldNo++];
        stgSerialAssign.setChannel(channel == null ? null : channel.byteValue());
        stgSerialAssign.setCycle(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setTemp(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setVoltage(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setVib(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setNotesMtsn(convertBigDecimalToLong(queryResult[fieldNo++]));
        stgSerialAssign.setFailureSn(convertBigDecimalToLong(queryResult[fieldNo++]));
        stgSerialAssign.setFailureGrouping(convertBigDecimalToLong(queryResult[fieldNo++]));
        stgSerialAssign.setFailureParent(convertBigDecimalToLong(queryResult[fieldNo++]));
        stgSerialAssign.setEssSessionSn(convertBigDecimalToLong(queryResult[fieldNo++]));
        stgSerialAssign.setEssTestdate((Date) queryResult[fieldNo++]);
        stgSerialAssign.setEssSetNumber(convertBigDecimalToLong(queryResult[fieldNo++]));
        stgSerialAssign.setEssSetPosition(convertBigDecimalToLong(queryResult[fieldNo++]));  //35
        stgSerialAssign.setDefectPopupSn(convertBigDecimalToLong(queryResult[fieldNo++]));
        stgSerialAssign.setTestCycle(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setTestTime(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setEti(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setFailDepOnEnv(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setAmbient(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setBurninTemp(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setBurninTempDesc(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setVibrLvl(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setVibrLvlDesc(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setOtherEnv(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setBit(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setFunctional(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setAtp(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setAte(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setVisual(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setPhotometrics(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setOtherDetect(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setOtherDetectDesc(Objects.toString(queryResult[fieldNo++], null));
        fieldNo++;
        fieldNo++;
        stgSerialAssign.setPartRev(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setPrevWorkOrder(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setNcnumber(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setNcLetter(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setLineQty(convertBigDecimalToLong(queryResult[fieldNo++]));
        fieldNo++;
        fieldNo++;
        stgSerialAssign.setWorkCenter(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setDateCode(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setAccepted(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setDateCodeQuantity(convertBigDecimalToLong(queryResult[fieldNo++]));
        stgSerialAssign.setLotCode(Objects.toString(queryResult[fieldNo++], null));
        fieldNo++;
        fieldNo++;
        fieldNo++;
        fieldNo++;
        stgSerialAssign.setStoredUid(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setRawUid(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setConcatenatedUid(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setLabelPrinted(Objects.toString(queryResult[fieldNo++], null));
        stgSerialAssign.setHostOrganization(Objects.toString(queryResult[fieldNo], null));
    }

    Boolean canUpdateCurrentDate(Date hostRecordDate, Date currentDate){
        return (hostRecordDate.compareTo(currentDate) > 0);
    }


    Boolean processAgentPoClause(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception{


        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {

            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Po Clause");

            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            if (agentOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Po Clause filter 'companyID' is empty");
                return  false;
            }
            SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            String viewStr = "TIPQA_CLAUSE_V";
            String viewNameForClause = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactoryDel));
            Boolean isClauseViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, viewStr, agentInfo);

            if (!isClauseViewPresent) {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Po Clause View: " + viewNameForClause + " is missing", logs);
                return false;
            }

            response = processSubTaskPoClause(agentInfo, logId, viewNameForClause, agentOptions, sessionFactoryDel,  logs);

        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekToTipQaService.processAgentPoClause", interfaceAgentLogDTO);
        }
        return response;
    }

    @Override
    public Boolean processAgentItemMaster(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        try {
            response = processItemMaster(interfaceAgentLogDTO);
            response = processSubAgentAltItem(interfaceAgentLogDTO) && response;
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekToTipQaService.processAgentItemMaster", interfaceAgentLogDTO);
        }
        return response;
    }

    private Boolean processSubAgentAltItem(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        DeltekToQAOptions agentOptions;

        try {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Alternate Item", logs);

            agentOptions = getDeltekOptions(agentInfo);

            if (agentOptions.companyID == null || agentOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Alternate Item filter 'Company Id' is empty");
                return false;
            }

            String altItemTableName = "ALT_PART";

            SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            String viewStr = "TIPQA_ALT_ITEM_V";
            String altItemViewName = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactoryDel));

            Date hostAltItemRecordDate = null;
            Date currentDate = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostAltItemDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), altItemTableName, interfaceTimeZoneId);
            Date altItemLastRan = hostAltItemDateObj.getDateModified();

            if (!isNull(sessionFactoryDel)) {
                try {
                    Boolean isAltItemViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, viewStr, agentInfo);

                    if (!isAltItemViewPresent) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Alternate Item View: " + altItemViewName + " is missing", logs);
                        return false;
                    }

                    List<Object[]> hostAltItems = interfaceDeltekToTipQaDAO.getHostAltItems(sessionFactoryDel, agentOptions, altItemViewName,
                            altItemLastRan, agentInfo);

                    currentDate = altItemLastRan;

                    for (Object[] queryResult : hostAltItems) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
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
                    interfaceDAO.setAgentHostTableDate(hostAltItemDateObj, currentDate, altItemLastRan, interfaceTimeZoneId);
                }
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekToTipQaService.processSubagentAltItem", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Alternate Item", interfaceAgentLogDTO);
        }
        return response;
    }


    private Boolean insertItemClauseRelatedToQualityClause(AgentInfoDTO agentInfo, long logId, String viewName, DeltekToQAOptions agentOptions, SessionFactory sessionFactoryDel, List<AgentLogDTO> logs) throws Exception{
        Boolean response = false;
        try {

            if (!isNull(sessionFactoryDel)) {
                String poLineClauseTable = "PO_LINE_CLAUSE_TABLE";
                String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);

                GHostTableDates poLineClauseObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(),
                        poLineClauseTable, interfaceTimeZoneId);

                Date poLineClauseTimeStamp = null;
                poLineClauseTimeStamp = poLineClauseObj.getDateModified();

                Date hostPoLineClauseTimeStamp = null;
                Date currentPoLineClauseTimeStamp = null;

                try {
                    List<Object[]> hostQualityClause = interfaceDeltekToTipQaDAO.getPOLineClauseData(viewName, poLineClauseTimeStamp,
                            agentOptions, sessionFactoryDel, agentInfo);

                    currentPoLineClauseTimeStamp = poLineClauseTimeStamp;

                    for (Object[] queryResults : hostQualityClause) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        StgPoLineItemClause stgPoLineItemClause = getStgPoLineItemClauseObject(queryResults, agentInfo);
                        hostPoLineClauseTimeStamp = (Date) queryResults[0];

                        response = stgPoLineDAO.savePoLineItemClasue(stgPoLineItemClause, true, logId, agentInfo, logs);
                        if (!isNull(hostPoLineClauseTimeStamp) && canUpdateCurrentDate(hostPoLineClauseTimeStamp, currentPoLineClauseTimeStamp)) {
                            currentPoLineClauseTimeStamp = hostPoLineClauseTimeStamp;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(poLineClauseObj, currentPoLineClauseTimeStamp, poLineClauseTimeStamp, interfaceTimeZoneId);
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
        String endingSerial = "";
        String serialPattern = "";
        GItemMasterExt gItemMasterExt = itemDAO.getItemMasterExt(itemMasterForGeneration.getPartNumber(), itemMasterForGeneration.getBusinessUnit());
        if (gItemMasterExt != null && "T".equals(gItemMasterExt.getAutoGenSnWorkOrder())) {
            if(targetNumberOfSerials == 1) {
                serialPattern = workOrder;
                endingSerial = workOrder;
            } else if(targetNumberOfSerials > 1){
                serialPattern = workOrder + "-" + gItemMasterExt.getWoSnSuffPattern();
                startingSerial = workOrder + "-" + serialNumberRangeService.getWoFirstSn(gItemMasterExt.getWoSnSuffPattern());
            }
        } else if (!StringHelper.isNullorEmpty(itemMasterForGeneration.getLastSerialNumberUsed())) {
            startingSerial = itemMasterForGeneration.getLastSerialNumberUsed();
            removeStarting = true;
            targetNumberOfSerials += 1;
            serialPattern = itemMasterForGeneration.getPatternNumber();
        } else if (!StringHelper.isNullorEmpty(itemMasterForGeneration.getStartingSerialNumber())) {
            startingSerial = itemMasterForGeneration.getStartingSerialNumber();
            serialPattern = itemMasterForGeneration.getPatternNumber();
        }

        if(serialNumberRangeService.serialPatternMatch(serialPattern, startingSerial) || serialNumberRangeService.serialPatternMatch(serialPattern, endingSerial)){
            SerialNumberRangeRequestDTO serialNumberRangeRequestDTO = new SerialNumberRangeRequestDTO();
            serialNumberRangeRequestDTO.setStartingSerial(startingSerial);
            if(!StringHelper.isNullorEmpty(itemMasterForGeneration.getEndingSerialNumber()) && StringHelper.isNullorEmpty(endingSerial)) {
                serialNumberRangeRequestDTO.setEndingSerial(itemMasterForGeneration.getEndingSerialNumber());
            } else {
                serialNumberRangeRequestDTO.setEndingSerial(endingSerial);
            }
            serialNumberRangeRequestDTO.setBusinessUnit(itemMasterForGeneration.getBusinessUnit());
            serialNumberRangeRequestDTO.setPartNumber(itemMasterForGeneration.getPartNumber());
            serialNumberRangeRequestDTO.setSerialPattern(serialPattern);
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

    @Override
    public Boolean processAgentInventory(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Inventory");

            DeltekToQAOptions agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            if(agentOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Inventory filter 'companyID' is empty");
                return false;
            }

            Date lastRan = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "INVENTORY", interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();

            Date hostRecordDate = null;
            Date currentDate = null;
            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            if (!isNull(sessionFactoryDeltek)) {

                try {
                    String viewStr = "TIPQA_INVENTORY_TRANSACTIONS_V";
                    String viewName = getFullyQualifiedViewName(viewStr, getSchemaName(sessionFactoryDeltek));
                    Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDeltek, viewStr, agentInfo);

                    if (!isMainViewPresent) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Inventory View: " + viewName + " is missing", logs);
                        return false;
                    }

                    List<Object[]> inventoryTransactions = interfaceDeltekToTipQaDAO.getInventoryData(viewName, lastRan, agentOptions,
                            sessionFactoryDeltek, agentInfo);

                    Map <String, Long> projectIdMap = new HashMap<>();
                    currentDate = lastRan;

                    for (Object[] queryResult : inventoryTransactions) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }

                        int index = 0;
                        hostRecordDate = (Date) queryResult[index++];
                        String organizationId = Objects.toString(queryResult[index++], null);
                        String warehouse = Objects.toString(queryResult[index++], null);
                        String partNumber = Objects.toString(queryResult[index++], null);

                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Inventory record: " + partNumber + "; Organization Id : " + organizationId, logs);

                        STGInventoryTransaction stgInventoryTransaction = new STGInventoryTransaction();

                        stgInventoryTransaction.setOrganizationId(organizationId);
                        stgInventoryTransaction.setWarehouse(warehouse);
                        stgInventoryTransaction.setPartNumber(partNumber);
                        stgInventoryTransaction.setUnitOfMeasure(Objects.toString(queryResult[index++], null));
                        stgInventoryTransaction.setInventoryItemId(Objects.toString(queryResult[index++], null));
                        stgInventoryTransaction.setPartDescription(Objects.toString(queryResult[index++], null));
                        stgInventoryTransaction.setPartRevision(Objects.toString(queryResult[index++], null));
                        stgInventoryTransaction.setSubinventoryCode(Objects.toString(queryResult[index++], null));
                        stgInventoryTransaction.setLocatorId(Objects.toString(queryResult[index++], null));
                        stgInventoryTransaction.setLocationDescription(Objects.toString(queryResult[index++], null));
                        stgInventoryTransaction.setRowOrShelf(Objects.toString(queryResult[index++], null));
                        Number queryColumnValue = (Number) queryResult[index++];
                        stgInventoryTransaction.setRack(isNull(queryColumnValue)? null: queryColumnValue.toString());
                        queryColumnValue = (Number) queryResult[index++];
                        stgInventoryTransaction.setBin(isNull(queryColumnValue)? null: queryColumnValue.toString());

                        String queryColumnValueStr = (String) queryResult[index++];
                        if (!isNull(queryColumnValueStr)) {
                            if (projectIdMap.containsKey(queryColumnValueStr)) {
                                stgInventoryTransaction.setProjectId(projectIdMap.get(queryColumnValueStr));
                            } else {
                                GProject project = gProjectTaskDAO.getProject(agentInfo.getBusinessUnit(), queryColumnValueStr, "A");
                                if (!isNull(project)) {
                                    projectIdMap.put(project.getProject(), project.getgProjectPK());
                                    stgInventoryTransaction.setProjectId(project.getgProjectPK());
                                }
                            }
                        }

                        queryColumnValueStr = (String) queryResult[index++];
                        stgInventoryTransaction.setTaskId(queryColumnValueStr != null ? Long.valueOf(queryColumnValueStr) : null);
                        stgInventoryTransaction.setSerialNumber(Objects.toString(queryResult[index++], null));
                        queryColumnValue = (Number) queryResult[index++];
                        stgInventoryTransaction.setSnProvidedLotNumber(isNull(queryColumnValue)? null: queryColumnValue.toString());
                        queryColumnValue = (Number) queryResult[index++];
                        stgInventoryTransaction.setSnCurrentStatusDescription(isNull(queryColumnValue)? null: queryColumnValue.toString());
                        stgInventoryTransaction.setLotNumber(Objects.toString(queryResult[index++], null));
                        stgInventoryTransaction.setLotExpirationDate(isNull(queryResult[index])? null: (Date) queryResult[index]);
                        index++;
                        stgInventoryTransaction.setPlanningGroup(Objects.toString(queryResult[index++], null));
                        stgInventoryTransaction.setTransactionQuantity(isNull(queryResult[index])? null: new BigDecimal(Objects.toString(queryResult[index])));
                        index++;
                        stgInventoryTransaction.setInvAbbr(Objects.toString(queryResult[index++], null));
                        stgInventoryTransaction.setRawInv(Objects.toString(queryResult[index++], null));
                        stgInventoryTransaction.setSubInv(Objects.toString(queryResult[index++], null));
                        stgInventoryTransaction.setComStockInv(Objects.toString(queryResult[index++], null));
                        stgInventoryTransaction.setCommonStockFl(Objects.toString(queryResult[index++], null));
                        stgInventoryTransaction.setMrpOp(Objects.toString(queryResult[index++], null));

                        stgInventoryTransaction.generateDefaultValues(agentInfo);
                        stgInventoryTransaction.setHostLastImportDate(dateUtils.getDateTime());
                        stgInventoryTransaction.setHostLastModifiedDate(hostRecordDate);

                        response = stgInventoryTransactionsDAO.saveInventoryTransaction(stgInventoryTransaction, true, logId, agentInfo, logs);

                        if (canUpdateCurrentDate(hostRecordDate, currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                }
            }

        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceDeltekToTipQAService.processAgentInventory", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Inventory", interfaceAgentLogDTO);
        }
        return response;
    }

    private String getFullyQualifiedViewName(String viewName, String schemaUserName) {
        String result = viewName;

        if(schemaUserName != null && schemaUserName.trim().length() > 0) {
            result = schemaUserName.trim() + "." + viewName.trim();
        }
        logger.trace("Deltek view fully qualified name is : "+ result);
        return result;
    }

    private String getSchemaName (SessionFactory sessionFactory) {
        String schemaName = "";
        if(sessionFactory != null && sessionFactory.getProperties().containsKey("hibernate.connection.schemausername")) {
            schemaName = (String) sessionFactory.getProperties().get("hibernate.connection.schemausername");
        }
        return schemaName;
    }
}
