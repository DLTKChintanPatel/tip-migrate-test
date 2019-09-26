// LINT_TAG 8A489970854106DE71D779E2361D2E6783065E6BBAC4B6F859EAC2948FB7423
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkOrdersPickList;
import com.tiptech.tipqadatamodel.domain.StgWoPickList;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.io.IOException;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "StgWoPickListDAO")
@Transactional
public class StgWoPickListDAO {
    final static Logger logger = LogManager.getLogger(StgWorkOrderDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;
    
    public List<StgWoPickList> getWoPickList(String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgWoPickList.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        String statusValues[] = {"A", "P", "I"};
        cr.add(Restrictions.in("rStatus", statusValues));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgWoPickList> response = (List<StgWoPickList>) cr.list();
        return response;
    }
    
    public Boolean saveWoPickList(StgWoPickList stgWoPickList, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        stgWoPickList.setQtyRequired(trimValue(stgWoPickList.getQtyRequired()));

        try {
            validateWoPickList(stgWoPickList, logId, agentInfo, logs);
            if (stgWoPickList.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(stgWoPickList);
                }
                else{
                    session.update(stgWoPickList);
                }

                tx.commit();
                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved work order Pick List : " + stgWoPickList.getWorkOrder(), logs);
            }
            response = true;
        } 
        catch (Exception e) {
            stgWoPickList.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Saved work order Pick List : " + stgWoPickList.getWorkOrder() + "; Exception: " + e.getMessage(), logs);
            if (tx != null) {
                tx.rollback();
            }
        } finally {
            session.close();
        }
        return response;
    }
    
    public List<GWorkOrdersPickList> getGWoPickList(String workOrder, String llComponentBomConfigId, String hostOrganization, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GWorkOrdersPickList.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("workOrder", workOrder));
        cr.add(Restrictions.eq("llComponentBomConfigId", llComponentBomConfigId));
        cr.add(Restrictions.eq("hostOrganization", hostOrganization));
        cr.add(Restrictions.eq("RStatus", "A"));

