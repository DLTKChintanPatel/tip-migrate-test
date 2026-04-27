// LINT_TAG 149CA3F441DF3290CD516411DF1FE04FF086AA900F6CF9839339041C1C1FA5C3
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
import com.tiptech.tipqadatamodel.dto.ClassValidationDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.lang.annotation.Native;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import java.util.Arrays;

@Repository(value = "StgWoPickListDAO")
@Transactional
public class StgWoPickListDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(StgWorkOrderDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    public List<StgWoPickList> getWoPickList(String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        String statusValues[] = {"P", "I", "A"};
        conditions.add(new QueryCondition(ConditionType.IN, "rStatus", Arrays.asList(statusValues)));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        return queryList(StgWoPickList.class, conditions, session);
    }

    public Boolean saveWoPickList(StgWoPickList stgWoPickList, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();

        stgWoPickList.setQtyRequired(
                ((stgWoPickList.getQtyRequired() != null) ? trimValue(stgWoPickList.getQtyRequired()) : BigDecimal.ZERO));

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
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved work order Pick List : " + stgWoPickList.getWorkOrder(), logs);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + stgWoPickList, logs);
            }
            response = true;
        }
        catch (Exception e) {
            stgWoPickList.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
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
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "llComponentBomConfigId", llComponentBomConfigId));
        conditions.add(new QueryCondition(ConditionType.EQ, "hostOrganization", hostOrganization));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        return queryList(GWorkOrdersPickList.class, conditions, session);
    }

    public GWorkOrdersPickList getGWoPickList(StgWoPickList stgWoPickList) {
        Session session = sessionFactory.getCurrentSession();

//GWorkOrdersPickList.class
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", stgWoPickList.getBusinessUnit()));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", stgWoPickList.getWorkOrder()));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        if (!Objects.isNull(stgWoPickList.getLlComponentBomConfigId())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "llComponentBomConfigId", stgWoPickList.getLlComponentBomConfigId()));
        }
        if (!Objects.isNull(stgWoPickList.getHostOrganization())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "hostOrganization", stgWoPickList.getHostOrganization()));
        }

        if (!Objects.isNull(stgWoPickList.getBatchLotCode())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "batchLotCode", stgWoPickList.getBatchLotCode()));
        }
        if (!Objects.isNull(stgWoPickList.getSerialNumber())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "serialNumber", stgWoPickList.getSerialNumber()));
        }

        if(!Objects.isNull(stgWoPickList.getProjectId())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "projectId", stgWoPickList.getProjectId()));
        }

        if(!Objects.isNull(stgWoPickList.getTaskId())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "taskId", stgWoPickList.getTaskId()));
        }

        if(!Objects.isNull(stgWoPickList.getLocatorId())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "locatorId", stgWoPickList.getLocatorId()));
        }
        if(!Objects.isNull(stgWoPickList.getPlanningGroup())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "planningGroup", stgWoPickList.getPlanningGroup()));
        }

        if(!Objects.isNull(stgWoPickList.getComponent())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "component", stgWoPickList.getComponent()));
        }
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC,"picklistSeqNo"));

        List<GWorkOrdersPickList> gWorkOrdersPickListList = queryList(GWorkOrdersPickList.class, conditions, orders, session, 1);
        GWorkOrdersPickList gWoPickList = null;
        if(!gWorkOrdersPickListList.isEmpty()){
            gWoPickList = gWorkOrdersPickListList.get(0);
        }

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

    public GWorkOrdersPickList getGWoPickListByWOSenNumAndBU(String workOrder, long picklistSeqNo, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        BigDecimal seqNo = new BigDecimal(picklistSeqNo);
        conditions.add(new QueryCondition(ConditionType.EQ, "picklistSeqNo", seqNo));

        return (GWorkOrdersPickList) querySingle(session, GWorkOrdersPickList.class, conditions);
    }

    public GWorkOrdersPickList getGWoPickList(String workOrder, long picklistSeqNo, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        BigDecimal seqNo = new BigDecimal(picklistSeqNo);
        conditions.add(new QueryCondition(ConditionType.EQ, "picklistSeqNo", seqNo));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        GWorkOrdersPickList gWoPickList = (GWorkOrdersPickList) querySingle(session, GWorkOrdersPickList.class, conditions);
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

//GWorkOrdersPickList.class
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC,"picklistSeqNo"));
        List<GWorkOrdersPickList> gWorkOrdersPickLists = queryList(GWorkOrdersPickList.class, conditions, orders, session, 1);

        GWorkOrdersPickList gWoPickList  = null;
        if(!gWorkOrdersPickLists.isEmpty()){
            gWoPickList = gWorkOrdersPickLists.get(0);
        }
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

        NativeQuery query = session.createNativeQuery(sql.toString());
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

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("partNumber", partNumber);
        query.setParameter("batchLotCode", batchLotCode);

        List<Object[]> woPickList = (List<Object[]>) query.list();
        return woPickList;
    }

    public List<Object[]> getSerializedTraceability(String partNumber, String recieverNum, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sql = new StringBuilder(1024);
        sql.append("select DISTINCT T.HEAT_CODE, T.LOT_CODE, T.DATE_CODE ");
        sql.append("from RI_TRANSACT T ");
        sql.append("where T.BUSINESS_UNIT = :businessUnit ");
        sql.append("    and T.PART_NUMBER = :partNumber ");
        sql.append("    and (T.HEAT_CODE IS NOT NULL OR  T.LOT_CODE IS NOT NULL OR  T.DATE_CODE IS NOT NULL )");
        sql.append("    and T.RECEIVER_NUM = :recieverNum ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addScalar("HEAT_CODE", String.class);
        query.addScalar("LOT_CODE", String.class);
        query.addScalar("DATE_CODE", String.class);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("partNumber", partNumber);
        query.setParameter("recieverNum", recieverNum);

        List<Object[]> woPickList = (List<Object[]>) query.list();
        return woPickList;
    }


    public Boolean saveGWoPickList(GWorkOrdersPickList gWoPickList, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception{
        Boolean response = false;
        Transaction tx = null;

        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            GWorkOrdersPickList gWorkOrdersPickList = getGWoPickListByWOSenNumAndBU(gWoPickList.getWorkOrder(), gWoPickList.getPicklistSeqNo().longValue(), gWoPickList.getBusinessUnit() );
            if(gWorkOrdersPickList != null) {
                gWoPickList.setGWorkOrdersPickListPk(gWorkOrdersPickList.getGWorkOrdersPickListPk());
            }
            session.saveOrUpdate(gWoPickList);
            tx.commit();
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Saved work order: " + gWoPickList.getWorkOrder(), logs);

            response = true;
        }
        catch (Exception e) {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Work order: " + gWoPickList.getWorkOrder() +
                    "; Sequence No: " + gWoPickList.getPicklistSeqNo() +
                    "; Business Unit: " + gWoPickList.getBusinessUnit() +
                    "; Component: " + gWoPickList.getComponent() +
                    "; Component Rev: " + gWoPickList.getComponentRev() +
                    "; Operation: " + gWoPickList.getOperation() +
                    "; Warehouse: " + gWoPickList.getWarehouse() +
                    "; Receiver Number: " + gWoPickList.getReceiverNumber() +
                    "; Serial Number: " + gWoPickList.getSerialNumber() +
                    "; Batch Lot Code: " + gWoPickList.getBatchLotCode() +
                    "; Date Code: " + gWoPickList.getDateCode() +
                    "; Heat Code: " + gWoPickList.getHeatCode() +
                    "; Exception: " + e.getMessage(),
                    logs);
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
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        return queryList(GWorkOrdersPickList.class, conditions, session);
    }

    private BigDecimal trimValue(BigDecimal bigDecimalvalue) {
        BigDecimal result = bigDecimalvalue;
        if(bigDecimalvalue != null) {
            Long value = bigDecimalvalue.longValue();
            String stringValue = String.valueOf(value);
            if (stringValue.length() > 9) {
                result = BigDecimal.valueOf(Long.parseLong(stringValue.substring(0, 8)));
            }
        }
        return result;
    }

    public BigDecimal getPickListSequenceNo(String workOrder, String hostOrganization, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        if(!StringHelper.isNullorEmpty(hostOrganization)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "hostOrganization", hostOrganization));
        }
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC,"picklistSeqNo"));
        List<GWorkOrdersPickList> queryList = queryList(GWorkOrdersPickList.class, conditions, orders, session, 1);
        if(queryList == null || queryList.size() == 0) {
            return BigDecimal.ONE;
        } else {
            return queryList.get(0).getPicklistSeqNo().add(BigDecimal.ONE);
        }
    }

    public BigDecimal getTotalQty(String serialNum, String workOrder, String component, String rStatus, String businessUnit, boolean isDeltekInterface) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);
        if(serialNum == null || serialNum.isEmpty() ||
                (!serialNum.isEmpty() && isDeltekInterface)) {
            sql.append("SELECT SUM(QTY_ISSUED) ");
        } else {
            sql.append("SELECT QTY_ISSUED ");
        }
        sql.append(" FROM G_WORK_ORDERS_PICK_LIST  ");
        sql.append(" WHERE WORK_ORDER = :workOrder AND COMPONENT = :component and  R_STATUS = :rStatus and BUSINESS_UNIT = :BU ");
        if(serialNum == null || serialNum.isEmpty()) {
            sql.append(" GROUP BY WORK_ORDER, COMPONENT, R_STATUS ");
        }
        NativeQuery query = session.createNativeQuery(sql.toString());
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

    public BigDecimal getQtyPerLine(String workOrder, String businessUnit, String component, String serialNum) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT QTY_ISSUED  ");
        sql.append("AS QTY_PER_LINE FROM G_WORK_ORDERS_PICK_LIST ");
        sql.append(" where WORK_ORDER = :workOrder and BUSINESS_UNIT = :businessUnit");
        sql.append(" AND COMPONENT = :component");
        sql.append(" order by WORK_ORDER, COMPONENT, DATE_MODIFIED");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("workOrder", workOrder);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("component", component);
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
        NativeQuery query = session.createNativeQuery(sql);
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
        if(isLower) {
            sql.append(", SN_LOWER_LEVEL.ISSUED_QUANTITY ");
        }
        sql.append(" FROM SN_UPPER_LEVEL, G_ITEM_MASTER, G_OPERATION ");
        if(isLower) {
            sql.append(" , SN_LOWER_LEVEL ");
        }
        sql.append("WHERE SN_UPPER_LEVEL.UL_PART_NUMBER = G_ITEM_MASTER.PART_NUMBER and G_ITEM_MASTER.BUSINESS_UNIT = SN_UPPER_LEVEL.BUSINESS_UNIT ");
        sql.append("AND SN_UPPER_LEVEL.UL_OPERATION = G_OPERATION.OPERATION_CODE and G_OPERATION.BUSINESS_UNIT = SN_UPPER_LEVEL.BUSINESS_UNIT "
                + " AND G_OPERATION.PLAN_NUMBER = 0 AND G_OPERATION.PLAN_REVISION = 0");

        if(isLower) {
            sql.append(" AND SN_LOWER_LEVEL.LL_ULSN = SN_UPPER_LEVEL.ULSN AND SN_LOWER_LEVEL.UL_REV = SN_UPPER_LEVEL.UL_REV AND SN_LOWER_LEVEL.BUSINESS_UNIT = SN_UPPER_LEVEL.BUSINESS_UNIT ");
        }
        sql.append(" AND SN_UPPER_LEVEL.BUSINESS_UNIT = :businessUnit AND  SN_UPPER_LEVEL.WORK_ORDER = :workOrder AND SN_UPPER_LEVEL.R_STATUS = 'A' AND IS_CONFIG_COMPLETE = 'F'");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("workOrder", workOrder);
        query.setParameter("businessUnit", businessUnit);
        return query.list();
    }

    public SnLowerLevel getSnLowerLevel(long llsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "llsn", llsn));
        return (SnLowerLevel) querySingle(session, SnLowerLevel.class, conditions);
    }

    public void updateRStatus(String workOrder, String businessUnit) throws Exception{
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("UPDATE G_WORK_ORDERS_PICK_LIST SET R_STATUS='A' ");
        sql.append(" WHERE WORK_ORDER = :workOrder AND BUSINESS_UNIT = :bu and R_STATUS = 'P'");
        NativeQuery query = session.createNativeQuery(sql.toString());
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

        NativeQuery query = session.createNativeQuery(sql.toString());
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
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(stgWoPickList, logId, agentInfo, currentTime, logs);
        stgWoPickList.validateAllStringColumns(validationDto);
    }

    public List<StgWoPickList> getStgWoPickLists(String workOrder, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        return queryList(StgWoPickList.class, conditions, session);
    }
}
