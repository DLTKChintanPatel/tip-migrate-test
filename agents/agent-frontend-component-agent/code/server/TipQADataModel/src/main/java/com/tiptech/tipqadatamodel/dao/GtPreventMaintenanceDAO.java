// LINT_TAG CF3C1E595BE228E79D360D58EBB9B1F461400AC630859CC98D670C2C10FD5718
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.GtPreventMaintenance;
import com.tiptech.tipqadatamodel.domain.GtPreventMaintenanceHist;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.GtPreventMaintenanceRequestDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.maven.shared.utils.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.hibernate.query.Query;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author SriHarsha
 */
@Repository("GtPreventMaintenanceDAO")
@Transactional
public class GtPreventMaintenanceDAO extends BaseDAO {
    
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GtPreventMaintenance> getGtPreventMaintenance(String businessUnit, String toolNum, String intervalType) {
        Session session = sessionFactory.getCurrentSession();
        return getGtPreventMaintenance(session, businessUnit, toolNum, intervalType);
    }
    
    public List<GtPreventMaintenance> getGtPreventMaintenance(Session session, String businessUnit, String toolNum, String intervalType) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GtPreventMaintenance> criteria = builder.createQuery(GtPreventMaintenance.class);
        Root<GtPreventMaintenance> root = criteria.from(GtPreventMaintenance.class);

        final List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        
        if(StringUtils.isNotEmpty(toolNum)) {
            if(toolNum.contains("%") || toolNum.contains("_")) {
                predicates.add(builder.like(root.get("toolNum"), toolNum));
            } else {
                predicates.add(builder.equal(root.get("toolNum"), toolNum));
            }
        }
        
        if(StringUtils.isNotEmpty(intervalType)) {
            if(intervalType.contains("%") || intervalType.contains("_")) {
                predicates.add(builder.like(root.get("intervalType"), intervalType));
            } else {
                predicates.add(builder.equal(root.get("intervalType"), intervalType));
            }
        }
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        
        List<GtPreventMaintenance> list = session.createQuery(criteria).getResultList();
        