        List<GWorkOrdersPickList> gWoPickList = (List<GWorkOrdersPickList>) cr.list();
        return gWoPickList;
    }
    
    public GWorkOrdersPickList getGWoPickList(String workOrder, String llComponentBomConfigId, String hostOrganization, String batchLotCode, String serialNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GWorkOrdersPickList.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("workOrder", workOrder));
        cr.add(Restrictions.eq("llComponentBomConfigId", llComponentBomConfigId));
        cr.add(Restrictions.eq("hostOrganization", hostOrganization));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        if (!Objects.isNull(batchLotCode)) {
            cr.add(Restrictions.eq("batchLotCode", batchLotCode));
        }
        if (!Objects.isNull(serialNumber)) {
            cr.add(Restrictions.eq("serialNumber", serialNumber));
        }
        
        cr.addOrder(Order.desc("picklistSeqNo"));
        cr.setMaxResults(1);

        GWorkOrdersPickList gWoPickList = (GWorkOrdersPickList) cr.uniqueResult();
        if (Objects.isNull(gWoPickList)) {
            gWoPickList = new GWorkOrdersPickList();
            gWoPickList.setWorkOrder(workOrder);
            gWoPickList.setBusinessUnit(businessUnit);
            gWoPickList.setHostOrganization(hostOrganization);
            gWoPickList.setLlComponentBomConfigId(llComponentBomConfigId);
            gWoPickList.setBatchLotCode(batchLotCode);
            gWoPickList.setSerialNumber(serialNumber);
            //defaults for new record
            gWoPickList.setRStatus("A");
        }
        return gWoPickList;
    }
    
    public GWorkOrdersPickList getGWoPickList(String workOrder, long picklistSeqNo, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GWorkOrdersPickList.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("workOrder", workOrder));
        BigDecimal seqNo = new BigDecimal(picklistSeqNo);
        cr.add(Restrictions.eq("picklistSeqNo", seqNo));
        cr.add(Restrictions.eq("RStatus", "A"));

        GWorkOrdersPickList gWoPickList = (GWorkOrdersPickList) cr.uniqueResult();
        if (Objects.isNull(gWoPickList)) {
            gWoPickList = new GWorkOrdersPickList();
            gWoPickList.setWorkOrder(workOrder);
            gWoPickList.setBusinessUnit(businessUnit);
            gWoPickList.setPicklistSeqNo(new BigDecimal(picklistSeqNo));
            //defaults for new record
            gWoPickList.setRStatus("A");
        }
        return gWoPickList;
    }

    public GWorkOrdersPickList getGWoPickListWithMaxSeqNo(String workOrder, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GWorkOrdersPickList.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("workOrder", workOrder));
        cr.add(Restrictions.eq("RStatus", "A"));

        cr.addOrder(Order.desc("picklistSeqNo"));
        cr.setMaxResults(1);

        GWorkOrdersPickList gWoPickList = (GWorkOrdersPickList) cr.uniqueResult();
        if (Objects.isNull(gWoPickList)) {
            gWoPickList = new GWorkOrdersPickList();
            gWoPickList.setWorkOrder(workOrder);
            gWoPickList.setBusinessUnit(businessUnit);
            //defaults for new record
            gWoPickList.setRStatus("A");
        }
        return gWoPickList;
    }
    
    public Object[] getSerializedHeatCode(String partNumber, String serialNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select DISTINCT T.HEAT_CODE, T.DATE_TRANSACT ");
        sql.append("from RI_TRANSACT T ");
 	sql.append("where T.BUSINESS_UNIT = :businessUnit ");
	sql.append("    and T.PART_NUMBER = :partNumber ");
        sql.append("    and T.BEGINNING_SN = :serialNumber ");
	sql.append("    and (T.HEAT_CODE IS NOT NULL) ");
	sql.append("    and T.DATE_TRANSACT = ");
        sql.append("        (select MAX(A.DATE_TRANSACT) from RI_TRANSACT A ");
	sql.append("        where A.BUSINESS_UNIT = T.BUSINESS_UNIT ");
        sql.append("        and A.PART_NUMBER = T.PART_NUMBER and A.BEGINNING_SN = T.BEGINNING_SN) ");
        
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("partNumber", partNumber);
        query.setParameter("serialNumber", serialNumber);
        
        Object[] woPickList = (Object[]) query.uniqueResult();
        return woPickList;
    }
    
    public List<Object[]> getLotControlledHeatCode(String partNumber, String batchLotCode, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select DISTINCT T.HEAT_CODE ");
        sql.append("from RI_TRANSACT T ");
 	sql.append("where T.BUSINESS_UNIT = :businessUnit ");
	sql.append("    and T.PART_NUMBER = :partNumber ");
	sql.append("    and (T.HEAT_CODE IS NOT NULL) ");
	sql.append("    and T.RECEIVER_NUM = :batchLotCode ");
        
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("partNumber", partNumber);
        query.setParameter("batchLotCode", batchLotCode);
        
        List<Object[]> woPickList = (List<Object[]>) query.list();
        return woPickList;
    }
    
    public Boolean saveGWoPickList(GWorkOrdersPickList gWoPickList, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if (isNewRecord) {
                session.save(gWoPickList);
            }
            else{
                session.update(gWoPickList);
            }

            tx.commit();
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Saved work order: " + gWoPickList.getWorkOrder(), logs);
            
            response = true;
        } 
        catch (Exception e) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Work order: " + gWoPickList.getWorkOrder()+ "; Exception: " + e.getMessage(), logs);
            if (tx != null) {
                tx.rollback();
            }
            throw  e;
        } finally {
            session.close();
        }
        return response;
    }

    public List<GWorkOrdersPickList> getGWoPickLists(String workOrder, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GWorkOrdersPickList.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("workOrder", workOrder));
        cr.add(Restrictions.eq("rStatus","A"));
        return cr.list();
    }

    private Long trimValue(Long value) {
        String stringValue = String.valueOf(value);
        if(stringValue.length() <= 9) {
            return value;
        }
        return Long.parseLong(stringValue.substring(0,8));
    }

    public BigDecimal getPickListSequenceNo(String workOrder, String hostOrganization, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GWorkOrdersPickList.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("workOrder", workOrder));
        cr.add(Restrictions.eq("hostOrganization", hostOrganization));
        cr.addOrder(Order.desc("picklistSeqNo"));
        cr.setMaxResults(1);
        List<GWorkOrdersPickList> queryList = cr.list();
        if(queryList == null || queryList.size() == 0) {
            return BigDecimal.ONE;
        } else {
            return queryList.get(0).getPicklistSeqNo().add(BigDecimal.ONE);
        }
    }
    
    
    private void validateWoPickList(StgWoPickList stgWoPickList, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentDBDate();
        stgWoPickList.setWorkOrder(stgWoPickList.validate("WORK_ORDER", stgWoPickList.getWorkOrder(), 50, true, logId, agentInfo, agentLog, currentTime, logs));
        stgWoPickList.setBusinessUnit(stgWoPickList.validate("BUSINESS_UNIT", stgWoPickList.getBusinessUnit(), 3, true, logId, agentInfo, agentLog, currentTime, logs));
        stgWoPickList.setrStatus(stgWoPickList.validate("R_STATUS", stgWoPickList.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgWoPickList.setTransType(stgWoPickList.validate("TRANS_TYPE", stgWoPickList.getTransType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgWoPickList.setComponent(stgWoPickList.validate("COMPONENT", stgWoPickList.getComponent(), 50, true, logId, agentInfo, agentLog, currentTime, logs));
        stgWoPickList.setComponentDesc(stgWoPickList.validate("COMPONENT_DESC", stgWoPickList.getComponentDesc(), 75, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWoPickList.setComponentRev(stgWoPickList.validate("COMPONENT_REV", stgWoPickList.getComponentRev(), 10, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWoPickList.setWarehouse(stgWoPickList.validate("WAREHOUSE", stgWoPickList.getWarehouse(), 8, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWoPickList.setOperation(stgWoPickList.validate("OPERATION", stgWoPickList.getOperation(), 15, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWoPickList.setFloorStockCode(stgWoPickList.validate("FLOOR_STOCK_CODE", stgWoPickList.getFloorStockCode(), 1, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWoPickList.setStockLocation(stgWoPickList.validate("STOCK_LOCATION", stgWoPickList.getStockLocation(), 7, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWoPickList.setBatchLotCode(stgWoPickList.validate("BATCH_LOT_CODE", stgWoPickList.getBatchLotCode(), 50, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWoPickList.setDateCode(stgWoPickList.validate("DATE_CODE", stgWoPickList.getDateCode(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWoPickList.setReceiverNumber(stgWoPickList.validate("RECEIVER_NUMBER", stgWoPickList.getReceiverNumber(), 50, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWoPickList.setSerialNumber(stgWoPickList.validate("SERIAL_NUMBER", stgWoPickList.getSerialNumber(), 40, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWoPickList.setHeatCode(stgWoPickList.validate("HEAT_CODE", stgWoPickList.getHeatCode(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWoPickList.setLowerWorkOrder(stgWoPickList.validate("LOWER_WORK_ORDER", stgWoPickList.getLowerWorkOrder(), 50, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWoPickList.setLlComponentBomConfigId(stgWoPickList.validate("LL_COMPONENT_BOM_CONFIG_ID", stgWoPickList.getLlComponentBomConfigId(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWoPickList.setHostMrpType(stgWoPickList.validate("HOST_MRP_TYPE", stgWoPickList.getHostMrpType(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWoPickList.setHostOrganization(stgWoPickList.validate("HOST_ORGANIZATION", stgWoPickList.getHostOrganization(), 10, false, logId, agentInfo, agentLog, currentTime, logs));
    }
}
