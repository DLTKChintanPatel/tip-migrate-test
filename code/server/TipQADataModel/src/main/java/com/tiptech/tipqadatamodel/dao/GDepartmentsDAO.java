// LINT_TAG 9781FEC4B8F4AC485A3728CACC0C347A86B658A46154DDC802B79AA1918B435B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import static com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO.logger;
import com.tiptech.tipqadatamodel.domain.GDepartmentToAprovals;
import com.tiptech.tipqadatamodel.domain.GDepartments;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import org.apache.commons.lang3.StringUtils;
import org.hibernate.HibernateException;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Ryali
 */

@Repository(value = "GDepartmentsDAO")
@Transactional
public class GDepartmentsDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    
    public boolean saveGDepartments(GDepartments gDepartments, boolean isNew) throws Throwable {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if(isNew) {
                session.persist(gDepartments);
            } else {
                session.update(gDepartments);
            }
            tx.commit();
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return true;
    }
    
    public GDepartments getGDepartments(List<String> businessUnitList, long deptPk, String rstatus) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (StringUtils.isNotEmpty(rstatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rstatus));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "gdepartmentsPk", deptPk));
        GDepartments gDepartmentsRecord = querySingle(session, GDepartments.class, conditions);
        
        
        if(isNull(gDepartmentsRecord)){
            return null;
        }
        return gDepartmentsRecord;
    }
    
    public List<GDepartments> getGDepartmentsQueryList(String deptNumber, List<String> buList) {

        List<GDepartments> gDepartmentsReturnList = new ArrayList<>();
        try {
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<GDepartments> criteria = builder.createQuery(GDepartments.class);
            Root<GDepartments> root = criteria.from(GDepartments.class);
            final List<Predicate> predicates = new ArrayList<>();

            predicates.add(builder.in(root.get("businessUnit")).value(buList));
            predicates.add(builder.equal(root.get("RStatus"), "A"));

            if (!StringHelper.isNullorEmpty(deptNumber)) {
                if (deptNumber.contains("%") || deptNumber.contains("_")) {
                    predicates.add(builder.like(root.<String>get("deptNumber"), deptNumber));
                } else {
                    predicates.add(builder.equal(root.get("deptNumber"), deptNumber));
                }
            }
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            gDepartmentsReturnList = session.createQuery(criteria).getResultList();
        } catch (HibernateException ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }
        return gDepartmentsReturnList;
    }
    
    public List<GDepartmentToAprovals> getGDepartmentToApprovalList(String deptNumber, List<String> buList) {

        List<GDepartmentToAprovals> relationList = new ArrayList<>();
        try {
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<GDepartmentToAprovals> criteria = builder.createQuery(GDepartmentToAprovals.class);
            Root<GDepartmentToAprovals> root = criteria.from(GDepartmentToAprovals.class);
            final List<Predicate> predicates = new ArrayList<>();

            predicates.add(builder.in(root.get("businessUnit")).value(buList));
            predicates.add(builder.equal(root.get("deptNumber"), deptNumber));
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            relationList = session.createQuery(criteria).getResultList();
        } catch (HibernateException ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }
        return relationList;
    }
    
    
    public GDepartmentToAprovals getSingleGDepartmentToApproval(String deptNumber, String approvalGroup, List<String> buList) {
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<GDepartmentToAprovals> criteria = builder.createQuery(GDepartmentToAprovals.class);
            Root<GDepartmentToAprovals> root = criteria.from(GDepartmentToAprovals.class);
            final List<Predicate> predicates = new ArrayList<>();
            predicates.add(builder.in(root.get("businessUnit")).value(buList));
            predicates.add(builder.equal(root.get("deptNumber"), deptNumber));
            predicates.add(builder.equal(root.get("approvalGroup"), approvalGroup));
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            return (GDepartmentToAprovals) session.createQuery(criteria).uniqueResult();
    }
    
    
    public GDepartments checkGDepartNumber(String gDepartmentNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        
        conditions.add(new QueryCondition(ConditionType.EQ, "deptNumber", gDepartmentNumber));
        if(!StringHelper.isNullorEmpty(businessUnit)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        }
        GDepartments gDepartmentsRecord = querySingle(session, GDepartments.class, conditions);
        if(isNull(gDepartmentsRecord)){
            return null;
        }
        return gDepartmentsRecord;
    }
    
     public List<GDepartments> getGDepartmentsList() {

        List<GDepartments> gDepartmentsList = null;
        List<GDepartmentToAprovals> gDepartmentToAprovalsList = null;
        List<GDepartments> gDepartmentsReturnList = new ArrayList<GDepartments>();
        try {
            Session session = sessionFactory.getCurrentSession();
            gDepartmentsList = queryList(GDepartments.class, new ArrayList<>(), session);
           
            for (GDepartments gDepartments: gDepartmentsList) {
                List<QueryCondition> conditions = new ArrayList<>();
                conditions.add(new QueryCondition(ConditionType.EQ, "deptNumber", gDepartments.getDeptNumber()));
                gDepartmentToAprovalsList = queryList(GDepartmentToAprovals.class, conditions, session);
                gDepartments.setgDepartmentToAprovalsList(gDepartmentToAprovalsList);
                gDepartmentsReturnList.add(gDepartments);
            }
        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }

        return gDepartmentsList;
    }
     
      public List<GDepartments> deleteGDepartments(long gDepartmentsPk) throws Exception{
        Transaction tx = null;
        List<GDepartments> gDepartmentsList = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            GDepartments gDepartments = session.load(GDepartments.class, gDepartmentsPk);
            session.delete(gDepartments);
            tx.commit();
            gDepartmentsList = getGDepartmentsList();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        return gDepartmentsList;
    }
      
    public boolean deleteGDeptToApproval(long gDeptToAprovalsPk) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            GDepartmentToAprovals gDepartmentToAprovals = session.load(GDepartmentToAprovals.class, gDeptToAprovalsPk);
            session.delete(gDepartmentToAprovals);
            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        return true;
    }
    
}
