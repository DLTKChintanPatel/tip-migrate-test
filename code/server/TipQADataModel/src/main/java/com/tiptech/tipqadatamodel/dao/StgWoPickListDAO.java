// LINT_TAG B2CD8E7BC07F41C7E042D86F977391848842D0085CD9D5F8C3E283F1EB9D75B2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkOrdersPickList;
import com.tiptech.tipqadatamodel.domain.SnLowerLevel;
import com.tiptech.tipqadatamodel.domain.StgWoPickList;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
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

import java.io.IOException;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.Date;
import java.util.List;
import java.util.Objects;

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
        String statusValues[] = {"P", "I", "A"};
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
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved work order Pick List : " + stgWoPickList.getWorkOrder(), logs);
            }
            response = true;
        } 
        catch (Exception e) {
            stgWoPickList.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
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
    
    public GWorkOrdersPickList getGWoPickList(StgWoPickList stgWoPickList) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GWorkOrdersPickList.class);
        cr.add(Restrictions.eq("businessUnit", stgWoPickList.getBusinessUnit()));
        cr.add(Restrictions.eq("workOrder", stgWoPickList.getWorkOrder()));
        //cr.add(Restrictions.eq("llComponentBomConfigId", stgWoPickList.getLlComponentBomConfigId()));
        //cr.add(Restrictions.eq("hostOrganization", stgWoPickList.getHostOrganization()));
        cr.add(Restrictions.eq("RStatus", "A"));

        if (!Objects.isNull(stgWoPickList.getLlComponentBomConfigId())) {
            cr.add(Restrictions.eq("llComponentBomConfigId", stgWoPickList.getLlComponentBomConfigId()));
        }
        if (!Objects.isNull(stgWoPickList.getHostOrganization())) {
            cr.add(Restrictions.eq("hostOrganization", stgWoPickList.getHostOrganization()));
        }

        if (!Objects.isNull(stgWoPickList.getBatchLotCode())) {
            cr.add(Restrictions.eq("batchLotCode", stgWoPickList.getBatchLotCode()));
        }
        if (!Objects.isNull(stgWoPickList.getSerialNumber())) {
            cr.add(Restrictions.eq("serialNumber", stgWoPickList.getSerialNumber()));
        }

        if(!Objects.isNull(stgWoPickList.getProjectId())) {
            cr.add(Restrictions.eq("projectId", stgWoPickList.getProjectId()));
        }

        if(!Objects.isNull(stgWoPickList.getTaskId())) {
            cr.add(Restrictions.eq("taskId", stgWoPickList.getTaskId()));
        }

        if(!Objects.isNull(stgWoPickList.getLocatorId())) {
            cr.add(Restrictions.eq("locatorId", stgWoPickList.getLocatorId()));
        }
        if(!Objects.isNull(stgWoPickList.getPlanningGroup())) {
            cr.add(Restrictions.eq("planningGroup", stgWoPickList.getPlanningGroup()));
        }

        if(!Objects.isNull(stgWoPickList.getComponent())) {
            cr.add(Restrictions.eq("component", stgWoPickList.getComponent()));
        }
        cr.addOrder(Order.desc("picklistSeqNo"));
        cr.setMaxResults(1);

        GWorkOrdersPickList gWoPickList = (GWorkOrdersPickList) cr.uniqueResult();
        if (Objects.isNull(gWoPickList)) {
            gWoPickList = new GWorkOrdersPickList();
            gWoPickList.setWorkOrder(stgWoPickList.getWorkOrder());
            gWoPickList.setBusinessUnit(stgWoPickList.getBusinessUnit());
            gWoPickList.setHostOrganization(stgWoPickList.getHostOrganization());
            gWoPickList.setLlComponentBomConfigId(stgWoPickList.getLlComponentBomConfigId());
            gWoPickList.setBatchLotCode(stgWoPickList.getBatchLotCode());
            gWoPickList.setSerialNumber(stgWoPickList.getSerialNumber());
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
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Saved work order: " + gWoPickList.getWorkOrder(), logs);
            
            response = true;
        } 
        catch (Exception e) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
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
//        cr.add(Restrictions.eq("RStatus","A"));
        return cr.list();
    }

    private BigDecimal trimValue(BigDecimal bigDecimalvalue) {
        Long value = bigDecimalvalue.longValue();
        String stringValue = String.valueOf(value);
        if(stringValue.length() <= 9) {
            return bigDecimalvalue;
        }
        return  BigDecimal.valueOf(Long.parseLong(stringValue.substring(0,8)));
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

    public BigDecimal getTotalQty(String serialNum, String workOrder, String component, String rStatus, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);
        if(serialNum == null || serialNum.isEmpty()) {
            sql.append("SELECT SUM(QTY_ISSUED) ");
        } else {
            sql.append("SELECT QTY_ISSUED ");
        }
        sql.append(" FROM G_WORK_ORDERS_PICK_LIST  ");
        sql.append(" WHERE WORK_ORDER = :workOrder AND COMPONENT = :component and  R_STATUS = :rStatus and BUSINESS_UNIT = :BU ");
        if(serialNum == null || serialNum.isEmpty()) {
            sql.append(" GROUP BY WORK_ORDER, COMPONENT, R_STATUS ");
        }
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("workOrder", workOrder);
        query.setParameter("component", component);
        query.setParameter("rStatus", rStatus);
        query.setParameter("BU", businessUnit);
        List<BigDecimal> resultSet =  query.list();
        if(resultSet == null || resultSet.isEmpty()) {
            return null;
        }
        return  resultSet.get(0);
    }

    public BigDecimal getQtyPerLine(String workOrder, String businessUnit, String serialNum) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT QTY_ISSUED  ");
        sql.append("AS QTY_PER_LINE FROM G_WORK_ORDERS_PICK_LIST ");
        sql.append(" where WORK_ORDER = :workOrder and BUSINESS_UNIT = :businessUnit");
        sql.append(" order by WORK_ORDER, COMPONENT, DATE_MODIFIED");
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("workOrder", workOrder);
        query.setParameter("businessUnit", businessUnit);
        List<BigDecimal>  resultSet = query.list();
        if(resultSet == null || resultSet.isEmpty()){
            return null;
        }
        if(serialNum == null || serialNum.isEmpty()) {
            return  resultSet.get(0);
        }
        if(BigDecimal.ZERO.compareTo(resultSet.get(0)) == 0) {
            return  BigDecimal.ZERO;
        } else {
            return BigDecimal.ONE;
        }
    }

    public BigDecimal getRowCount(String tableName, String workOrder, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        String sql = "SELECT COUNT(*) FROM "+ tableName+ " WHERE WORK_ORDER = :workOrder AND BUSINESS_UNIT = :businessUnit";
        SQLQuery query = session.createSQLQuery(sql);
        query.setParameter("workOrder", workOrder);
        query.setParameter("businessUnit", businessUnit);
        BigDecimal rowCount ;
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            rowCount = (BigDecimal) query.uniqueResult();
        } else {
            Integer totalRow =  (Integer) query.uniqueResult();
            rowCount = BigDecimal.valueOf(totalRow);
        }
        return  rowCount;
    }

    /*
            FOR LOWER LL_COMPONENT_BOM_CONFIG_ID, LL_QUANTITY, LL_REF_DESIGNATOR , LL_ULSN, TOTAL_QUANTITY
            FOR UPPER  lower + ULSN, UL_SERIAL_NUMBER, UC_UL_PART_NUMBER
     */

    public List<Object []> getConfigurations(String workOrder, String businessUnit, boolean isLower) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT ");
        if(isLower) {
            sql.append(" LL_COMPONENT_BOM_CONFIG_ID, " +
                    "LL_QUANTITY, " +
                    "LL_REF_DESIGNATOR , " +
                    "LL_ULSN, " +
                    "SN_LOWER_LEVEL.TOTAL_QUANTITY , " +
                    "SN_LOWER_LEVEL.LL_PART_NUMBER, " +
                    "SN_LOWER_LEVEL.LL_SERIAL_NUMBER, " +
                    "SN_LOWER_LEVEL.LOT_CODE , " +
                    "SN_LOWER_LEVEL.HEAT_CODE , " +
                    "SN_LOWER_LEVEL.WHO_MODIFIED , " +
                    "SN_LOWER_LEVEL.DATE_MODIFIED," +
                    "SN_LOWER_LEVEL.LLSN, " +
                    "SN_LOWER_LEVEL.UL_REV");
        }
        sql.append(" ULSN, UL_SERIAL_NUMBER, UL_PART_NUMBER, SN_UPPER_LEVEL.UL_REV, UL_QUANTITY, SN_UPPER_LEVEL.UL_REV oldUlRev");
        sql.append(" FROM SN_UPPER_LEVEL, G_ITEM_MASTER, G_OPERATION ");
        if(isLower) {
            sql.append(" , SN_LOWER_LEVEL ");
        }
        sql.append("WHERE SN_UPPER_LEVEL.UL_PART_NUMBER = G_ITEM_MASTER.PART_NUMBER and G_ITEM_MASTER.BUSINESS_UNIT = SN_UPPER_LEVEL.BUSINESS_UNIT ");
        sql.append("AND SN_UPPER_LEVEL.UL_OPERATION = G_OPERATION.OPERATION_CODE and G_OPERATION.BUSINESS_UNIT = SN_UPPER_LEVEL.BUSINESS_UNIT ");

        if(isLower) {
            sql.append(" AND SN_LOWER_LEVEL.LL_ULSN = SN_UPPER_LEVEL.ULSN AND SN_LOWER_LEVEL.UL_REV = SN_UPPER_LEVEL.UL_REV ");
        }
        sql.append(" AND SN_UPPER_LEVEL.BUSINESS_UNIT = :businessUnit AND  SN_UPPER_LEVEL.WORK_ORDER = :workOrder AND SN_UPPER_LEVEL.R_STATUS = 'A' AND IS_CONFIG_COMPLETE = 'F'");
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("workOrder", workOrder);
        query.setParameter("businessUnit", businessUnit);
        return query.list();
    }

    public SnLowerLevel getSnLowerLevel(long llsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnLowerLevel.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("llsn", llsn));
        return (SnLowerLevel) cr.uniqueResult();
    }

    public void updateRStatus(String workOrder, String businessUnit) throws Exception{
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("UPDATE G_WORK_ORDERS_PICK_LIST SET R_STATUS='A' ");
        sql.append(" WHERE WORK_ORDER = :workOrder AND BUSINESS_UNIT = :bu and R_STATUS = 'P'");
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("workOrder", workOrder);
        query.setParameter("bu", businessUnit);
        query.executeUpdate();
    }

    public Integer referentialTraceabilityCount(String businessUnit, String partNumber, String batchLotCode) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select count(RECEIVER_NUM) as lotQty from RI_TRANSACT T " +
                "where T.BUSINESS_UNIT = :BU " +
                " and T.PART_NUMBER = :PN " +
                " and (T.HEAT_CODE is not null) " +
                " and T.RECEIVER_NUM = :BATCH_LOT_CODE ");

        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("BU", businessUnit);
        query.setParameter("PN", partNumber);
        query.setParameter("BATCH_LOT_CODE", batchLotCode);
       
        Integer totalRow ;
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
          BigDecimal  rowCount = (BigDecimal) query.uniqueResult();
          totalRow = rowCount.intValue();
        } else {
           totalRow =  (Integer) query.uniqueResult();
        }
        return totalRow;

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
        stgWoPickList.setHostMrpType(stgWoPickList.validate("HOST_MRP_TYPE", stgWoPickList.getHostMrpType(), 20, true, logId, agentInfo, agentLog, currentTime, logs));
        stgWoPickList.setHostOrganization(stgWoPickList.validate("HOST_ORGANIZATION", stgWoPickList.getHostOrganization(), 10, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWoPickList.setPlanningGroup(stgWoPickList.validate("PLANNING_GROUP", stgWoPickList.getPlanningGroup(), 30, false, logId, agentInfo, agentLog, currentTime, logs));
    }
}
