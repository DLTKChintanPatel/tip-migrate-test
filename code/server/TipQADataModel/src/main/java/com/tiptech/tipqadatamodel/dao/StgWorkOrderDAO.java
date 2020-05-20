// LINT_TAG 153CD99C075B6ADA8918E3D6B25CE82C7CC7498DE02F81070FE2FE577E97D855
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.GWarehouse;
import com.tiptech.tipqadatamodel.domain.GWorkOrderType;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.IntSnTransTmp;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.StgWorkOrder;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Property;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.hibernate.transform.AliasToEntityMapResultTransformer;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.SQLException;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Objects;

@Repository(value = "StgWorkOrderDAO")
@Transactional
public class StgWorkOrderDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(StgWorkOrderDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    public GWorkOrders getWorkOrder(String businessUnit, String workOrder){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GWorkOrders.class);
        cr.add(Restrictions.eq("workOrder", workOrder));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        GWorkOrders workOrderResult = (GWorkOrders) cr.uniqueResult();   
        if (Objects.isNull(workOrderResult)) {
            workOrderResult = new GWorkOrders();
            workOrderResult.setWorkOrder(workOrder);
            workOrderResult.setBusinessUnit(businessUnit);
            
            //defaults for new record
            workOrderResult.setRStatus("A");
        }
        return workOrderResult;
    }

    public StgWorkOrder getStgWorkOrder(String businessUnit, String workOrder){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgWorkOrder.class);
        cr.add(Restrictions.eq("workOrder", workOrder));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.addOrder(Order.desc("hostLastImportDate"));
        List<StgWorkOrder> workOrderResult = cr.list();
        if(workOrderResult != null && !workOrderResult.isEmpty()) {
            return workOrderResult.get(0);
        }
        return null;
    }

    public StgWorkOrder getStgWorkOrder(String businessUnit, String workOrder, String rStatus) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgWorkOrder.class);
        cr.add(Restrictions.eq("workOrder", workOrder));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", rStatus));
        cr.addOrder(Order.desc("hostLastImportDate"));
        List<StgWorkOrder> stgWorkOrderResult = cr.list();
        if(stgWorkOrderResult != null && !stgWorkOrderResult.isEmpty()) {
            return stgWorkOrderResult.get(0);
        }
        return null;
    }
    
    public List<StgWorkOrder> getWorkOrders(String businessUnit){

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgWorkOrder.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgWorkOrder> response = (List<StgWorkOrder>) cr.list();
        return response;
    }
    
    public List<GWorkOrderType> getWorkOrderType(String type, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GWorkOrderType.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("workOrderType", type));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GWorkOrderType> response = (List<GWorkOrderType>) cr.list();
        return response;
    }
    
    public List<IntSnTransTmp> getIntSnTransForWorkOrder(String workOrder, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IntSnTransTmp.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("workOrder", workOrder));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<IntSnTransTmp> response = (List<IntSnTransTmp>) cr.list();
        return response;
    }
    
    public List<IntSnTransTmp> getOrderedIntSnTransForWorkOrder(String workOrder, String businessUnit, String rStatus){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IntSnTransTmp.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", rStatus));
        if(workOrder != null) {
            cr.add(Restrictions.eq("workOrder", workOrder));
        }
        cr.addOrder(Order.asc("opdatetime"));
        List<IntSnTransTmp> response = (List<IntSnTransTmp>) cr.list();
        return response;
    }
    
    public Map<String, Object> getWoInfoForWoProcessSn(String businessUnit, String workOrder, String serialNumber, String partNumber, String partRev) {
        Session session = sessionFactory.getCurrentSession();
        
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select JOBDATE, CONFIG_EFF_DATE, ORDER_QTY, \n");
        sql.append(" (select count(*) from SN_UPPER_LEVEL ");
        sql.append("        where BUSINESS_UNIT = :businessUnit \n");
        if(serialNumber != null){
            sql.append("            and UL_SERIAL_NUMBER = :serialNumber \n");
        }else{
            sql.append("            and UL_SERIAL_NUMBER IS NULL \n");
        }
        sql.append("            and UL_PART_NUMBER = :partNumber and WORK_ORDER = :workOrder \n");
        sql.append("            and UL_PART_REV = :partRev and (R_STATUS = 'A' or R_STATUS = 'D')) as DOES_CONFIG_EXIST, \n");
        sql.append(" (select count(ULSN) from SN_BOM_UPPER "); 
        sql.append("        where BUSINESS_UNIT = :businessUnit and UL_PART_NUMBER = :partNumber \n");
        sql.append("            and R_STATUS = 'A' and WORK_ORDER = :workOrder and UL_PART_REV = :partRev) as DOES_BOM_UPPER_EXIST, \n");
        sql.append(" (select count(distinct LL_ULSN) from SN_BOM_LOWER \n");
        sql.append("            join SN_BOM_UPPER on SN_BOM_LOWER.LL_ULSN = SN_BOM_UPPER.ULSN and SN_BOM_LOWER.UL_REV = SN_BOM_UPPER.UL_REV \n");
        sql.append("            and SN_BOM_UPPER.BUSINESS_UNIT = :businessUnit and SN_BOM_UPPER.UL_PART_NUMBER = :partNumber and SN_BOM_UPPER.R_STATUS = 'A' \n");
        sql.append("            and SN_BOM_UPPER.WORK_ORDER = :workOrder and SN_BOM_UPPER.UL_PART_REV = :partRev \n");
        sql.append("	    where SN_BOM_LOWER.BUSINESS_UNIT = :businessUnit) as DOES_BOM_LOWER_EXIST \n ");
        sql.append("from G_WORK_ORDERS \n");
        sql.append("	where WORK_ORDER = :workOrder and BUSINESS_UNIT = :businessUnit ");
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("workOrder", workOrder);
        if(serialNumber != null){
           query.setParameter("serialNumber", serialNumber);
        }        
        query.setParameter("partNumber", partNumber);
        query.setParameter("partRev", partRev);
        
        query.setResultTransformer(AliasToEntityMapResultTransformer.INSTANCE);

        try {
            Map<String, Object> woInfo = (Map<String, Object>) query.uniqueResult();
            return woInfo;
        } catch (Exception e) {
            return null;
        }
    }
    
    public Boolean saveWorkOrder(StgWorkOrder workOrder, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        logger.info("Before Session");
        Session session = sessionFactory.openSession();
        logger.info("After Session");
        try {
            logger.info("Before Validate WorkOrder");
            validateWorkOrder(workOrder, logId, agentInfo, logs);
            logger.info("After Validate WorkOrder");
            if (workOrder.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    logger.info("Before save: NewRecord" + workOrder.toString());
                    session.save(workOrder);
                    logger.info("After save: NewRecord" + workOrder.toString());
                }
                else{
                    logger.info("Before update" + workOrder.toString());
                    session.update(workOrder);
                    logger.info("After update" + workOrder.toString());
                }
                tx.commit();
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved work order: " + workOrder.getWorkOrder(), logs);
            }
            response = true;
        } 
        catch (Exception e) {
            response = false;
            workOrder.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved work order: " + workOrder.getWorkOrder() + "; Exception: " + e.getMessage(), logs);
            logger.error(e);
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        
        return response;
    }
    
    public GItemMaster getRouteInfo(String partNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GItemMaster.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("partNumber", partNumber));
        cr.add(Restrictions.eq("RStatus", "A"));

        GItemMaster gItemMaster = (GItemMaster) cr.uniqueResult();
        return gItemMaster;
    }
    
    public Long getTemplateRouteRev(String routeCodeSn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        DetachedCriteria maxRev = DetachedCriteria.forClass(GRouteCode.class);
        maxRev.setProjection(Projections.max("routeRev"));
        
        Criteria cr = session.createCriteria(GRouteCode.class);
        cr.add(Restrictions.eq("routeCode", routeCodeSn));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Property.forName("routeRev").eq(maxRev));
        
        GRouteCode routeCode = (GRouteCode) cr.uniqueResult();
        
        if (Objects.isNull(routeCode)) {
            return null;
        } else {
            return (Long) routeCode.getRouteRev();
        }
    }

    public Boolean checkIfExistsWarehouse(List<String> businessUnitList, String warehouseId) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GWarehouse.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("warehouse", warehouseId));

        List<GWarehouse> warehouse = (List<GWarehouse>) cr.list();

        if (!warehouse.isEmpty()) {
            return true;
        } else {
            return false;
        }
    }


    public Boolean checkIfExistsWarehouse(List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GWarehouse.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("reqBaanAutomation", "F"));
        cr.add(Restrictions.eq("autoCompleteReceiver", "F"));
        cr.add(Restrictions.eq("costpointLeftpadRisn", "F"));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        List<GWarehouse> warehouse = (List<GWarehouse>) cr.list();
        
        if (!warehouse.isEmpty()) {
            return true;
        } else {
            return false;
        }
    }
    
    public SnSetup getSnSetup(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        DetachedCriteria maxSetupSn = DetachedCriteria.forClass(SnSetup.class);
        maxSetupSn.setProjection(Projections.max("snsetupSn"));
        maxSetupSn.add(Restrictions.eq("businessUnit", businessUnit));

        Criteria cr = session.createCriteria(SnSetup.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Property.forName("snsetupSn").eq(maxSetupSn));
        
        SnSetup snSetup = (SnSetup) cr.uniqueResult();
        
        return snSetup;
    }
    
    public Boolean saveIntSnTransTmp(IntSnTransTmp intSnTransTmp, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if (isNewRecord) {
                session.save(intSnTransTmp);
            }
            else{
                session.update(intSnTransTmp);
            }

            tx.commit();
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, 
                    "Saved Work Order as LotCode subagent : " + intSnTransTmp.getWorkOrder());
            response = true;
        } 
        catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, 
                    "Saved Work as LotCode subagent: " + intSnTransTmp.getWorkOrder()+ "; Exception: " + e.getMessage(), stackTrace);
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        } finally {
            session.close();
        }
        
        return response;
    }
    
    private void validateWorkOrder (StgWorkOrder stgWorkOrder, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentDBDate();
        stgWorkOrder.setWorkOrder(stgWorkOrder.validate("WORK_ORDER", stgWorkOrder.getWorkOrder(), 50, true, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrder.setBusinessUnit(stgWorkOrder.validate("BUSINESS_UNIT", stgWorkOrder.getBusinessUnit(), 3, true, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrder.setPartNumber(stgWorkOrder.validate("PART_NUMBER", stgWorkOrder.getPartNumber(), 50, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrder.setProject(stgWorkOrder.validate("PROJECT", stgWorkOrder.getProject(), 50, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrder.setPlanner(stgWorkOrder.validate("PLANNER", stgWorkOrder.getPlanner(), 12, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrder.setPartRevision(stgWorkOrder.validate("PART_REVISION", stgWorkOrder.getPartRevision(), 10, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrder.setTransType(stgWorkOrder.validate("TRANS_TYPE", stgWorkOrder.getTransType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrder.setrStatus(stgWorkOrder.validate("R_STATUS", stgWorkOrder.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrder.setBomConfigId(stgWorkOrder.validate("BOM_CONFIG_ID", stgWorkOrder.getBomConfigId(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrder.setProductGroup(stgWorkOrder.validate("PRODUCT_GROUP", stgWorkOrder.getProductGroup(), 16, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrder.setProductSubgroup(stgWorkOrder.validate("PRODUCT_SUBGROUP", stgWorkOrder.getProductSubgroup(), 10, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrder.setFracasIdentifier(stgWorkOrder.validate("FRACAS_IDENTIFIER", stgWorkOrder.getFracasIdentifier(), 15, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrder.setWorkSupervisor(stgWorkOrder.validate("WORK_SUPERVISOR", stgWorkOrder.getWorkSupervisor(), 8, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrder.setWorkOrderType(stgWorkOrder.validate("WORK_ORDER_TYPE", stgWorkOrder.getWorkOrderType(), 10, true, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrder.setAcctClassCode(stgWorkOrder.validate("ACCT_CLASS_CODE", stgWorkOrder.getAcctClassCode(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrder.setRepairNumber(stgWorkOrder.validate("REPAIR_NUMBER", stgWorkOrder.getRepairNumber(), 30, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrder.setWorkOrderStatus(stgWorkOrder.validate("WORK_ORDER_STATUS", stgWorkOrder.getWorkOrderStatus(), 3, true, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrder.setWarehouse(stgWorkOrder.validate("WAREHOUSE", stgWorkOrder.getWarehouse(), 8, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrder.setContract(stgWorkOrder.validate("CONTRACT", stgWorkOrder.getContract(), 130, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrder.setHostMrpType(stgWorkOrder.validate("HOST_MRP_TYPE", stgWorkOrder.getHostMrpType(), 20, true, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkOrder.setHostOrganization(stgWorkOrder.validate("HOST_ORGANIZATION", stgWorkOrder.getHostOrganization(), 10, false, logId, agentInfo, agentLog, currentTime, logs));
    }

    public String getContractFromGontract(String project, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GProject.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("project", project));
        GProject contract = (GProject) cr.uniqueResult();
        if(contract != null) {
            return contract.getContract();
        }
        return null;
    }

}
