// LINT_TAG FF0CBC39AA00042BD5A1FBA3C338B3DC2C290974962AD88C870C20289D03909E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GDepartmentToAprovals;
import com.tiptech.tipqadatamodel.domain.GDepartmentToAprovalsExt;
import com.tiptech.tipqadatamodel.dto.GDepartmentToAprovalRelationsDetailsDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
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
 * @author Ryali
 */

@Repository(value = "GDepartmentToAprovalsDAO")
@Transactional
public class GDepartmentToAprovalsDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public boolean saveOrUpdateGDeptToApproval(GDepartmentToAprovals gDepartmentToAprovals, boolean isApprovalGroupNew, boolean isDelete) throws Throwable {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isApprovalGroupNew) {
                session.save(gDepartmentToAprovals);
                
            } else {
                session.update(gDepartmentToAprovals);
            }
            if(isDelete){
                session.delete(gDepartmentToAprovals);
            }
            tx.commit();
        } catch (Throwable e) {
            if (tx != null) {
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
    
    public List<GDepartmentToAprovalRelationsDetailsDTO> getGDepartmentToApprovalList(String deptNumber, List<String> buList) {
        return getGDepartmentToApprovalList(deptNumber, null, buList);
    }
    
    public GDepartmentToAprovalRelationsDetailsDTO getSingleGDepartmentToApproval(String deptNumber, String approvalGroup, List<String> buList) {
        List<GDepartmentToAprovalRelationsDetailsDTO> response = getGDepartmentToApprovalList(deptNumber, approvalGroup, buList);
        GDepartmentToAprovalRelationsDetailsDTO result = new GDepartmentToAprovalRelationsDetailsDTO();
        if(!(response == null || response.isEmpty())) {
           result = response.get(0);
        }
        return result;
    }
    
    public List<GDepartmentToAprovalRelationsDetailsDTO> getGDepartmentToApprovalList(String deptNumber, String approvalGroup, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GDepartmentToAprovalRelationsDetailsDTO> criteria = builder.createQuery(GDepartmentToAprovalRelationsDetailsDTO.class);
        Root<GDepartmentToAprovals> gDepartmentToAprovalsRoot = criteria.from(GDepartmentToAprovals.class);
        Root<GDepartmentToAprovalsExt> gDepartmentToAprovalsExtRoot = criteria.from(GDepartmentToAprovalsExt.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(gDepartmentToAprovalsRoot.get("deptNumber"), deptNumber));
        predicates.add(builder.equal(gDepartmentToAprovalsRoot.get("businessUnit"), gDepartmentToAprovalsExtRoot.get("businessUnit")));
        predicates.add(builder.equal(gDepartmentToAprovalsRoot.get("gdepartmentToAprovalsPk"), gDepartmentToAprovalsExtRoot.get("gDepartmentToAprovalsExtId").get("gdepartmentToAprovalsPk")));
        predicates.add(builder.in(gDepartmentToAprovalsRoot.get("businessUnit")).value(buList));
        if(!StringHelper.isNullorEmpty(approvalGroup)) {
            predicates.add(builder.equal(gDepartmentToAprovalsRoot.get("approvalGroup"), approvalGroup));
        }

        criteria.multiselect(gDepartmentToAprovalsRoot, gDepartmentToAprovalsExtRoot).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).getResultList();
    }
    
    public GDepartmentToAprovalsExt getSingleDepartmentToApprovalExt(long gdepartmentToAprovalsPk) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "gdepartmentToAprovalsPk", gdepartmentToAprovalsPk, "gDepartmentToAprovalsExtId"));
        return querySingle(session, GDepartmentToAprovalsExt.class, conditions);
    }

    public long getGdepartmentToAprovalsPk(String deptNumber, String approvalGroup, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<Long> criteria = builder.createQuery(Long.class);
        Root<GDepartmentToAprovals> root = criteria.from(GDepartmentToAprovals.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("deptNumber"), deptNumber));
        predicates.add(builder.in(root.get("businessUnit")).value(buList));
        predicates.add(builder.equal(root.get("approvalGroup"), approvalGroup));

        criteria.multiselect(root.get("gdepartmentToAprovalsPk")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).getSingleResult();
    }
}
