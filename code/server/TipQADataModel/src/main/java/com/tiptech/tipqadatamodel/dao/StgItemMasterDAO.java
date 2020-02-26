// LINT_TAG 2B95D6E078E39B9826B5C368BCFDAF0FA092AD8E597052DAA34D9E878133EBFD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.StgItemMaster;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.SQLException;
import java.util.Date;
import java.util.List;
import java.util.Objects;

/**
 *
 * @author mob
 */
@Repository(value = "StgItemMasterDAO")
@Transactional
public class StgItemMasterDAO {
    
    final static Logger logger = LogManager.getLogger(StgItemMasterDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;
    
    public List<StgItemMaster> getItemMasters(String businessUnit){

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgItemMaster.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgItemMaster> response = (List<StgItemMaster>) cr.list();
        return response;
    }

    public Boolean saveItemMaster(StgItemMaster itemMaster, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        
        
        Session session = sessionFactory.openSession();
        try {
            validateItemMaster(itemMaster, logId, agentInfo, logs);
            if (itemMaster.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(itemMaster);
                }
                else{
                    session.update(itemMaster);
                }

                tx.commit();
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved itemMaster: " + itemMaster.getPartNumber(), logs);
            }
            response = true;
        } 
        catch (Exception e) {
            itemMaster.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved itemMaster: " + itemMaster.getPartNumber() + "; Exception: " + e.getMessage(), logs);
            if (tx != null) {
                tx.rollback();
            }
            logger.error("StgItemMasterDAO.saveItemMaster Exception : ", e);
            session.close();
            throw e;
        } finally {
            session.close();
        }
        
        return response;
    }

