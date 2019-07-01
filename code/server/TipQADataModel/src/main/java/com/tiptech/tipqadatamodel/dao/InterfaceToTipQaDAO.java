// LINT_TAG 2B78C45C7561EC3C3F226689C56259BF4F6555C9483E8A6D2EBB33DB3DD2F49C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GClauseCode;
import com.tiptech.tipqadatamodel.domain.GCommCode;
import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.domain.GCustomerSiteContacts;
import com.tiptech.tipqadatamodel.domain.GCustomerSites;
import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GProjectTask;
import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.GRouteOperationSteps;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.domain.GWarehouse;
import com.tiptech.tipqadatamodel.domain.GWarehouseToItemRel;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.GWorkOrdersPickList;
import com.tiptech.tipqadatamodel.domain.Identifiable;
import com.tiptech.tipqadatamodel.domain.OracleToQAOptions;
import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.RiPoLineItemClause;
import com.tiptech.tipqadatamodel.domain.RiPoLineShipment;
import com.tiptech.tipqadatamodel.domain.SrCommodityStatus;
import com.tiptech.tipqadatamodel.domain.SrPartNumberStatus;
import com.tiptech.tipqadatamodel.domain.SrStatChange;
import com.tiptech.tipqadatamodel.domain.StgAsl;
import com.tiptech.tipqadatamodel.domain.StgClauseCode;
import com.tiptech.tipqadatamodel.domain.StgCommCode;
import com.tiptech.tipqadatamodel.domain.StgCommon;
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
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ZNextIdResultDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import com.tiptech.tipqadatamodel.enums.UpdateKind;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;

import java.io.IOException;
import java.sql.Blob;
import java.sql.SQLException;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import java.util.stream.Stream;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.getNullPropertyNames;
import java.math.BigDecimal;
import java.util.ArrayList;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;

/**
 * @author mob
 */
@Repository(value = "InterfaceToTipQaDAO")
@Transactional
public class InterfaceToTipQaDAO {

    final static Logger logger = LogManager.getLogger(InterfaceToTipQaDAO.class);

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private GCommCodeDAO gCommCodeDAO;

    @Autowired
    private StgCommCodeDAO stgCommCodeDAO;

    @Autowired
    private ItemDAO itemDAO;
    @Autowired
    private GWarehouseToItemRelDAO warehouseToItemRelDAO;

    @Autowired
    private WorkOrderDAO workOrderDAO;

    @Autowired
    private ProjectDAO projectDAO;
    @Autowired
    private StgItemMasterDAO stgItemMasterDAO;

    @Autowired
    private StgWorkOrderDAO stgWorkOrderDAO;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    @Qualifier(value = "StgAslDAO")
    private StgDao<StgAsl, SrPartNumberStatus> stgAslDAO;


    @Autowired
    private SrCommodityStatusDAO srCommodityStatusDAO;

    @Autowired
    private SrPartNumberStatusDAO srPartNumberStatusDAO;

    @Autowired
    private GVendorDAO gVendorDAO;

    @Autowired
    private StgVendorDAO stgVendorDAO;

    @Autowired
    private GVendorSitesDAO gVendorSitesDAO;

    @Autowired
    private StgProjectDAO stgProjectDAO;

    @Autowired
    private StgCustomerDAO stgCustomerDAO;

    @Autowired
    private CustomerDAO gCustomerDAO;

    @Autowired
    private StgPoLineDAO stgPoLineDAO;

    @Autowired
    private RiPoLineItemDAO riPoLineItemDAO;

    @Autowired
    private RiPoLineItemClauseDAO riPoLineItemClauseDAO;

    @Autowired
    private ZNextIdDAO zNextIdDAO;

    @Autowired
    private AttachmentsDAO attachmentsDAO;

    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    private GClauseCodeDAO gClauseCodeDAO;

    @Autowired
    private RiPoLineShipmentDAO riPoLineShipmentDAO;

    @Autowired
    private  SupplierStatusCodesDAO supplierStatusCodesDAO;

    @Autowired
    private StgRoutingDAO stgRoutingDAO;
    
    @Autowired
    private GRouteCodeDAO gRouteCodeDAO;
    
    @Autowired
    private StgOperationDAO stgOperationDAO;
    
    @Autowired
    private OperationDAO gOperationDAO;
    
    @Autowired
    private InterfaceDAO interfaceDAO;
    
    @Autowired
    private WarehouseDAO warehouseDAO;
    
    @Autowired
    private StgWoPickListDAO stgWoPickListDAO;
    
    @Autowired
    private StgWorkOrderRouteHeaderDAO stgWorkOrderRouteHeaderDAO;
    
    @Autowired
    private StgWorkOrderOperationStepsDAO stgWorkOrderOperationStepsDAO;
    
    @Autowired
    private WorkOrderOperationStepsDAO workOrderOperationStepsDAO;
    
    public Boolean woRoutingOperationStepsChanged(StgWorkOrderOperationSteps stgOp, GWorkOrderOperationSteps gOp) {
        if (Objects.isNull(stgOp.getStepOrderDesc()) || Objects.isNull(stgOp.getOperationCode()) || Objects.isNull(stgOp.getDeptCode())) {
            return false;
        }
        if (!stgOp.getStepOrderDesc().equals(gOp.getStepOrderDesc())) {
            return true;
        }
        if (!stgOp.getOperationCode().equals(gOp.getOperationCode())) {
            return true;
        }
        if (!stgOp.getDeptCode().equals(gOp.getDeptCode())) {
            return true;
        }
        return false;
    }

    public  Boolean checkVendorFieldChange(GVendor gVendor, StgVendor stgVendor) {
        if(!gVendor.getBusinessUnit().equals(stgVendor.getBusinessUnit()) ) {
            return  false;
        }
        if(!gVendor.getVName().equals(stgVendor.getvName()) ) {
            return  false;
        }
        if(!gVendor.getVNumber().equals(stgVendor.getvNumber()) ) {
            return  false;
        }
        if(!gVendor.getSubtierType().equals(stgVendor.getSubtierType()) ) {
            return  false;
        }
        if(!gVendor.getVType().equals(stgVendor.getvType()) ) {
            return  false;
        }
        if(!gVendor.getRStatus().equals(stgVendor.getrStatus()) ) {
            return  false;
        }
        if(!gVendor.getVNumber().equals(stgVendor.getParentVNumber()) ) {
            return  false;
        }
        if(gVendor.getPoYrToDateAmt().longValue() != stgVendor.getPoYrToDateAmt()) {
            return  false;
        }
        if(gVendor.getPymntYrToDateAmt().longValue() != stgVendor.getPymntYrToDateAmt()) {
            return  false;
        }
        if(gVendor.getPrevsYrPoTotalAmt().longValue() != stgVendor.getPrevsYrPoTotalAmt()) {
            return  false;
        }
        return  true;
    }


