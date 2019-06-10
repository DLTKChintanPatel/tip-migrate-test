// LINT_TAG 645A471131EB457C58BCB2BE140FE5A5BED66C459B81DEA33BE46B6FBAFB7CFD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCommCode;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.StgCommCode;
import com.tiptech.tipqadatamodel.domain.StgItemMaster;
import com.tiptech.tipqadatamodel.domain.StgWorkOrder;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.io.IOException;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.getNullPropertyNames;

/**
 *
 * @author mob
 */
@Repository(value = "InterfaceToTipQaDAO")
@Transactional
public class InterfaceToTipQaDAO {
    
    final static Logger logger = LogManager.getLogger(InterfaceToTipQaDAO.class);

    @Autowired
    private GCommCodeDAO gCommCodeDAO;
    
    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private WorkOrderDAO workOrderDAO;

    @Autowired
    private StgCommCodeDAO stgCommCodeDAO;

    @Autowired
    private StgItemMasterDAO stgItemMasterDAO;
    
    @Autowired
    private StgWorkOrderDAO stgWorkOrderDAO;
    
    @Autowired
    private AgentLog agentLog;
    
    public Boolean processAgentCommodity(String businessUnit, AgentInfoDTO agentInfo, long logId)
            throws SQLException, IOException, Exception {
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
        }
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, 
                    "InterfaceToTipQaDAO.processAgentCommodity Exception: " + e.getMessage());
        }
        return response;
    }

    public Boolean processAgentItemMaster(String businessUnit, AgentInfoDTO agentInfo, long logId)
            throws SQLException, IOException, Exception {
        Boolean response = false;

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ItemMaster");

            List<StgItemMaster> stgItemMasters = stgItemMasterDAO.getItemMasters(businessUnit);
            for (StgItemMaster stgItemMaster : stgItemMasters) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Item Master record: " + stgItemMaster.getPartNumber());
                GItemMaster itemMaster = stgItemMasterDAO.getItemMaster(businessUnit, stgItemMaster.getPartNumber());
                Boolean newRecord = !(itemMaster.getGItemMasterPk() > 0L);
                if ("A".equals(itemMaster.getRStatus())) {
                    /* transType -
                     A=Add
                     U=Update - If the record does not exist, then it will act as an "A" (add).
                     D=Delete
                     */
                    if ("D".equals(stgItemMaster.getTransType()) && !newRecord) {
                        itemMaster.setRStatus("I");  //Inactivate the itemMaster in main table
                    }

                    if ((newRecord) || (!StringHelper.isNullorEmpty(stgItemMaster.getPartDesc()) && !(stgItemMaster.getPartDesc().equals(itemMaster.getPartDesc())))) {
                        itemMaster.setPartDesc(stgItemMaster.getPartDesc());
                    }
                    itemMaster.setHostLastImportDate(stgItemMaster.getHostLastImportDate());
                    itemMaster.setHostMrpType(stgItemMaster.getHostMrpType());
                    itemMaster.setHostOrganization(stgItemMaster.getHostOrganization());

                    copyProperties(stgItemMaster, itemMaster, getNullPropertyNames(stgItemMaster));

                    Boolean saveResult = true;

                    try {
                        itemDAO.saveOrUpdateItemMaster(itemMaster, newRecord);
                    } catch (Exception e) {
                        saveResult = false;
                    }

                    stgItemMaster.setrStatus(saveResult ? "C" : "E");
                    stgItemMasterDAO.saveItemMaster(stgItemMaster, false, logId, agentInfo);
                }
            }
            response = true;
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Commodity");
        }
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceToTipQaDAO.processAgentItemMaster Exception: " + e.getMessage());
        }
        return response;
    }

    public Boolean processAgentWorkOrder(String businessUnit, AgentInfoDTO agentInfo, long logId)
            throws SQLException, IOException, Exception {
        Boolean response = false;
        
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order");
            //OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;

            List<StgWorkOrder> stgWorkOrders = stgWorkOrderDAO.getWorkOrders(businessUnit);
            for (StgWorkOrder stgWorkOrder : stgWorkOrders) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Work Order record: " + stgWorkOrder.getStgWorkOrderSn());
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

//                    if ((newRecord) || (!StringHelper.isNullorEmpty(stgWorkOrder.get()) && !(stgWorkOrder.getCommDesc().equals(workOrder.getCommDesc())))) {
//                        workOrder.setCommDesc(stgWorkOrder.getCommDesc());
//                    }
                    
                    workOrder.setHostLastImportDate(stgWorkOrder.getHostLastImportDate());
                    workOrder.setHostMrpType(stgWorkOrder.getHostMrpType());
                    workOrder.setHostOrganization(stgWorkOrder.getHostOrganization());
                    
                    workOrder.setPartNumber(stgWorkOrder.getPartNumber());
                    workOrder.setPartRevision(stgWorkOrder.getPartRevision());
                    workOrder.setOrderQty(BigDecimal.valueOf(stgWorkOrder.getOrderQty()));
                    workOrder.setPlanner(stgWorkOrder.getPlanner());
                    workOrder.setJobdate(stgWorkOrder.getJobDate());
                    workOrder.setSchCompleteDate(stgWorkOrder.getSchCompleteDate());
                    workOrder.setProject(stgWorkOrder.getProject());
                    workOrder.setWarehouse(stgWorkOrder.getWarehouse());
                    workOrder.setWorkOrderType(stgWorkOrder.getWorkOrderType());
                    workOrder.setAcctClassCode(stgWorkOrder.getAcctClassCode());
                    workOrder.setRepairNumber(stgWorkOrder.getRepairNumber());
                    workOrder.setActualCost(BigDecimal.valueOf(stgWorkOrder.getActualCost()));
                    workOrder.setPartStdCost(BigDecimal.valueOf(stgWorkOrder.getPartStdCost()));
                    workOrder.setTotalIncurredCost(BigDecimal.valueOf(stgWorkOrder.getTotalIncurredCost()));
                    workOrder.setConfigEffDate(stgWorkOrder.getConfigEffDate());
                    workOrder.setWorkOrderStatus(stgWorkOrder.getWorkOrderStatus());
                    workOrder.setWorkSupervisor(stgWorkOrder.getWorkSupervisor());
                    workOrder.setProductGroup(stgWorkOrder.getProductGroup());
                    workOrder.setProductSubgroup(stgWorkOrder.getProductSubgroup());
                     
                    
                    //For new work order, need to update Opportunity Count in ItemMaster
//                    if ((saveResult) && (newRecord)) {
//                        stgWorkOrderDAO.updateOpportunityCount(stgWorkOrder);
//                    }
                    try {
                        workOrderDAO.saveGWorkOrders(workOrder);
                        stgWorkOrder.setrStatus("C");
                    } catch (Exception e) {
                        stgWorkOrder.setrStatus("E");
                    }
                    
                    stgWorkOrderDAO.saveWorkOrder(stgWorkOrder, false, logId, agentInfo);
//                    stgWorkOrderDAO.saveObject(stgWorkOrder);
                }
            }
            response = true;
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Orders");
        }
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, 
                    "InterfaceToTipQaDAO.processAgentWorkOrder Exception: " + e.getMessage());
        }
        return response;
    }

}