    private void validateItemMaster(StgItemMaster itemMaster, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentDBDate();
        itemMaster.setPartNumber(itemMaster.validate("PART_NUMBER", itemMaster.getPartNumber(), 50, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setPartDesc(itemMaster.validate("PART_DESC", itemMaster.getPartDesc(), 240, false, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setCommRefNum(itemMaster.validate("COMM_REF_NUM", itemMaster.getCommRefNum(), 81, false, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setPartDesc2(itemMaster.validate("PART_DESC2", itemMaster.getPartDesc2(), 240, false, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setrStatus(itemMaster.validate("R_STATUS", itemMaster.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setClassCode(itemMaster.validate("CLASS_CODE", itemMaster.getClassCode(), 6, false, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setInvCode(itemMaster.validate("INV_CODE", itemMaster.getInvCode(), 30, false, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setPartBuyer(itemMaster.validate("PART_BUYER", itemMaster.getPartBuyer(), 12, false, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setPartPlanner(itemMaster.validate("PART_PLANNER", itemMaster.getPartPlanner(), 12, false, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setProdGroup(itemMaster.validate("PROD_GROUP", itemMaster.getProdGroup(), 16, false, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setPatternNumber(itemMaster.validate("PATTERN_NUMBER", itemMaster.getPatternNumber(), 40, false, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setPartGroup(itemMaster.validate("PART_GROUP", itemMaster.getPartGroup(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setFactoryCode(itemMaster.validate("FACTORY_CODE", itemMaster.getFactoryCode(), 10, false, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setPartRevision(itemMaster.validate("PART_REVISION", itemMaster.getPartRevision(), 10, false, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setBusinessUnit(itemMaster.validate("BUSINESS_UNIT", itemMaster.getBusinessUnit(), 3, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setTraceBySerialNumber(itemMaster.validate("TRACE_BY_SERIAL_NUMBER", itemMaster.getTraceBySerialNumber(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setTraceByLotCode(itemMaster.validate("TRACE_BY_LOT_CODE", itemMaster.getTraceByLotCode(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setTraceByDateCode(itemMaster.validate("TRACE_BY_DATE_CODE", itemMaster.getTraceByDateCode(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setTraceByReceiverNumber(itemMaster.validate("TRACE_BY_RECEIVER_NUMBER", itemMaster.getTraceByReceiverNumber(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setUnitOfMeasure(itemMaster.validate("UNIT_OF_MEASURE", itemMaster.getUnitOfMeasure(), 4, false, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setModelNumber(itemMaster.validate("MODEL_NUMBER", itemMaster.getModelNumber(), 50, false, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setItemMake(itemMaster.validate("ITEM_MAKE", itemMaster.getItemMake(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setItemBuy(itemMaster.validate("ITEM_BUY", itemMaster.getItemBuy(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setInspRequired(itemMaster.validate("INSP_REQUIRED", itemMaster.getInspRequired(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setRiPlanningRequired(itemMaster.validate("RI_PLANNING_REQUIRED", itemMaster.getRiPlanningRequired(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setDesignAuthority(itemMaster.validate("DESIGN_AUTHORITY", itemMaster.getDesignAuthority(), 10, false, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setTraceByHeatCode(itemMaster.validate("TRACE_BY_HEAT_CODE", itemMaster.getTraceByHeatCode(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setTraceByTraceCode(itemMaster.validate("TRACE_BY_TRACE_CODE", itemMaster.getTraceByTraceCode(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setAutoGenSerialNumber(itemMaster.validate("AUTO_GEN_SERIAL_NUMBER", itemMaster.getAutoGenSerialNumber(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setStartingSerialNumber(itemMaster.validate("STARTING_SERIAL_NUMBER", itemMaster.getStartingSerialNumber(), 40, false, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setLastSerialNumberUsed(itemMaster.validate("LAST_SERIAL_NUMBER_USED", itemMaster.getLastSerialNumberUsed(), 40, false, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setPartFamily(itemMaster.validate("PART_FAMILY", itemMaster.getPartFamily(), 50, false, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setPartCriticalityCode(itemMaster.validate("PART_CRITICALITY_CODE", itemMaster.getPartCriticalityCode(), 15, false, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setItemCfeGfe(itemMaster.validate("ITEM_CFE_GFE", itemMaster.getItemCfeGfe(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setProprietary(itemMaster.validate("PROPRIETARY", itemMaster.getProprietary(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setCountryCode(itemMaster.validate("COUNTRY_CODE", itemMaster.getCountryCode(), 3, false, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setTraceByUid(itemMaster.validate("TRACE_BY_UID", itemMaster.getTraceByUid(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setDrawingNumber(itemMaster.validate("DRAWING_NUMBER", itemMaster.getDrawingNumber(), 30, false, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setTraceByWorkOrder(itemMaster.validate("TRACE_BY_WORK_ORDER", itemMaster.getTraceByWorkOrder(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setConfigurationRequired(itemMaster.validate("CONFIGURATION_REQUIRED", itemMaster.getConfigurationRequired(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setPrvntWoCloseOpenIp(itemMaster.validate("PRVNT_WO_CLOSE_OPEN_IP", itemMaster.getPrvntWoCloseOpenIp(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setPrvntWoCloseOpenNc(itemMaster.validate("PRVNT_WO_CLOSE_OPEN_NC", itemMaster.getPrvntWoCloseOpenNc(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setPrvntWoCloseMissingConfig(itemMaster.validate("PRVNT_WO_CLOSE_MISSING_CONFIG", itemMaster.getPrvntWoCloseMissingConfig(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setPrvntWoCloseIncompConfig(itemMaster.validate("PRVNT_WO_CLOSE_INCOMP_CONFIG", itemMaster.getPrvntWoCloseIncompConfig(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setPrvntWoCloseDeviceConfig(itemMaster.validate("PRVNT_WO_CLOSE_DEVICE_CONFIG", itemMaster.getPrvntWoCloseDeviceConfig(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setPrvntWoCloseRoutedQty(itemMaster.validate("PRVNT_WO_CLOSE_ROUTED_QTY", itemMaster.getPrvntWoCloseRoutedQty(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setEndingSerialNumber(itemMaster.validate("ENDING_SERIAL_NUMBER", itemMaster.getEndingSerialNumber(), 40, false, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setTraceByShelfLife(itemMaster.validate("TRACE_BY_SHELF_LIFE", itemMaster.getTraceByShelfLife(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setTimeControlledItem(itemMaster.validate("TIME_CONTROLLED_ITEM", itemMaster.getTimeControlledItem(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setSoftwareRequired(itemMaster.validate("SOFTWARE_REQUIRED", itemMaster.getSoftwareRequired(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setHazmatControlled(itemMaster.validate("HAZMAT_CONTROLLED", itemMaster.getHazmatControlled(), 10, false, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setMsdsNumber(itemMaster.validate("MSDS_NUMBER", itemMaster.getMsdsNumber(), 15, false, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setNationalStockNumber(itemMaster.validate("NATIONAL_STOCK_NUMBER", itemMaster.getNationalStockNumber(), 1, false, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setItemType(itemMaster.validate("ITEM_TYPE", itemMaster.getItemType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setSoftwareType(itemMaster.validate("SOFTWARE_TYPE", itemMaster.getSoftwareType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setLineReplaceableUnit(itemMaster.validate("LINE_REPLACEABLE_UNIT", itemMaster.getLineReplaceableUnit(), 2, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setMslLevel(itemMaster.validate("MSL_LEVEL", itemMaster.getMslLevel(), 10, false, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setProductSubgroup(itemMaster.validate("PRODUCT_SUBGROUP", itemMaster.getProductSubgroup(), 1, false, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setCotsItem(itemMaster.validate("COTS_ITEM", itemMaster.getCotsItem(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setExternallyManaged(itemMaster.validate("EXTERNALLY_MANAGED", itemMaster.getExternallyManaged(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setTransType(itemMaster.validate("TRANS_TYPE", itemMaster.getTransType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        itemMaster.setHostMrpType(itemMaster.validate("HOST_MRP_TYPE", itemMaster.getHostMrpType(), 20, true, logId, agentInfo, agentLog, currentTime, logs));
    }
    
    public GItemMaster getItemMaster(String businessUnit, String partNumber){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GItemMaster.class);
        cr.add(Restrictions.eq("partNumber", partNumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        GItemMaster itemMaster = (GItemMaster) cr.uniqueResult();
        if (Objects.isNull(itemMaster)) {
            itemMaster = new GItemMaster();
            itemMaster.setPartNumber(partNumber);
            itemMaster.setBusinessUnit(businessUnit);

            //defaults for new record
            itemMaster.setRStatus("A");
        }
        return itemMaster;
    }
    
    public List<GItemMaster> getItemMasterListFromAllCBUByPn(List<String> businessUnitList, String partNumber) {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GItemMaster.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("partNumber", partNumber));
        
        return (List<GItemMaster>)  cr.list();
    }
}