    public Boolean processAgentCommodity(String businessUnit, AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Commodity");
            //OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;

            List<StgCommCode> stgCommodities = stgCommCodeDAO.getCommodities(businessUnit);
            for (StgCommCode stgCommodity : stgCommodities) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Commodity record: " + stgCommodity.getCommRefNum());
                GCommCode commodity = stgCommCodeDAO.getCommodityCode(businessUnit, stgCommodity.getCommRefNum());
                Boolean newRecord = !(commodity.getGCommCodePk() > 0L);
                if ("A".equals(commodity.getRStatus())) {
                    /** transType - 
                     A=Add
                     U=Update - If the record does not exist, then it will act as an "A" (add).
                     D=Delete
                     */
                    if ("D".equals(stgCommodity.getTransType()) && !newRecord) {
                        commodity.setRStatus("I");  //Inactivate the commodity in main table
                    }

                    if ((newRecord) || (!StringHelper.isNullorEmpty(stgCommodity.getCommDesc()) && !(stgCommodity.getCommDesc().equals(commodity.getCommDesc())))) {
                        commodity.setCommDesc(stgCommodity.getCommDesc());
                    }

                    commodity.setHostLastImportDate(stgCommodity.getHostLastImportDate());
                    commodity.setHostMrpType(stgCommodity.getHostMrpType());
                    commodity.setHostOrganization(stgCommodity.getHostOrganization());

                    Boolean saveResult = gCommCodeDAO.updateSaveCommodityCode(commodity, newRecord);

                    //For new commodity, need to update Opportunity Count in ItemMaster
                    if ((saveResult) && (newRecord)) {
                        stgCommCodeDAO.updateOpportunityCount(stgCommodity);
                    }

                    stgCommodity.setrStatus(saveResult ? "C" : "E");
                    stgCommCodeDAO.saveCommodityCode(stgCommodity, false, logId, agentInfo);
                }
            }
            response = true;
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Commodity");
        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaDAO.processAgentCommodity Exception: " + e.getMessage());
        }
        return response;
    }


    public Boolean processAgentProject(String businessUnit, AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Project");
            //OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;

            List<StgProject> stgProjects = stgProjectDAO.getProjects(businessUnit);
            for (StgProject stgProject : stgProjects) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Project record: " + stgProject.getProject());
                GProject project = stgProjectDAO.getProject(businessUnit, stgProject.getProject());
                Boolean newRecord = !(project.getgProjectPK() > 0L);
                if ("A".equals(project.getrStatus())) {
                    /** transType -
                     A=Add
                     U=Update - If the record does not exist, then it will act as an "A" (add).
                     D=Delete
                     */
                    if ("D".equals(stgProject.getTransType()) && !newRecord) {
                        project.setrStatus("I");  //Inactivate the commodity in main table
                    }

//                    if ((newRecord) || (!StringHelper.isNullorEmpty(stgProject.getCommDesc()) && !(stgProject.getCommDesc().equals(project.getCommDesc())))) {
//                        project.setCommDesc(stgProject.getCommDesc());
//                    }

                    project.setHostLastImportDate(stgProject.getHostLastImportDate());
                    project.setHostMrpType(stgProject.getHostMrpType());
                    project.setHostOrganization(stgProject.getHostOrganization());
                    project.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                    project.setDateModified(dateUtils.getDateTime());

                    project.setAppliesToFracas("F");
                    project.setContractType(null);

                    copyProperties(stgProject, project, getNullPropertyNames(stgProject));

                    Boolean saveResult = projectDAO.updateSaveProject(project, newRecord);

                    stgProject.setrStatus(saveResult ? "C" : "E");
                    stgProjectDAO.saveProject(stgProject, false, logId, agentInfo);
                }


                GProjectTask projectTask = stgProjectDAO.getProjectTask(businessUnit,stgProject.getProject());
                newRecord = !(projectTask.getgProjectTaskPK() > 0L);
                if ("A".equals(projectTask.getrStatus())) {

                    if ("D".equals(stgProject.getTransType()) && !newRecord) {
                        projectTask.setrStatus("I");  //Inactivate the commodity in main table
                    }

                    projectTask.setHostLastImportDate(stgProject.getHostLastImportDate());
                    projectTask.setHostMrpType(stgProject.getHostMrpType());
                    projectTask.setHostOrganization(stgProject.getHostOrganization());
                    projectTask.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                    projectTask.setDateModified(dateUtils.getDateTime());

                    copyProperties(stgProject, projectTask, getNullPropertyNames(stgProject));

                    Boolean saveResult = projectDAO.updateSaveProjectTask(projectTask, newRecord);

                    stgProject.setrStatus(saveResult ? "C" : "E");
                    stgProjectDAO.saveProject(stgProject, false, logId, agentInfo);
                }
            }
            response = true;
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Project");
        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaDAO.processAgentProject Exception: " + e.getMessage());
        }
        return response;
    }

    public Boolean processAgentItemMaster(String businessUnit, AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;
        GBusinessUnit businessUnitObject = businessUnitDAO.getGBusinessUnit(businessUnit);
        String warehouseItemRelationEnabled = businessUnitObject.getEnableWarehouseItemRel();
        String masterItemOrganization = agentInfo.getInterfaceOptions().oracleToQAOptions.masterItemOrganization;

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ItemMaster");

            List<StgItemMaster> stgItemMasters = stgItemMasterDAO.getItemMasters(businessUnit);
            for (StgItemMaster stgItemMaster : stgItemMasters) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Item Master record: " + stgItemMaster.getPartNumber());

                Boolean saveResult = true;

                String[] propertiesToSkip = null;

                if ("F".equals(warehouseItemRelationEnabled) || stgItemMaster.getWarehouse().equals(masterItemOrganization)) {
                    GItemMaster itemMaster = stgItemMasterDAO.getItemMaster(businessUnit, stgItemMaster.getPartNumber());
                    Boolean newRecord = !(itemMaster.getGItemMasterPk() > 0L);
                    if ("A".equals(itemMaster.getRStatus())) {

                        if ("D".equals(stgItemMaster.getTransType()) && !newRecord) {
                            itemMaster.setRStatus("I");  //Inactivate the itemMaster in main table
                        }
                        String[] nullPropertyNames = getNullPropertyNames(stgItemMaster);
                        String[] skipPropertyNames;

                        if (newRecord) {
                            itemMaster.setAppliesToFracas("F");
                            itemMaster.setClassKDefectLimit(1L);
                            itemMaster.setExcessiveReworkLimit(1L);
                            itemMaster.setExcessiveDeliddingLimit(1L);
                            itemMaster.setAllowSnSpecialChars("F");
                            itemMaster.setAllowDupLlForAQty("F");
                            itemMaster.setAllowQtyGreaterThanOne("F");
                            itemMaster.setSerialNumberUniqueness("F");
                            itemMaster.setPartIsOnHold("F");
                            itemMaster.setLineReplaceableUnit("F");
                            itemMaster.setReleased("F");
                            itemMaster.setPromptCustSnInfo("F");
                            itemMaster.setManageByAssetNumber("F");
                            itemMaster.setCustomerReportable("F");
                        }
                        else{
                            String[] defaultProperties = {"traceByHeatCode", "traceByTraceCode",
                            "autoGenSerialNumber", "itemCfeGfe", "proprietary", "traceByUid", "traceByWorkOrder",
                            "configurationRequired", "prvntWoCloseOpenIp", "prvntWoCloseOpenNc", "prvntWoCloseMissingConfig",
                            "prvntWoCloseIncompConfig", "prvntWoCloseDeviceConfig", "prvntWoCloseRoutedQty", "traceByShelfLife",
                            "timeControlledItem", "softwareRequired", "hazmatControlled", "itemType", "softwareType", "setLineReplaceableUnit",
                            "mslLevel", "cotsItem", "externallyManaged"};

                            propertiesToSkip = Stream.concat(Arrays.stream(nullPropertyNames), Arrays.stream(defaultProperties))
                                    .toArray(String[]::new);
                        }

                        copyProperties(stgItemMaster, itemMaster, propertiesToSkip);


                        try {
                            itemDAO.saveOrUpdateItemMaster(itemMaster, newRecord);
                        } catch (Exception e) {
                            saveResult = false;
                        }
                        
                    }
                } else {
                    GWarehouseToItemRel warehouseToItemRel = warehouseToItemRelDAO.getWarehouseToItemRel(businessUnit, stgItemMaster.getPartNumber(), stgItemMaster.getWarehouse());

                    Boolean newRecord = warehouseToItemRel.getWarehouse() == null ? true : false;

                    if ("A".equals(warehouseToItemRel.getrStatus())) {
                    /* transType -
                     A=Add
                     U=Update - If the record does not exist, then it will act as an "A" (add).
                     D=Delete
                     */
                        if ("D".equals(stgItemMaster.getTransType()) && !newRecord) {
                            warehouseToItemRel.setrStatus("I");  //Inactivate the itemMaster in main table
                        }
                        copyProperties(stgItemMaster, warehouseToItemRel, getNullPropertyNames(stgItemMaster));
                        warehouseToItemRel.setDateModified(dateUtils.getDateTime());
                        warehouseToItemRel.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                        saveResult = warehouseToItemRelDAO.updateSaveWarehouseItemRel(warehouseToItemRel, true);
                    }

                }
                stgItemMaster.setrStatus(saveResult ? "C" : "E");
                stgItemMasterDAO.saveItemMaster(stgItemMaster, false, logId, agentInfo);
            }
            response = true;
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed ItemMaster");
        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaDAO.processAgentItemMaster Exception: " + e.getMessage());
        }
        return response;
    }

    public Boolean processAgentWorkOrder(String businessUnit, AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;
        Boolean routingExists = false;
        GBusinessUnit businessUnitObject = businessUnitDAO.getGBusinessUnit(businessUnit);
        
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order");
            //OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
            String organizationID = agentOptions.organizationID;
            String[] orgIds = organizationID.split(";");
            
            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WO_ROUTING");
            lastRan = hostDateObj.getDateModified();
            
            StringBuilder routingSql = new StringBuilder(1024);
            routingSql.append("select STEP_ORDER from TIPQA_WO_ROUTING_V ");
            routingSql.append("WHERE 1=1 ");
            
            if (!agentOptions.organizationID.isEmpty()) {
                routingSql.append("AND ORGANIZATION_ID IN (:orgIds) ");
            }

            if (!Objects.isNull(lastRan)) {
                routingSql.append("AND (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }
            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            
            if (!Objects.isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(routingSql.toString());
                    
                    if (!agentOptions.organizationID.isEmpty()) {
                        query.setParameterList("orgIds", orgIds);
                    }
                    if (!Objects.isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }
                    
                    routingExists = ((Object) query.getSingleResult()) != null;
                } catch (Exception e) {
                    routingExists = false;
                }
            }
            
            List<StgWorkOrder> stgWorkOrders = stgWorkOrderDAO.getWorkOrders(businessUnit);
            for (StgWorkOrder stgWorkOrder : stgWorkOrders) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Work Order record: " + stgWorkOrder.getWorkOrderId());
                
                String[] propertiesToSkip = null;
                Boolean saveResult = true;
                
                GWorkOrders workOrder = stgWorkOrderDAO.getWorkOrder(businessUnit, stgWorkOrder.getWorkOrder());
                Boolean newRecord = !(workOrder.getGWorkOrdersPk() > 0L);
                if ("A".equals(workOrder.getRStatus())) {
                    /** transType -
                     A=Add
                     U=Update - If the record does not exist, then it will act as an "A" (add).
                     D=Delete
                     */
                    if ("D".equals(stgWorkOrder.getTransType()) && !newRecord) {
                        workOrder.setRStatus("I");  //Inactivate the Work Order in main table
                    }
                    
                    String[] nullPropertyNames = getNullPropertyNames(stgWorkOrder);
                    
                    if (!routingExists && stgWorkOrder.getPartNumber() != null) {
                        // process routing
                        GItemMaster routingInfo = stgWorkOrderDAO.getRouteInfo(stgWorkOrder.getPartNumber(), businessUnit);
                        if (routingInfo != null) {
                            // get route rev;
                            Long routeRev = stgWorkOrderDAO.getTemplateRouteRev(routingInfo.getRouteCodeSn(), businessUnit);
                            
                            workOrder.setTemplateRouteCodeUsed(routingInfo.getRouteCodeSn());
                            workOrder.setSnPattern(routingInfo.getPatternNumber());
                            workOrder.setTemplateRouteRevUsed(routeRev);
                        }
                    }
                    if (newRecord) {
                        workOrder.setRoutingFromHost("F");
                        workOrder.setWorkOrderType("P");
                        workOrder.setWorkOrderStatus("REL");
                        workOrder.setRouteType("S");
                        workOrder.setRouteReleased("T");
                        workOrder.setTemplateRouteNumberUsed(1L);
                    } else {
                        String[] defaultProperties = {};

                        propertiesToSkip = Stream.concat(Arrays.stream(nullPropertyNames), Arrays.stream(defaultProperties))
                                    .toArray(String[]::new);
                    }
                    
                    copyProperties(stgWorkOrder, workOrder, propertiesToSkip);
                    
                    Boolean warehouseExists = stgWorkOrderDAO.checkIfExistsWarehouse(businessUnit);
                    if (!warehouseExists) {
                        GWarehouse warehouse = new GWarehouse();
                        warehouse.setWarehouse(stgWorkOrder.getWarehouse());
                        warehouse.setRStatus("A");
                        warehouse.setReasonCdScrap(businessUnitObject.getReasonCdScrap());
                        warehouse.setReasonCdReject(businessUnitObject.getReasonCdReject());
                        warehouse.setReasonCdDestroy(businessUnitObject.getReasonCdDestroy());
                        warehouse.setReqBaanAutomation("F");
                        warehouse.setAutoCompleteReceiver("F");
                        warehouse.setCostpointLeftpadRisn("F");
                        
                        warehouseDAO.saveOrUpdateWarehouseRecord(warehouse, true);
                    }
                    
                    try {
                        workOrderDAO.saveGWorkOrders(workOrder);
                        saveResult = true;
                    } catch (Exception e) {
                        saveResult = false;
                    }
                       
                    stgWorkOrder.setrStatus(saveResult? "C" : "E");
                    stgWorkOrderDAO.saveWorkOrder(stgWorkOrder, false, logId, agentInfo);
                }
            }
            response = true;
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Orders");
            
            // WO Pick List
            if (agentOptions.activateWorkOrderPickList != null && agentOptions.activateWorkOrderPickList == true) {
                
                String buCreateConfig = businessUnitObject.getUsePickListCreateConfig();
                String buReferentialTraceability = businessUnitObject.getReferentialTraceability();
                
                Boolean createConfig = "T".equals(buCreateConfig);
                Boolean referentialTraceability = "T".equals(buReferentialTraceability);
                
                List<StgWoPickList> stgWoPickLists = stgWoPickListDAO.getWoPickList(businessUnit);
                for (StgWoPickList stgWoPickList : stgWoPickLists) {
                    agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Work Order record: " + stgWoPickList.getWoPickListId());

                    String[] propertiesToSkip = null;
                    Boolean saveResult = true;
                    GWorkOrdersPickList gWoPickList;
                    
                    if (referentialTraceability == true) {
                        gWoPickList = stgWoPickListDAO.getGWoPickList(stgWoPickList.getWorkOrder(), 
                                stgWoPickList.getLlComponentBomConfigId(), stgWoPickList.getHostOrganization(), 
                                stgWoPickList.getBatchLotCode(), stgWoPickList.getSerialNumber(), businessUnit );
                    } else {
                        gWoPickList = stgWoPickListDAO.getGWoPickList(stgWoPickList.getWorkOrder(), stgWoPickList.getPicklistSeqNo(), stgWoPickList.getBatchLotCode(), stgWoPickList.getSerialNumber(), businessUnit);
                    }
                    
                    Boolean newRecord = !(gWoPickList.getGWorkOrdersPickListPk()> 0L);
                    
                    if ("A".equals(gWoPickList.getRStatus())) {
                        
                        if ("D".equals(stgWoPickList.getTransType()) && !newRecord) {
                            gWoPickList.setRStatus("I");  //Inactivate the Work Order in main table
                        }

                        String[] nullPropertyNames = getNullPropertyNames(stgWoPickList);

                        if (referentialTraceability) {
                            copyProperties(stgWoPickList, gWoPickList, nullPropertyNames);
                            
                            if (newRecord) {
                                // set defaults
                                gWoPickList.setPicklistSeqNo(BigDecimal.ONE);
                            } else {
                                gWoPickList.setPicklistSeqNo(gWoPickList.getPicklistSeqNo().add(BigDecimal.ONE));
                            }
                            
                            if (!Objects.isNull(stgWoPickList.getSerialNumber()) && !Objects.isNull(stgWoPickList.getComponent())) {
                                // get single heatcode
                                GWorkOrdersPickList serializedResult = stgWoPickListDAO.getSerializedHeatCode(stgWoPickList.getComponent(), stgWoPickList.getSerialNumber(), businessUnit);
                                if (!Objects.isNull(serializedResult)) {
                                    gWoPickList.setHeatCode(serializedResult.getHeatCode());
                                }
                                
                                saveResult = stgWoPickListDAO.saveGWoPickList(gWoPickList, false, logId, agentInfo);
                            } else if (!Objects.isNull(stgWoPickList.getBatchLotCode()) ) {
                                // get Lot Controlled headCodes
                                List<GWorkOrdersPickList> lotControlledHeatCodes = stgWoPickListDAO.getLotControlledHeatCode(stgWoPickList.getComponent(), stgWoPickList.getBatchLotCode(), businessUnit);
                                
                                BigDecimal seqNo =  gWoPickList.getPicklistSeqNo();
                                BigDecimal increment = new BigDecimal("0.001");
                                
                                for (GWorkOrdersPickList woPickList : lotControlledHeatCodes) {
                                    gWoPickList.setHeatCode(woPickList.getHeatCode());
                                    gWoPickList.setPicklistSeqNo(seqNo);
                                    gWoPickList.setGWorkOrdersPickListPk(0L);  // save it as new record;
                                    
                                    seqNo = seqNo.add(increment);
                                    
                                    saveResult = stgWoPickListDAO.saveGWoPickList(gWoPickList, true, logId, agentInfo);
                                }
                            }
                            
                            if ("P".equals(stgWoPickList.getrStatus()) && saveResult) {
                                stgWoPickList.setrStatus("A");
                            }
                            stgWoPickListDAO.saveWoPickList(stgWoPickList, false, logId, agentInfo);
                        } else if (createConfig) {
                            // WIP
                        }
                    }
                }
                response = true;
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Orders");
            }
            
            // WO Routing
            if (agentOptions.activateWORouting != null && agentOptions.activateWORouting == true) {
                
                List<StgWorkOrderRouteHeader> stgWorkOrderRouteHeaders = stgWorkOrderRouteHeaderDAO.getWorkOrderRouteHeader(businessUnit);
                for (StgWorkOrderRouteHeader stgWorkOrderRouteHeader : stgWorkOrderRouteHeaders) {
                    agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Work Order record: " + stgWorkOrderRouteHeader.getWorkOrderRouteHeaderId());

                    String[] propertiesToSkip = null;
                    Boolean saveResult = true;
                    GWorkOrders gWorkOrder = stgWorkOrderDAO.getWorkOrder(businessUnit, stgWorkOrderRouteHeader.getWorkOrder());
                    
                    Boolean newRecord = !(gWorkOrder.getGWorkOrdersPk() > 0L);
                    
                    if ("A".equals(gWorkOrder.getRStatus())) {
                        
                        if ("D".equals(stgWorkOrderRouteHeader.getTransType()) && !newRecord) {
                            gWorkOrder.setRStatus("I");  //Inactivate the Work Order in main table
                        }

                        String[] nullPropertyNames = getNullPropertyNames(stgWorkOrderRouteHeader);

                        if (newRecord) {
                            gWorkOrder.setRoutingFromHost("F");
                            gWorkOrder.setWorkOrderType("P");
                            gWorkOrder.setWorkOrderStatus("REL");
                            gWorkOrder.setRouteType("S");
                            gWorkOrder.setRouteReleased("T");
                            gWorkOrder.setTemplateRouteNumberUsed(1L);
                        } else {
//                            gWorkOrders.setPicklistSeqNo(gWorkOrders.getPicklistSeqNo().add(BigDecimal.ONE));
                        }
                        
                        copyProperties(stgWorkOrderRouteHeader, gWorkOrder, nullPropertyNames);
                        
                        stgWorkOrderRouteHeaderDAO.saveWorkOrderRouteHeader(stgWorkOrderRouteHeader, false, logId, agentInfo);
                        
                        List<StgWorkOrderOperationSteps> stgWoOperationSteps = stgWorkOrderOperationStepsDAO.getStgWoOperationSteps(stgWorkOrderRouteHeader.getWorkOrderRouteHeaderId(), businessUnit);
                        
                        for (StgWorkOrderOperationSteps stgWoOpStep : stgWoOperationSteps) {
                            GWorkOrderOperationSteps gWoOpSteps = stgWorkOrderOperationStepsDAO.getGWoOperationSteps(stgWorkOrderRouteHeader.getWorkOrder(), stgWoOpStep.getStepOrder(), stgWorkOrderRouteHeader.getHostOrganization(), 1L, 0L, businessUnit);
                            newRecord = !(gWoOpSteps.getGWorkOrderOperStepsPk() > 0L);
                            
                            nullPropertyNames = getNullPropertyNames(stgWorkOrderRouteHeader);
                            
                            if (newRecord) {
                                gWoOpSteps.setHostItemid(0L);
                                gWoOpSteps.setStepOrderSub(1L);
                            }
                            else if (woRoutingOperationStepsChanged(stgWoOpStep, gWoOpSteps)) {
                                String[] defaultProperties = {};

                                propertiesToSkip = Stream.concat(Arrays.stream(nullPropertyNames), Arrays.stream(defaultProperties))
                                    .toArray(String[]::new);
                            }
                            copyProperties(stgWoOpStep, gWoOpSteps, nullPropertyNames);
                            
                            saveResult = workOrderOperationStepsDAO.saveOrUpdateWOOperationSteps(gWoOpSteps, newRecord);
                            stgWoOpStep.setrStatus(saveResult ? "C" : "E");
                            stgWorkOrderOperationStepsDAO.saveWorkOrderOperationSteps(stgWoOpStep, false, logId, agentInfo);
                        }
                    }
                    
                }
                response = true;
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Orders");
            }
            
        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaDAO.processAgentWorkOrder Exception: " + e.getMessage());
        }
        return response;
    }

    public Boolean processAgentVendor(String businessUnit, AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;
        GBusinessUnit gBusinessUnit =  businessUnitDAO.getGBusinessUnit(businessUnit);

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Vendor");
            List<StgVendor> stgVendors = stgVendorDAO.getVendors(businessUnit);
            for (StgVendor stgVendor : stgVendors) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Vendor record: " + stgVendor.getvNumber());
                GVendor gVendor = stgVendorDAO.getGVendor(businessUnit, stgVendor.getvNumber());
                Boolean newRecord = !(gVendor.getGVendorPk() > 0L);
                if ("A".equals(gVendor.getRStatus())) {

                    if ("D".equals(stgVendor.getTransType()) && !newRecord) {
                        gVendor.setRStatus("I");
                    }
                    if(newRecord || "T".equals(gBusinessUnit.getModSupStatChng())) {
                        gVendor.setVStatus("U");
                    }

                    String[] nullPropertyNames = getNullPropertyNames(gVendor);
                    String[] propertiesToSkip = null;
                    SrStatChange srStatChange = new SrStatChange();
                    srStatChange.setSiteCode("N/A");
                    srStatChange.setBusinessUnit(businessUnit);
                    srStatChange.setNewStatus("U");
                    srStatChange.setVNumber(stgVendor.getvNumber());
                    srStatChange.setSupplierStatus("U");
                    srStatChange.setCDatetime(stgVendor.getHostLastImportDate());

                    if(newRecord) {
                        gVendor.setAttachmentGrp(0);
                        gVendor.setSrCategory(gBusinessUnit.getSrCategoryDefault());
                        gVendor.setAppliesToFracas("F");
                        gVendor.setFromHost("T");
                        gVendor.setToolMfgOnly("F");
                        gVendor.setSupplierStatus("U");

                        srStatChange.setCReason("New Vendor");
                        supplierStatusCodesDAO.createOrUpdateSupplierStatus(srStatChange);

                    } else {
                        String[] defaultProperties = {"setSubtierType"};
                        propertiesToSkip = Stream.concat(Arrays.stream(nullPropertyNames), Arrays.stream(defaultProperties))
                                .toArray(String[]::new);

                        if( "T".equals(gBusinessUnit.getModSupStatChng()) && checkVendorFieldChange(gVendor, stgVendor) ){
                            srStatChange.setCReason("Vendor Address Change");
                            supplierStatusCodesDAO.createOrUpdateSupplierStatus(srStatChange);
                        }
                    }

                    gVendor.setHostLastImportDate(stgVendor.getHostLastImportDate());
                    gVendor.setHostMrpType(stgVendor.getHostMrpType());
                    gVendor.setHostOrganization(stgVendor.getHostOrganization());


                    copyProperties(stgVendor, gVendor, propertiesToSkip);

                    Boolean saveResult = gVendorDAO.updateSmRecord(gVendor);

                    stgVendor.setrStatus(saveResult ? "C" : "E");
                    stgVendorDAO.saveVendor(stgVendor, false, logId, agentInfo);
                }
            }
            List<StgVendorSites> stgVendorSites = stgVendorDAO.getVendorSites(businessUnit);
            for (StgVendorSites sites : stgVendorSites) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "VendorSites record: " + sites.getvNumber());
                GVendorSites vendorSites = stgVendorDAO.getGVendorSites(businessUnit, sites.getvNumber(), sites.getSiteCode());
                Boolean newRecord = !(vendorSites.getGVendorSitesPk() > 0L);
                if ("A".equals(vendorSites.getRStatus())) {
                    if ("D".equals(sites.getTransType()) && !newRecord) {
                        vendorSites.setRStatus("I");  //Inactivate the commodity in main table
                    }
                    if(newRecord) {
                        vendorSites.setUseForReports("T");
                    }
                    else {
                        vendorSites.setUseForReports("F");
                    }

                    String[] nullPropertyNames = getNullPropertyNames(vendorSites);
                    String[] propertiesToSkip = null;

                    if(newRecord) {
                        vendorSites.setIacDCageCode("F");
                        vendorSites.setIacLbAnsiTi220("F");
                        vendorSites.setIacLdDoDaac("F");
                        vendorSites.setIacLhEhibcc("F");
                        vendorSites.setIacUnDuns("F");
                        vendorSites.setIacEanUcc0("F");
                        vendorSites.setIacEanUcc1("F");
                        vendorSites.setIacEanUcc2("F");
                        vendorSites.setIacEanUcc3("F");
                        vendorSites.setIacEanUcc4("F");
                        vendorSites.setIacEanUcc5("F");
                        vendorSites.setIacEanUcc6("F");
                        vendorSites.setIacEanUcc7("F");
                        vendorSites.setIacEanUcc8("F");
                        vendorSites.setIacEanUcc9("F");
                        vendorSites.setCodeUsedForUid("C");
                    }
                    else {
                        String[] defaultProperties = {"setSubtierType"};
                        propertiesToSkip = Stream.concat(Arrays.stream(nullPropertyNames), Arrays.stream(defaultProperties))
                                .toArray(String[]::new);
                    }

                    copyProperties(sites, vendorSites, propertiesToSkip);

                    Boolean saveResult = gVendorSitesDAO.updateSmRecord(vendorSites);

                    sites.setrStatus(saveResult ? "C" : "E");
                    stgVendorDAO.saveVendorSites(sites, false, logId, agentInfo);
                }
            }
            response = true;
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Vendor");

        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaDAO.processAgentVendor Exception: " + e.getMessage());
        }

        return response;
    }

    public <S extends StgCommon, G extends Identifiable> void processAgent(
            String businessUnit,
            AgentInfoDTO agentInfo,
            long logId,
            String agent,
            StgDao<S, G> dao) throws IOException, SQLException {
        try {
            agentLog.pushAgentLogDetail(
                    logId,
                    agentInfo,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    String.format("Started %s", agent)
            );

            for (S e : dao.getList(businessUnit)) {
                G b = dao.getById(e.getId(), businessUnit);
                agentLog.pushAgentLogDetail(
                        logId, agentInfo,
                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        String.format("%s record %d", agent, e.getId())
                );

                boolean newRecord = !(b.getIdentifier() > 0L);

                if ("A".equals(e.getrStatus())) {
                    if ("D".equals(e.getTransactionType()) && !newRecord) {
                        e.setrStatus("I");
                    }

                    e.setHostImportedAt(e.getHostImportedAt());
                    e.setHostMrpType(e.getHostMrpType());
                    e.setHostOrganization(e.getHostOrganization());
                    copyProperties(e, b, getNullPropertyNames(e));

                    try {
                        dao.save(b);
                        e.setrStatus("C");
                    } catch (Exception x) {
                        e.setrStatus("E");
                    }
                    dao.update(e);
                }
            }
            agentLog.pushAgentLogDetail(logId,
                    agentInfo,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    String.format("Completed %s", agent)
            );
        } catch (Exception x) {
            agentLog.pushAgentLogDetail(logId,
                    agentInfo,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    String.format("InterfaceToTipQaDAO.processAgent%s Exception: %s", agent, x.getMessage()));
        }
    }

    public void processAgentASL(String businessUnit, AgentInfoDTO agentInfo, long logId) throws IOException, SQLException {
//        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
//                "Started ASL");
        List<StgAsl> stgASL = stgAslDAO.getList(businessUnit);


        try {
            for (StgAsl asl : stgASL) {
//                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Customer " +
//                        "record: " + asl.getId());


                if (!Objects.isNull(asl.getCommodityCode())) {
//                if COMMODITY is not null then
//                        table = SR_COMMODITY_STATUS
//                key field name = COMM_REF_NUM
                    SrCommodityStatus b = srCommodityStatusDAO.getCommodityStatus(asl.getCommodityCode());

//                    agentLog.pushAgentLogDetail(
//                            logId, agentInfo,
//                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
//                            String.format("%s record %d", agentInfo, asl.getId())
//                    );

                    SrCommodityStatus b1 = new SrCommodityStatus();
                    if (null == b) {
                        // new
                        copyProperties(asl, b1);
                        b1.setCommRefNum(asl.getCommodityCode());
                        b1.setSupplierStatus("A");
                        b1.setWhoModified("SYSTEM");
                        b1.setDateModified(new Date());
                        srCommodityStatusDAO.saveObject(b1);
                    } else {
                        //old
                        copyProperties(asl, b);
                        b1.setCommRefNum(asl.getCommodityCode());
                        b1.setSupplierStatus("U");
                        b1.setWhoModified("SYSTEM");
                        b1.setDateModified(new Date());

                        srCommodityStatusDAO.saveOrUpdate(b1);
                    }
                } else {
                    //else //part status
                    //			table = SR_PART_NUMBER_STATUS
                    //			key field name = PART_NUMBER
                    //			EFFECTIVE_FROM and EFFECTIVE_TO are applicable with part status
                    SrPartNumberStatus b = srPartNumberStatusDAO.getPartStatusRecord(asl.getPartNumber());
                    SrPartNumberStatus b1 = new SrPartNumberStatus();
                    if (null == b) {
                        // new
                        copyProperties(asl, b1);
                        b1.setSupplierStatus("A");
                        b1.setWhoModified("SYSTEM");
                        b1.setDateModified(new Date());
                        srPartNumberStatusDAO.saveObject(b1);
                    } else {
                        //old
                        copyProperties(asl, b);
                        b1.setSupplierStatus("U");
                        b1.setWhoModified("SYSTEM");
                        b1.setDateModified(new Date());
                        srPartNumberStatusDAO.saveOrUpdate(b1);
                    }
                }
            }
            agentLog.pushAgentLogDetail(logId, agentInfo,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed ASL");
        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaDAO.processAgentASLException: " + e.getMessage());
        }
    }

    public Boolean processAgentWorkOrderPickList(String businessUnit, AgentInfoDTO agentInfo) {
        Boolean response = false;

//        List<StgWoPicklist> stgWoPicklist = stgWorkOrderPicklistDAO.getWorkOrderPickList(businessUnit);
//        for (StgWoPicklist item : stgWoPicklist) {
//
//           //@TODO Need to identify the base table
//
//        }
        logger.debug("Completed InterfaceToTipQaDAO");


        return response;
    }


    public Boolean processAgentCustomer(String businessUnit, AgentInfoDTO agentInfo, long logId)
            throws SQLException, IOException, Exception {
        Boolean response = false;
        String[] propertiesToSkip = null;

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Customer");
            List<StgCustomer> stgCustomers = stgCustomerDAO.getCustomers(businessUnit);
            for (StgCustomer stgCustomer : stgCustomers) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Customer record: " + stgCustomer.getCustomerId());
                GCustomer gCustomer = stgCustomerDAO.getGCustomer(businessUnit, stgCustomer.getCustomerNumber());
                Boolean newRecord = !(gCustomer.getGCustomerPk() > 0L);

                if ("A".equals(gCustomer.getRStatus())) {
                    /** transType -
                     A=Add
                     U=Update - If the record does not exist, then it will act as an "A" (add).
                     D=Delete
                     */
                    if ("D".equals(stgCustomer.getTransType()) && !newRecord) {
                        gCustomer.setRStatus("I");
                    }

                    String[] nullPropertyNames = getNullPropertyNames(stgCustomer);
                    if (newRecord) {
                        gCustomer.setAppliesToFracas("F");
                    }
                    else{
                        String[] defaultProperties = {"appliesToFracas"};
                        propertiesToSkip = Stream.concat(Arrays.stream(nullPropertyNames), Arrays.stream(defaultProperties))
                                .toArray(String[]::new);
                    }

                    copyProperties(stgCustomer, gCustomer, propertiesToSkip);

                    Boolean saveResult = true;
                    try {
                        gCustomerDAO.saveUpdateCustomerData(gCustomer);
                    } catch (Exception e) {
                        saveResult = false;
                    }

                    stgCustomer.setrStatus(saveResult ? "C" : "E");
                    stgCustomerDAO.saveCustomer(stgCustomer, false, logId, agentInfo);
                }
            }
            // SITES
            List<StgCustomerSites> stgCustomerSites = stgCustomerDAO.getCustomerSites(businessUnit);
            for (StgCustomerSites stgSites : stgCustomerSites) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "CustomerSites record: " + stgSites.getCustomerSitesId());
                GCustomerSites gCustomerSites = stgCustomerDAO.getGCustomerSites(businessUnit, stgSites.getCustomerNumber(), stgSites.getHostAddressId());
                Boolean newRecord = !(gCustomerSites.getGCustomerSitesPk() > 0L);
                if ("A".equals(gCustomerSites.getRStatus())) {
                    if ("D".equals(stgSites.getTransType()) && !newRecord) {
                        gCustomerSites.setRStatus("I");
                    }

                    String[] nullPropertyNames = getNullPropertyNames(stgSites);
                    if (newRecord) {
                        gCustomerSites.setSiteId(1L);
                    }
                    else{
                        String[] defaultProperties = {"siteId"};
                        propertiesToSkip = Stream.concat(Arrays.stream(nullPropertyNames), Arrays.stream(defaultProperties))
                                .toArray(String[]::new);
                    }

                    copyProperties(stgSites, gCustomerSites, propertiesToSkip);

                    Boolean saveResult = true;
                    try {
                        gCustomerDAO.saveAddressCustomerData(gCustomerSites);
                    } catch (Exception e) {
                        saveResult = false;
                    }
                    stgSites.setrStatus(saveResult ? "C" : "E");
                    stgCustomerDAO.saveCustomerSites(stgSites, false, logId, agentInfo);
                }
            }
            // SITE CONTACTS
            List<StgCustomerSiteContacts> stgCustomerSiteContacts = stgCustomerDAO.getCustomerSiteContacts(businessUnit);
            for (StgCustomerSiteContacts stgSiteContacts : stgCustomerSiteContacts) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "CustomerSiteContacts record: " + stgSiteContacts.getCustomerSiteContactsId());
                GCustomerSiteContacts gCustomerSiteContacts = stgCustomerDAO.getGCustomerSiteContacts(businessUnit, stgSiteContacts.getCustomerNumber(), stgSiteContacts.getHostAddressId(), stgSiteContacts.getHostContactId());
                Boolean newRecord = !(gCustomerSiteContacts.getGCustomerSiteContactsPk() > 0L);
                if ("A".equals(gCustomerSiteContacts.getRStatus())) {
                    if ("D".equals(stgSiteContacts.getTransType()) && !newRecord) {
                        gCustomerSiteContacts.setRStatus("I");
                    }

                    String[] nullPropertyNames = getNullPropertyNames(stgSiteContacts);
                    if (newRecord) {
                        gCustomerSiteContacts.setContactId(1L);
                        gCustomerSiteContacts.setSiteId(1L);
                    }
                    else{
                        String[] defaultProperties = {"contactId", "siteId"};
                        propertiesToSkip = Stream.concat(Arrays.stream(nullPropertyNames), Arrays.stream(defaultProperties))
                                .toArray(String[]::new);
                    }

                    copyProperties(stgSiteContacts, gCustomerSiteContacts, propertiesToSkip);

                    Boolean saveResult = true;
                    try {
                        gCustomerDAO.saveUpdateCustomerContact(gCustomerSiteContacts);
                    } catch (Exception e) {
                        saveResult = false;
                    }
                    stgSiteContacts.setrStatus(saveResult ? "C" : "E");
                    stgCustomerDAO.saveCustomerSiteContacts(stgSiteContacts, false, logId, agentInfo);
                }
            }

            response = true;
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Vendor");

        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaDAO.processAgentVendor Exception: " + e.getMessage());
        }
        return response;
    }

    public Boolean processAgentPoLine(String businessUnit, AgentInfoDTO agentInfo, long logId)
            throws SQLException, IOException, Exception {
        Boolean response = false;

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Po Line");
            List<StgClauseCode>  stgClauseCodes = stgPoLineDAO.getClauseCodes(businessUnit);
            for(StgClauseCode stgClauseCode : stgClauseCodes) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Stg Clause Code record: " + stgClauseCode.getClauseCode() );
                GClauseCode gClauseCode = stgPoLineDAO.getClauseCode(businessUnit, stgClauseCode.getClauseCode());
                Boolean newRecord = !(gClauseCode.getGClauseCodePk() > 0L);
                if("A".equals(gClauseCode.getRStatus())) {
                    if("D".equals(stgClauseCode.getTransType()) && !newRecord) {
                        gClauseCode.setRStatus("I");
                    }


                    ZNextIdResultDTO zNextIdForMemoText = zNextIdDAO.getZNextId("G_MEMO_TEXT","MTSN", businessUnit);
                    long mtsn = zNextIdForMemoText.getNextId();
                    mtsn = memosDAO.updateMemo("G", "", businessUnit , mtsn);
                    gClauseCode.setClauseMtsn(mtsn);

                    //getting attachment group
                    Blob attachment = stgClauseCode.getFileAttachment();
                    if(attachment.length() > 5000) {
                        ZNextIdResultDTO zNextIdForAttachmentGroup = zNextIdDAO.getZNextId("G_CRIT_ATTACH", "ATTACHMENT", businessUnit);
                        long atsn = zNextIdForAttachmentGroup.getNextId();
                        AttachmentUpdateRequestDTO attachmentUpdateRequestDTO = new AttachmentUpdateRequestDTO();
                        attachmentUpdateRequestDTO.setUpdateKind(UpdateKind.Insert);
                        attachmentUpdateRequestDTO.setModuleType("G");
                        attachmentUpdateRequestDTO.setFilename(stgClauseCode.getAttachmentFileName());
                        attachmentUpdateRequestDTO.setAttachment(attachment.getBytes(1l, (int) attachment.length()));
                        attachmentUpdateRequestDTO.setStoreFile("T");
                        attachmentUpdateRequestDTO.setStoreDoc("F");
                        attachmentUpdateRequestDTO.setBusinessUnit(businessUnit);
                        attachmentUpdateRequestDTO.setProprietary("F");
                        attachmentUpdateRequestDTO.setAtRev(0);
                        attachmentUpdateRequestDTO.setDocRev("1A");
                        attachmentUpdateRequestDTO.setDocViewed("F");
                        attachmentUpdateRequestDTO.setAtSn(atsn);
                        attachmentsDAO.updateAttachment(attachmentUpdateRequestDTO);

                        ZNextIdResultDTO zNextIdForAttachGroup = zNextIdDAO.getZNextId("G_GRP_TO_ATTACH", "ATTACHMENT_GRP", businessUnit);
                        long attachGrp = zNextIdForAttachGroup.getNextId();

                        AttachmentUpdateRequestDTO attachmentUpdateRequestDTOForAttachGrp = new AttachmentUpdateRequestDTO();
                        attachmentUpdateRequestDTOForAttachGrp.setBusinessUnit(businessUnit);
                        attachmentUpdateRequestDTOForAttachGrp.setAtSn(atsn);
                        attachmentUpdateRequestDTOForAttachGrp.setAttachmentGrp(attachGrp);
                        attachmentUpdateRequestDTOForAttachGrp.setAtRev(0);

                        AttachmentResponseDTO responseDTO = attachmentsDAO.updateAttachment(attachmentUpdateRequestDTOForAttachGrp);
                        gClauseCode.setAttachmentGrp(responseDTO.getAttachmentGrp());
                    }
                    copyProperties(stgClauseCode, gClauseCode, getNullPropertyNames(stgClauseCode));

                    Boolean saveResult;
                    try{
                        gClauseCodeDAO.updateSaveClauseCode(gClauseCode, newRecord);
                        saveResult = true;
                    }
                    catch (Exception e){
                            saveResult = false;
                    }
                    stgClauseCode.setrStatus(saveResult ? "C" : "E");
                    stgPoLineDAO.saveClauseCode(stgClauseCode, newRecord,logId, agentInfo);
                }
            }


            List<StgPoLineItem> stgPoLineItems = stgPoLineDAO.getPoLines(businessUnit);
            for(StgPoLineItem stgPoLineItem : stgPoLineItems) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Po Line record: " + stgPoLineItem.getPoLine() );
                RiPoLineItem riPoLineItem = stgPoLineDAO.getPoLine(businessUnit, stgPoLineItem.getPoNumber(), stgPoLineItem.getReleaseNum(), stgPoLineItem.getPoLine());
                RiPoLineShipment riPoLineShipment = stgPoLineDAO.getPoLineShipment(businessUnit, stgPoLineItem.getPoNumber(), stgPoLineItem.getPoLine(), stgPoLineItem.getReleaseNum());
                Boolean newRecord = !(riPoLineItem.getRiPoLineItemPk() > 0L);
                if("A".equals(riPoLineItem.getRStatus())) {
                    if("D".equals(stgPoLineItem.getTransType()) && !newRecord) {
                        riPoLineItem.setRStatus("I");
                    }

                    ZNextIdResultDTO zNextIdForPurchaseHeader = zNextIdDAO.getZNextId("G_MEMO_TEXT","MTSN", businessUnit);
                    long mtsn = zNextIdForPurchaseHeader.getNextId();
                    mtsn = memosDAO.updateMemo("G", "", businessUnit , mtsn);
                    riPoLineItem.setPurchHeaderNotesMtsn(mtsn);

                    ZNextIdResultDTO zNextIdForPurchaseNotes = zNextIdDAO.getZNextId("G_MEMO_TEXT","MTSN", businessUnit);
                    mtsn = zNextIdForPurchaseNotes.getNextId();
                    mtsn = memosDAO.updateMemo("G", "", businessUnit, mtsn);
                    riPoLineItem.setPurchNotesMtsn(mtsn);


                    riPoLineItem.setHostLastImportDate(stgPoLineItem.getHostLastImportDate());
                    riPoLineItem.setHostMrpType(stgPoLineItem.getHostMrpType());
                    riPoLineItem.setHostOrganization(stgPoLineItem.getHostOrganization());



                    copyProperties(stgPoLineItem, riPoLineItem, getNullPropertyNames(stgPoLineItem));
                    copyProperties(stgPoLineItem, riPoLineShipment, getNullPropertyNames(stgPoLineItem));

                    Boolean saveResult = riPoLineItemDAO.updateSavePoLine(riPoLineItem, newRecord);
                    saveResult = saveResult || riPoLineShipmentDAO.updateSavePoLineShipment(riPoLineShipment, newRecord);

                    stgPoLineItem.setrStatus(saveResult ? "C" : "E");
                    stgPoLineDAO.savePoLine(stgPoLineItem, false, logId, agentInfo);
                }
            }

            List<StgPoLineItemClause> stgPoLineItemClauses = stgPoLineDAO.getPolineItemClauses(businessUnit);
            for(StgPoLineItemClause stgPoLineItemClause : stgPoLineItemClauses) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "PoLineItemClause record: " + stgPoLineItemClause.getPoLine() );
                RiPoLineItemClause riPoLineItemClause = stgPoLineDAO.getPolineItemClause(businessUnit, stgPoLineItemClause.getPoNumber(), stgPoLineItemClause.getClauseCode());
                Boolean newRecord = !(riPoLineItemClause.getRiPoLineItemClausePk() > 0L);


                copyProperties(stgPoLineItemClause, riPoLineItemClause, getNullPropertyNames(stgPoLineItemClause));
                Boolean saveResult = riPoLineItemClauseDAO.updateSavePoLineItemClause(riPoLineItemClause, newRecord);
                stgPoLineItemClause.setrStatus(saveResult ? "C" : "E");
                stgPoLineDAO.savePoLineItemClasue(stgPoLineItemClause, false, logId, agentInfo);

            }

            response = true;
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Po Line");

        }catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaDAO.processAgentPoLine Exception: " + e.getMessage());

        }
        return  response;
    }
    
    
    public Boolean processAgentRouting(String businessUnit, AgentInfoDTO agentInfo, long logId)
            throws SQLException, IOException, Exception {
        Boolean response = false;
        Boolean processRC = true;
        Boolean processRO = true;
        Boolean deleteRO = false;
        String[] propertiesToSkip = null;
        
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Routing");
            List<StgRouting> stgRoutingList = stgRoutingDAO.getRoutingList(businessUnit);
            for (StgRouting stgRouting : stgRoutingList) {
                processRC = true;
                processRO = true;
                deleteRO = false;
                
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Routing record: " + stgRouting.getRouteCodeId());
                GRouteCode gRouting = stgRoutingDAO.getGRouting(stgRouting.getRouteCode(), stgRouting.getRoutingSequenceId(), 1L, businessUnit );
                List<GRouteOperationSteps> gRouteOperationStepsList = stgRoutingDAO.getRouteOperationStepsList(stgRouting.getRouteCode(), 1L, stgRouting.getStepOrder(), 1L, 0L, stgRouting.getRoutingSequenceId(), businessUnit);
                
                Boolean newRecord = !(gRouting.getGRouteCodePk() > 0L);

                if ("A".equals(gRouting.getRStatus())) {
                    /** transType -
                     A=Add
                     U=Update - If the record does not exist, then it will act as an "A" (add).
                     D=Delete
                     */
                    if ("A".equals(stgRouting.getTransType()) && "ROUTE".equals(stgRouting.getTypeRecord())) {
                        continue;
                    }
                    else if ("D".equals(stgRouting.getTransType()) && !newRecord && "ROUTE".equals(stgRouting.getTypeRecord()) ) {
                        gRouting.setRStatus("I");
                        processRO = false;
                    }
                    else if ("D".equals(stgRouting.getTransType()) && "OPER".equals(stgRouting.getTypeRecord())) {
                        // Delete RO -> Insert to RC
                        processRC = false;
                        deleteRO = true;
                    }
                    
                    if (processRC) {
                        String[] nullPropertyNames = getNullPropertyNames(stgRouting);
                        if (newRecord) {
                            gRouting.setRouteRev(1L);
                            gRouting.setWorkOrder("N/A");
                            gRouting.setRouteNumber(1L);
                        }
                        else{
                            String[] defaultProperties = {"routeRev", "workOrder", "routeNumber"};
                            propertiesToSkip = Stream.concat(Arrays.stream(nullPropertyNames), Arrays.stream(defaultProperties))
                                    .toArray(String[]::new);
                        }

                        /*
                            Update G_ROUTE_CODE only if
                                ROUTE_DESC, MRP_ROUTE_REV, ALTERNATE
                            are changed
                        */
                        if ( !stgRouting.getRouteDesc().equals(gRouting.getRouteDesc()) ||
                                    1L != gRouting.getRouteNumber() ||
                                    !stgRouting.getAlternate().equals(gRouting.getAlternate()) ) {
                            copyProperties(stgRouting, gRouting, propertiesToSkip);
                            
                            Boolean saveResult = gRouteCodeDAO.saveOrUpdateRouteCode(gRouting, newRecord);

                            stgRouting.setrStatus(saveResult ? "C" : "E");
                            stgRoutingDAO.saveRouting(stgRouting, false, logId, agentInfo);
                        }
                    }
                        
                    if (processRO) {
                        for (GRouteOperationSteps op: gRouteOperationStepsList) {
                            List<String> businessUnitList = new ArrayList<>();
                            businessUnitList.add(businessUnit);
                            if ( stgRouting.getStepOrderDesc().equals(op.getStepOrderDesc()) || 
                                    stgRouting.getOperationCode().equals(op.getOperationCode()) ||
                                    stgRouting.getDeptCode().equals(op.getDeptCode()) ) {
                                continue;
                            }
                            GOperation gOperation = gOperationDAO.getOperation(op.getOperationCode(), businessUnitList, "A");
                            if (gOperation.getGOperationPk() > 0L ) {
                                op.setLaunchExternalType(gOperation.getLaunchExternalType());
                                op.setOpcodeRevision(gOperation.getRevision());
                                op.setReworkStep(gOperation.getReworkStep());
                                op.setOpControlInspection(gOperation.getOpControlInspection());
                                op.setOpControlManufacturing(gOperation.getOpControlManufacturing());
                                op.setOpControlOsp(gOperation.getOpControlOsp());
                            } else {
                                op.setLaunchExternalType("N");
                                op.setOpcodeRevision(1L);
                                op.setReworkStep("F");
                                op.setOpControlInspection("F");
                                op.setOpControlManufacturing("F");
                                op.setOpControlOsp("F");
                            }
                            gOperationDAO.saveOrUpdateOperationCode(gOperation, true);
                        }
                    }
                    if (deleteRO) {
                        // inactive RC with max rev
                        gRouting.setRStatus("I");
                        gRouteCodeDAO.saveOrUpdateRouteCode(gRouting, false);
                        
                        // insert new RC record with max rev + 1
                        gRouting.setRouteRev(gRouting.getRouteRev()+ 1);
                        gRouting.setRStatus("A");
                        
                        Boolean saveResult = gRouteCodeDAO.saveOrUpdateRouteCode(gRouting, true);
                        
                        stgRouting.setrStatus(saveResult ? "C" : "E");
                        stgRoutingDAO.saveRouting(stgRouting, false, logId, agentInfo);
                    }
                }
            }
            // Operations
            List<StgOperation> stgOperationList = stgOperationDAO.getOperationList(businessUnit);
            for (StgOperation stgOperation : stgOperationList) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Operation record: " + stgOperation.getOperationId());
                GOperation gOperation = stgOperationDAO.getGOperation( stgOperation.getOperationCode(), businessUnit);
                Boolean newRecord = !(gOperation.getGOperationPk() > 0L);
                if ("A".equals(gOperation.getRStatus())) {
                    if ("D".equals(stgOperation.getTransType()) && !newRecord) {
                        gOperation.setRStatus("I");
                    }

                    String[] nullPropertyNames = getNullPropertyNames(stgOperation);
                    if (newRecord) {
                        // SET DEFAULTS FOR "G_OPERATION" TABLE
                        gOperation.setRouteCode("");
                        gOperation.setDefectPopupSn(0L);
                        gOperation.setAppliesToIp("T");
                        gOperation.setAppliesToRouting("T");
                        gOperation.setAppliesToNc("T");
                        gOperation.setAppliesToSpc("T");
                        gOperation.setSnPopupType("No Pop Up");
                        gOperation.setAttachmentGrpTemplate(0L);
                        gOperation.setUseAsDevhistRec("T");
                        gOperation.setPreventIfPriorIncomplete("F");
                        gOperation.setPassFail("T");
                        gOperation.setWarnOfOpenNc("F");
                        gOperation.setAllowProWOpennc("F");
                        gOperation.setAllowModsByUsr("F");
                        gOperation.setReqToolUsage("F");
                        gOperation.setMinToolsRequired(0L);
                        gOperation.setLimitConfigAccess("F");
                        gOperation.setLaunchExternalType("N");
                        gOperation.setOpControlFromHost("T");
                        gOperation.setOpControlInspection("F");
                        gOperation.setOpControlManufacturing("F");
                        gOperation.setOpControlOsp("F");
                        gOperation.setRevision(0L);
                        gOperation.setReworkStep("F");
                    }
                    else {
                        String[] defaultProperties = {"setRouteCode","setDefectPopupSn","setAppliesToIp","setAppliesToRouting",
                            "setAppliesToNc","setAppliesToSpc","setSnPopupType","setAttachmentGrpTemplate","setUseAsDevhistRec",
                            "setPreventIfPriorIncomplete","setPassFail","setWarnOfOpenNc","setAllowProWOpennc","setAllowModsByUsr",
                            "setReqToolUsage","setMinToolsRequired","setLimitConfigAccess","setLaunchExternalType","setOpControlFromHost",
                            "setOpControlInspection","setOpControlManufacturing","setOpControlOsp","setRevision","setReworkStep"};
                        propertiesToSkip = Stream.concat(Arrays.stream(nullPropertyNames), Arrays.stream(defaultProperties))
                                .toArray(String[]::new);
                    }

                    copyProperties(stgOperation, gOperation, propertiesToSkip);

                    Boolean saveResult = gOperationDAO.saveOrUpdateOperationCode(gOperation, newRecord);
                    
                    stgOperation.setrStatus(saveResult ? "C" : "E");
                    stgOperationDAO.saveOperation(stgOperation, false, logId, agentInfo);
                }
            }

        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaDAO.processAgentRouting Exception: " + e.getMessage());
        }
        return response;
    }
}