        return list;
    }

    public GtPreventMaintenance getGtPreventMaintenanceWithEarliestDueDate(String businessUnit, String toolNum) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GtPreventMaintenance> criteria = builder.createQuery(GtPreventMaintenance.class);
        Root<GtPreventMaintenance> root = criteria.from(GtPreventMaintenance.class);

        final List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("toolNum"), toolNum));
        predicates.add(builder.isNotNull(root.get("pmDueDate")));
        criteria.select(root)
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .orderBy(builder.asc(root.get("pmDueDate")));
        Query<GtPreventMaintenance> query = session.createQuery(criteria);
        query.setMaxResults(1);
        return query.uniqueResult();
    }
    
    public List<GtPreventMaintenance> getGtPreventMaintenance(String businessUnit, String toolNum, List<String> intervalType) {
        Session session = sessionFactory.getCurrentSession();
        return getGtPreventMaintenance(session, businessUnit, toolNum, intervalType);
    }
    
    public List<GtPreventMaintenance> getGtPreventMaintenance(Session session, String businessUnit, String toolNum, List<String> intervalType) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"toolNum", toolNum));
        if(intervalType.size() > 0){
             conditions.add(new QueryCondition(ConditionType.IN,"pmType", intervalType));
        }
        List <GtPreventMaintenance> list =  queryList(GtPreventMaintenance.class, conditions);;
        return list;
    }

    public List<GtPreventMaintenance> getGtPreventMaintenance(List<String> businessUnits, GtPreventMaintenanceRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        if (!StringHelper.isNullorEmpty(req.getToolNum())) {
            if (req.getToolNum().contains("%") || req.getToolNum().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE,"toolNum", req.getToolNum()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ,"toolNum", req.getToolNum()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getPmType())) {
            if (req.getPmType().contains("%") || req.getPmType().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE,"pmType", req.getPmType()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ,"pmType", req.getPmType()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getPmStatus())){
            if (req.getPmStatus().contains("%") || req.getPmStatus().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE,"pmStatus", req.getPmStatus()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ,"pmStatus", req.getPmStatus()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getPmComplete())) {
            if (req.getPmComplete().contains("%") || req.getPmComplete().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE,"pmComplete",  req.getPmComplete()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ,"pmComplete", req.getPmComplete()));
            }
        }

        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnits));
        List<OrderCondition> orderConditions = new ArrayList<>();
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "gtPreventMaintenancePk"));
        
        List <GtPreventMaintenance> list =  queryList(GtPreventMaintenance.class, conditions, orderConditions);
        

        return list;

    }
    
     public void saveOrUpdateGtPreventMaint(GtPreventMaintenance gtPreventMaintenance, boolean isNewRecord) {
        Transaction transaction = null;Session session = sessionFactory.openSession();
        ZNextId zNextId = null;
        if(gtPreventMaintenance.getGtPreventMaintenancePk() == 0 && isNewRecord){
            zNextId = getNext("GT_PREVENT_MAINTENANCE", gtPreventMaintenance.getBusinessUnit(), "GT_PM_SN");
            gtPreventMaintenance.setGtPmSn(zNextId.getNextId());
        }

        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);

            if (isNewRecord) {
                session.save(gtPreventMaintenance);
            } else {
                session.update(gtPreventMaintenance);
            }
           
         /*   GtMasterHist gtMasterHist = new GtMasterHist();
                    
            
            PropertyHelper.copyProperties(gtPreventMaintenance, gtMasterHist);
            session.save(gtMasterHist);*/
         
            GtPreventMaintenanceHist gtPmHist = new GtPreventMaintenanceHist();
            PropertyHelper.copyProperties(gtPreventMaintenance, gtPmHist);
            session.save(gtPmHist);
            transaction.commit();
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
    }
    
    public Boolean deleteGtPreventMaintenance(String businessUnit, String toolNum, String pmType, long gtPmSn) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM GT_PREVENT_MAINTENANCE WHERE BUSINESS_UNIT = :businessUnit AND TOOL_NUM = :toolNum AND PM_TYPE = :pmType AND GT_PM_SN = :gtPmSn");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("toolNum", toolNum);
        query.setParameter("pmType", pmType);
        query.setParameter("gtPmSn", gtPmSn);
        query.executeUpdate();
        return true;
    }
    
    public List<GtPreventMaintenance> getGtPreventMaintenance(String businessUnit, String toolNum, long gtsn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"toolNum", toolNum));
        if(gtsn > 0){
            conditions.add(new QueryCondition(ConditionType.EQ,"gtsn", gtsn));
        }
        List <GtPreventMaintenance> list =  queryList(GtPreventMaintenance.class, conditions);
        return list;
    }
    
    public GtPreventMaintenance getGtPreventMaintenance(String businessUnit, String toolNum, String pmType, long gtPmSn) {

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"toolNum", toolNum));
        conditions.add(new QueryCondition(ConditionType.EQ,"pmType", pmType));
        conditions.add(new QueryCondition(ConditionType.EQ,"gtPmSn", gtPmSn));

        GtPreventMaintenance gtPrevMaintRec = querySingle(GtPreventMaintenance.class, conditions);;
        return gtPrevMaintRec;
    }
    //todo(TWJ-5998): Change Detached Query
    public List<GtPreventMaintenance> getGtPreventMaintenanceByToolStatus(String businessUnit, List<String> toolStatus) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT GT_PREVENT_MAINTENANCE.* \n");
        sql.append("FROM GT_PREVENT_MAINTENANCE \n");
        sql.append("WHERE \n");
        sql.append("    TOOL_NUM IN ( \n");
        sql.append("        SELECT TOOL_NUM \n");
        sql.append("        FROM GT_MASTER \n");
        sql.append("        WHERE \n");
        sql.append("            BUSINESS_UNIT = :bu \n");
        sql.append("            AND GT_STATUS_CODE IN :toolStatus \n");
        sql.append("            AND R_STATUS = :rStatus \n");
        sql.append("        GROUP BY TOOL_NUM ) \n");
        sql.append("    AND BUSINESS_UNIT = :bu \n");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("bu", businessUnit);
        query.setParameter("toolStatus", toolStatus);
        query.setParameter("rStatus", "A");
        query.addEntity(GtPreventMaintenance.class);
        List<GtPreventMaintenance> pmRecords = query.list();
        return pmRecords;
    }

    public GtPreventMaintenance getGtPreventMaintenanceWithPk(long gtPreventMaintenancePk) {
        Session session = sessionFactory.getCurrentSession();
        return getGtPreventMaintenanceWithPk(session, gtPreventMaintenancePk);
    }

    public GtPreventMaintenance getGtPreventMaintenanceWithPk(Session session, long gtPreventMaintenancePk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"gtPreventMaintenancePk", gtPreventMaintenancePk));
        return querySingle(session, GtPreventMaintenance.class, conditions);
    }

    public List<GtPreventMaintenance> getGtPreventMaintenanceByToolList(String businessUnit, List<String> toolList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "toolNum", toolList));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<GtPreventMaintenance> pmRecords = queryList(GtPreventMaintenance.class, conditions);
        return pmRecords;
    }

    public List<GtPreventMaintenance> getGtPreventMaintenancePerNcsn(Session session, long ncsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"ncsn", ncsn));
        List <GtPreventMaintenance> list =  queryList(GtPreventMaintenance.class, conditions);
        return list;
    }
}
