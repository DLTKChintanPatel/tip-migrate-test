// LINT_TAG 2B269789D85999EE1B5F5AB73B67F475B393379D11F3BE9C7F3497C5AF3A75CA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GItemMasterExt;
import com.tiptech.tipqadatamodel.domain.SnBomLower;
import com.tiptech.tipqadatamodel.domain.SnBomLowerExt;
import com.tiptech.tipqadatamodel.domain.SnBomUpper;
import com.tiptech.tipqadatamodel.domain.StgBomLower;
import com.tiptech.tipqadatamodel.domain.StgBomUpper;
import com.tiptech.tipqadatamodel.domain.ZNextId;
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

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.io.IOException;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;

/**
 *
 * @author mob
 */
@Repository(value = "StgBomDAO")
@Transactional
public class StgBomDAO {
    
    final static Logger logger = LogManager.getLogger(StgBomDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    public List<StgBomUpper> getBomUppers(String businessUnit){

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgBomUpper.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgBomUpper> response = (List<StgBomUpper>) cr.list();
        return response;
    }

    public Boolean saveBomUpper(StgBomUpper bomUpper, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Transaction tx = null;

        Session session = sessionFactory.openSession();
        try {
            validateBomUpper(bomUpper, logId, agentInfo, logs);
            if (bomUpper.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(bomUpper);
                } else {
                    session.update(bomUpper);
                }
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved bomUpper: " + bomUpper.getUlPartNumber(), logs);

                tx.commit();
            }
            response = true;
        } catch (Exception e) {
            bomUpper.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved bomUpper: " + bomUpper.getUlPartNumber() + "; Exception: " + e.getMessage(), logs);
            if (tx != null) {
                tx.rollback();
            }
            logger.error("StgBomDAO.saveBomUpper Exception", e);
            throw e;
        } finally {
            session.close();
        }

        return response;
    }

    private void validateBomUpper(StgBomUpper bomUpper, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentDBDate();
        bomUpper.setUlPartNumber(bomUpper.validate("UL_PART_NUMBER", bomUpper.getUlPartNumber(), 50, true, logId, agentInfo, agentLog, currentTime, logs));
        bomUpper.setUlPartRev(bomUpper.validate("UL_PART_REV", bomUpper.getUlPartRev(), 6, false, logId, agentInfo, agentLog, currentTime, logs));
        bomUpper.setBusinessUnit(bomUpper.validate("BUSINESS_UNIT", bomUpper.getBusinessUnit(), 3, true, logId, agentInfo, agentLog, currentTime, logs));
        bomUpper.setrStatus(bomUpper.validate("R_STATUS", bomUpper.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        bomUpper.setTransType(bomUpper.validate("TRANS_TYPE", bomUpper.getTransType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        bomUpper.setWorkOrder(bomUpper.validate("WORK_ORDER", bomUpper.getWorkOrder(), 50, false, logId, agentInfo, agentLog, currentTime, logs));
        bomUpper.setAlternate(bomUpper.validate("ALTERNATE", bomUpper.getAlternate(), 10, false, logId, agentInfo, agentLog, currentTime, logs));
        bomUpper.setHostMrpType(bomUpper.validate("HOST_MRP_TYPE", bomUpper.getHostMrpType(), 20, true, logId, agentInfo, agentLog, currentTime, logs));
        bomUpper.setHostOrganization(bomUpper.validate("HOST_ORGANIZATION", bomUpper.getHostOrganization(), 10, false, logId, agentInfo, agentLog, currentTime, logs));

    }

    public List<StgBomLower> getBomLowers(String businessUnit, long bomUpperId){

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgBomLower.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("bomUpperId", bomUpperId));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgBomLower> response = (List<StgBomLower>) cr.list();
        return response;
    }

    public Boolean saveBomLower(StgBomLower bomLower, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            validateBomLower(bomLower, logId, agentInfo, logs);
            if (bomLower.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                if (isNewRecord) {
                    session.save(bomLower);
                }
                else{
                    session.update(bomLower);
                }
                tx.commit();
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved bomLower: " + bomLower.getLlPartNumber(), logs);
            }
            response = true;
        }
        catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            bomLower.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Error Saving bomLower: " + bomLower.getLlPartNumber() + "; Exception: " + e.getMessage(), logs);
           
            throw e;
        } finally {
            session.close();
        }

        return response;
    }

    private void validateBomLower(StgBomLower bomLower, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentDBDate();
        bomLower.setBusinessUnit(bomLower.validate("BUSINESS_UNIT", bomLower.getBusinessUnit(), 3, true, logId, agentInfo, agentLog, currentTime, logs));
        bomLower.setrStatus(bomLower.validate("R_STATUS", bomLower.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        bomLower.setTransType(bomLower.validate("TRANS_TYPE", bomLower.getTransType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        bomLower.setLlPartNumber(bomLower.validate("LL_PART_NUMBER", bomLower.getLlPartNumber(), 50, true, logId, agentInfo, agentLog, currentTime, logs));
        bomLower.setLlPartRev(bomLower.validate("LL_PART_REV", bomLower.getLlPartRev(), 6, false, logId, agentInfo, agentLog, currentTime, logs));
        bomLower.setLlCustCode(bomLower.validate("LL_CUST_CODE", bomLower.getLlCustCode(), 10, false, logId, agentInfo, agentLog, currentTime, logs));
        bomLower.setLlRefDesignator(bomLower.validate("LL_REF_DESIGNATOR", bomLower.getLlRefDesignator(), 255, false, logId, agentInfo, agentLog, currentTime, logs));
        bomLower.setTraceBySerialNumber(bomLower.validate("TRACE_BY_SERIAL_NUMBER", bomLower.getTraceBySerialNumber(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        bomLower.setTraceByLotCode(bomLower.validate("TRACE_BY_LOT_CODE", bomLower.getTraceByLotCode(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        bomLower.setTraceByDateCode(bomLower.validate("TRACE_BY_DATE_CODE", bomLower.getTraceByDateCode(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        bomLower.setTraceByReceiverNumber(bomLower.validate("TRACE_BY_RECEIVER_NUMBER", bomLower.getTraceByReceiverNumber(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        bomLower.setLlQtyType(bomLower.validate("LL_QTY_TYPE", bomLower.getLlQtyType(), 1, false, logId, agentInfo, agentLog, currentTime, logs));
        bomLower.setLlComponentFindNumber(bomLower.validate("LL_COMPONENT_FIND_NUMBER", bomLower.getLlComponentFindNumber(), 4, false, logId, agentInfo, agentLog, currentTime, logs));
        bomLower.setLlComponentType(bomLower.validate("LL_COMPONENT_TYPE", bomLower.getLlComponentType(), 1, false, logId, agentInfo, agentLog, currentTime, logs));
        bomLower.setLlComponentRelease(bomLower.validate("LL_COMPONENT_RELEASE", bomLower.getLlComponentRelease(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        bomLower.setLlComponentBomConfigId(bomLower.validate("LL_COMPONENT_BOM_CONFIG_ID", bomLower.getLlComponentBomConfigId(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        bomLower.setLlMakeBuy(bomLower.validate("LL_MAKE_BUY", bomLower.getLlMakeBuy(), 1, false, logId, agentInfo, agentLog, currentTime, logs));
        bomLower.setTraceByUid(bomLower.validate("TRACE_BY_UID", bomLower.getTraceByUid(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        bomLower.setTraceByHeatCode(bomLower.validate("TRACE_BY_HEAT_CODE", bomLower.getTraceByHeatCode(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        bomLower.setTraceByWorkOrder(bomLower.validate("TRACE_BY_WORK_ORDER", bomLower.getTraceByWorkOrder(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        bomLower.setTraceByShelfLife(bomLower.validate("TRACE_BY_SHELF_LIFE", bomLower.getTraceByShelfLife(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        bomLower.setTimeControlledItem(bomLower.validate("TIME_CONTROLLED_ITEM", bomLower.getTimeControlledItem(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        bomLower.setSoftwareRequired(bomLower.validate("SOFTWARE_REQUIRED", bomLower.getSoftwareRequired(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        bomLower.setItemType(bomLower.validate("ITEM_TYPE", bomLower.getItemType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        bomLower.setSoftwareType(bomLower.validate("SOFTWARE_TYPE", bomLower.getSoftwareType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        bomLower.setPhantomNextAssembly(bomLower.validate("PHANTOM_NEXT_ASSEMBLY", bomLower.getPhantomNextAssembly(), 50, false, logId, agentInfo, agentLog, currentTime, logs));
        bomLower.setEcpNumber(bomLower.validate("ECP_NUMBER", bomLower.getEcpNumber(), 30, false, logId, agentInfo, agentLog, currentTime, logs));
        if(bomLower.getLlQuantity() != null) {
            bomLower.setLlQuantity(bomLower.getLlQuantity().setScale(4, RoundingMode.HALF_UP));
        }
    }

    public StgBomUpper getStgBomUpper(Object[] queryResult, AgentInfoDTO agentInfo, Map<String, String> orgMap) throws SQLException {

        StgBomUpper stgBomUpper = new StgBomUpper();

        stgBomUpper.setBomConfigId(stgBomUpper.convertBigDecimalToLong(queryResult[3]));
        stgBomUpper.setWorkOrder(queryResult[4] == null ? null: queryResult[4].toString());
        String orgId = queryResult[5].toString();
        stgBomUpper.setHostOrganization(orgMap.get(orgId));
        stgBomUpper.setAlternate((String) queryResult[7]);
        stgBomUpper.setUlPartNumber((String) queryResult[8]);
        String ulPartRev = (String) queryResult[10];

        if (ulPartRev == null) {
            ulPartRev = "N/A";
        }
        stgBomUpper.setUlPartRev(ulPartRev);
        stgBomUpper.setBusinessUnit(agentInfo.getBusinessUnit());
        stgBomUpper.setAttachmentGrp(0);
        stgBomUpper.setHostLastImportDate(dateUtils.getDateTime());
        stgBomUpper.setHostMrpType(agentInfo.getMrpType());
        stgBomUpper.setrStatus("A");

        return stgBomUpper;
    }
    
    public StgBomUpper getStgWoBomUpper(Object[] queryResult, AgentInfoDTO agentInfo, Map<String, String> orgMap) throws SQLException {

        StgBomUpper stgBomUpper = new StgBomUpper();

        stgBomUpper.setBomConfigId(stgBomUpper.convertBigDecimalToLong(queryResult[4]));
        stgBomUpper.setWorkOrder(queryResult[5] == null ? null: queryResult[5].toString());
        String orgId = queryResult[3].toString();
        stgBomUpper.setHostOrganization(orgMap.get(orgId));
        stgBomUpper.setUlPartNumber((String) queryResult[6]);
        String ulPartRev = (String) queryResult[8];

        if (ulPartRev == null) {
            ulPartRev = "N/A";
        }
        stgBomUpper.setUlPartRev(ulPartRev);
        stgBomUpper.setBusinessUnit(agentInfo.getBusinessUnit());
        stgBomUpper.setAttachmentGrp(0);
        stgBomUpper.setHostLastImportDate(dateUtils.getDateTime());
        stgBomUpper.setHostMrpType(agentInfo.getMrpType());
        stgBomUpper.setrStatus("A");

        return stgBomUpper;
    }
    
    public StgBomLower getStgWoBomLower(Object[] queryResult, AgentInfoDTO agentInfo) {
        StgBomLower stgBomLower = new StgBomLower();
        BigDecimal componentConfigId = (BigDecimal) queryResult[15];
        BigDecimal llOrder = BigDecimal.ZERO;

        if (componentConfigId != null) {
            String llComponentBomConfigId = componentConfigId.toString();
            stgBomLower.setLlComponentBomConfigId(llComponentBomConfigId);

            if (llComponentBomConfigId.length()>7) {
                llComponentBomConfigId = llComponentBomConfigId.substring(0, 7) + "." + llComponentBomConfigId.substring(7, Math.min(13, llComponentBomConfigId.length()));
            }
            llOrder = new BigDecimal(llComponentBomConfigId);

        }

        stgBomLower.setBusinessUnit(agentInfo.getBusinessUnit());
        stgBomLower.setLlOrder(llOrder);
        stgBomLower.setLlPartNumber((String) queryResult[11]);
        stgBomLower.setLlPartRev((String) queryResult[12]);
        stgBomLower.setLlComponentFindNumber(queryResult[9] == null ? null: queryResult[9].toString());
        stgBomLower.setLlQuantity(queryResult[13] == null ? null: (BigDecimal) queryResult[13]);
        String llComments = (String) queryResult[19];
        stgBomLower.setLlComponentReleaseDate((Date) queryResult[17]);
        stgBomLower.setLlEffectStartDate((Date) queryResult[16]);
        stgBomLower.setLlEffectEndDate((Date) queryResult[18]);
        stgBomLower.setLlRefDesignator((String) queryResult[20]);
        stgBomLower.setLlQtyType(queryResult[21] == null ? null: queryResult[21].toString());
        stgBomLower.setAttachmentGrp(0);
        stgBomLower.setItemType("F");
        stgBomLower.setLlComponentRelease("T");
        stgBomLower.setrStatus("A");
        stgBomLower.setSoftwareRequired("F");
        stgBomLower.setSoftwareType("F");
        stgBomLower.setTimeControlledItem("F");
        stgBomLower.setTraceByDateCode("F");
        stgBomLower.setTraceByHeatCode("F");
        stgBomLower.setTraceByLotCode("F");
        stgBomLower.setTraceByReceiverNumber("F");
        stgBomLower.setTraceBySerialNumber("F");
        stgBomLower.setTraceByShelfLife("F");
        stgBomLower.setTraceByUid("F");
        stgBomLower.setTraceByWorkOrder("F");
        
        if(queryResult[10]!= null){
            Long value = ((BigDecimal)queryResult[10]).longValue();
            value = value == 1? 10:value;
            stgBomLower.setStepOrder(value);
        }


        if (llComments != null) {
            ZNextId zNextIdForMemoText = memosDAO.getNext("SN_MEMO_TEXT", agentInfo.getBusinessUnit(), "MTSN");
            long mtsn = zNextIdForMemoText.getNextId();
            mtsn = memosDAO.updateMemo("SN", llComments, agentInfo.getBusinessUnit() , mtsn);
            stgBomLower.setLlCustMtsn(mtsn);
        }

        return stgBomLower;
    }
    
    public StgBomLower getStgBomLower(Object[] queryResult, AgentInfoDTO agentInfo) {
        StgBomLower stgBomLower = new StgBomLower();
        BigDecimal componentConfigId = (BigDecimal) queryResult[11];
        BigDecimal llOrder = BigDecimal.ZERO;

        if (componentConfigId != null) {
            String llComponentBomConfigId = componentConfigId.toString();
            stgBomLower.setLlComponentBomConfigId(llComponentBomConfigId);

            if (llComponentBomConfigId.length()>7) {
                llComponentBomConfigId = llComponentBomConfigId.substring(0, 7) + "." + llComponentBomConfigId.substring(7, Math.min(13, llComponentBomConfigId.length()));
            }
            llOrder = new BigDecimal(llComponentBomConfigId);

        }

        stgBomLower.setBusinessUnit(agentInfo.getBusinessUnit());
        stgBomLower.setLlOrder(llOrder);
        stgBomLower.setLlPartNumber((String) queryResult[13]);
        stgBomLower.setLlPartRev((String) queryResult[15]);
        stgBomLower.setLlComponentFindNumber(queryResult[16] == null ? null: queryResult[16].toString());
        stgBomLower.setLlQuantity(queryResult[18] == null ? null: (BigDecimal) queryResult[18]);
        String llComments = (String) queryResult[19];
        stgBomLower.setLlComponentReleaseDate((Date) queryResult[20]);
        stgBomLower.setLlEffectStartDate((Date) queryResult[21]);
        stgBomLower.setLlEffectEndDate((Date) queryResult[22]);
        stgBomLower.setLlRefDesignator((String) queryResult[23]);
        stgBomLower.setLlQtyType(queryResult[24] == null ? null: queryResult[24].toString());
        stgBomLower.setAttachmentGrp(0);
        stgBomLower.setItemType("F");
        stgBomLower.setLlComponentRelease("T");
        stgBomLower.setrStatus("A");
        stgBomLower.setSoftwareRequired("F");
        stgBomLower.setSoftwareType("F");
        stgBomLower.setTimeControlledItem("F");
        stgBomLower.setTraceByDateCode("F");
        stgBomLower.setTraceByHeatCode("F");
        stgBomLower.setTraceByLotCode("F");
        stgBomLower.setTraceByReceiverNumber("F");
        stgBomLower.setTraceBySerialNumber("F");
        stgBomLower.setTraceByShelfLife("F");
        stgBomLower.setTraceByUid("F");
        stgBomLower.setTraceByWorkOrder("F");

        if(queryResult[17]!= null){
            Long value = ((BigDecimal)queryResult[17]).longValue();
            value = value == 1? 10:value;
            stgBomLower.setStepOrder(value);
        }
        
        if (llComments != null) {
            ZNextId zNextIdForMemoText = memosDAO.getNext("SN_MEMO_TEXT", agentInfo.getBusinessUnit(), "MTSN");
            long mtsn = zNextIdForMemoText.getNextId();
            mtsn = memosDAO.updateMemo("SN", llComments, agentInfo.getBusinessUnit() , mtsn);
            stgBomLower.setLlCustMtsn(mtsn);
        }

        return stgBomLower;
    }

    public SnBomLower setLowerBomValueFromItemMaster(SnBomLower snBomLower, GItemMaster itemMasterForBom) {

        snBomLower.setCustomerReportable(itemMasterForBom.getCustomerReportable());
        snBomLower.setLineReplaceableUnit(itemMasterForBom.getLineReplaceableUnit());
        snBomLower.setTraceBySerialNumber(itemMasterForBom.getTraceBySerialNumber());
        snBomLower.setTraceByLotCode(itemMasterForBom.getTraceByLotCode());
        snBomLower.setTraceByDateCode(itemMasterForBom.getTraceByDateCode());
        snBomLower.setTraceByReceiverNumber(itemMasterForBom.getTraceByReceiverNumber());
        snBomLower.setTraceByHeatCode(itemMasterForBom.getTraceByHeatCode());
        snBomLower.setTraceByTraceCode(itemMasterForBom.getTraceByTraceCode());
        snBomLower.setTraceByWorkOrder(itemMasterForBom.getTraceByWorkOrder());
        snBomLower.setTraceByUid(itemMasterForBom.getTraceByUid());
        snBomLower.setTraceByShelfLife(itemMasterForBom.getTraceByShelfLife());

        return snBomLower;
    }

    public Boolean saveOrUpdate(Object object){
        Boolean isSuccess = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(object);
            tx.commit();
            isSuccess = true;
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return isSuccess;
    }

    public String getKeyForLowerBomMap(SnBomUpper snBomUpper, BigDecimal previousUlRev, Long hostItemId, StgBomLower stgBomLower, SnBomLower snBomLower) {
        return  getKeyForLowerBomMap(snBomUpper, previousUlRev, hostItemId, stgBomLower, snBomLower, false);
    }

    public String getKeyForLowerBomMap(SnBomUpper snBomUpper, BigDecimal previousUlRev, Long hostItemId, StgBomLower stgBomLower, SnBomLower snBomLower, boolean needNullRefDeg) {

        String llPartNumber = null;
        String llOrder = null;
        String llRefDesignator = null;
        String llPartRev = null;

        if (stgBomLower != null) {
            llPartNumber = stgBomLower.getLlPartNumber();
            llOrder = stgBomLower.getLlOrder() == null ? null: stgBomLower.getLlOrder().toString();
            llRefDesignator = stgBomLower.getLlRefDesignator();
            llPartRev = stgBomLower.getLlPartRev();
        } else {
            llPartNumber = snBomLower.getLlPartNumber();
            llOrder = snBomLower.getLlOrder() == null ? null: snBomLower.getLlOrder().toString();
            llRefDesignator = snBomLower.getLlRefDesignator();
            llPartRev = snBomLower.getLlPnRev();
        }


        String key = snBomUpper.getBusinessUnit() + Long.toString(snBomUpper.getUlsn()) + previousUlRev +
                llPartNumber + llOrder + (needNullRefDeg ? null : llRefDesignator) + hostItemId + llPartRev;
        return key;
    }
    
    public String getKeyForCountingLowerBomMap(SnBomUpper snBomUpper, StgBomLower stgBomLower, SnBomLower snBomLower, Long hostItemId) {
        String llPartNumber = null;
        String llOrder = null;
        String llPartRev = null;

        if (stgBomLower != null) {
            llPartNumber = stgBomLower.getLlPartNumber();
            llOrder = stgBomLower.getLlOrder() == null ? null: stgBomLower.getLlOrder().toString();
            llPartRev = stgBomLower.getLlPartRev();
        } else {
            llPartNumber = snBomLower.getLlPartNumber();
            llOrder = snBomLower.getLlOrder() == null ? null: snBomLower.getLlOrder().toString();
            llPartRev = snBomLower.getLlPnRev();
        }


        String key = snBomUpper.getBusinessUnit() + snBomUpper.getUlsn() + snBomUpper.getUlRev() +
                llPartNumber + llOrder +  hostItemId + llPartRev;
        return key;
    }

    public boolean hasRefDegLowers(long ulsn, BigDecimal rev, String businessUnit, String llPartNumber, BigDecimal llOrder, Long hostItemId, String llPnRev) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SnBomLower> criteria = builder.createQuery(SnBomLower.class);
        Root<SnBomLower> root = criteria.from(SnBomLower.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("llUlsn"), ulsn));
        predicates.add(builder.equal(root.get("ulRev"), rev));
        predicates.add(builder.equal(root.get("llOrder"), llOrder));
        predicates.add(builder.equal(root.get("llPartNumber"), llPartNumber));
        predicates.add(builder.equal(root.get("llPnRev"), llPnRev));
        predicates.add(builder.isNotNull(root.get("llRefDesignator")));
        predicates.add(builder.notEqual(root.get("llRefDesignator"), "N/A"));
        if (hostItemId != null) {
            predicates.add(builder.equal(root.get("hostItemid"), hostItemId));
        }
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<SnBomLower> result = session.createQuery(criteria).getResultList();
        return !result.isEmpty();
    }

    public SnBomLowerExt setBomLowerExtFromItemMasterExt(SnBomLowerExt snBomLowerExt, String businessUnit, String llPartNumber){
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(businessUnit);
        List<String> buList = new ArrayList();
        buList.add(businessUnit);
        buList.add(gBusinessUnit.getParentBu());
        List<GItemMasterExt> itemMasterExtList = itemDAO.getItemMasterExtList(llPartNumber, buList);
        if(itemMasterExtList != null && itemMasterExtList.size() >= 1) {
            GItemMasterExt itemMasterExt = itemMasterExtList.get(0);
            snBomLowerExt.setTraceByInventoryItemNumber(itemMasterExt.getTraceByInventoryItemNumber());
        }
        return snBomLowerExt;
    }
}
