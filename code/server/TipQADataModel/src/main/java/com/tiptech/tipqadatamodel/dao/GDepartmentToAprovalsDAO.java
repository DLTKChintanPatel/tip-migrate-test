// LINT_TAG 1153184BA76471BDAECD66500D33C08ECAFA8A91BD0401CABA63E115D432960C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import static com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO.logger;
import com.tiptech.tipqadatamodel.domain.GDepartmentToAprovals;
import com.tiptech.tipqadatamodel.domain.GDepartmentToAprovalsExt;
import com.tiptech.tipqadatamodel.dto.GDepartmentToAprovalRelationsDetailsDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.hibernate.SQLQuery;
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

@Repository(value = "GDepartmentToAprovalsDAO")
@Transactional
public class GDepartmentToAprovalsDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public boolean saveOrUpdateGDeptToApproval(GDepartmentToAprovals gDepartmentToAprovals, boolean isApprovalGroupNew, boolean isDelete) throws Throwable {
        Transaction tx = null;
        try (Session session = sessionFactory.openSession()) {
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
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT G_DEPARTMENT_TO_APROVALS.G_DEPARTMENT_TO_APROVALS_PK, ");
        sql.append("       G_DEPARTMENT_TO_APROVALS.DEPT_NUMBER, ");
        sql.append("       G_DEPARTMENT_TO_APROVALS.APPROVAL_GROUP, ");
        sql.append("       G_DEPARTMENT_TO_APROVALS.ASMNT_ORDER, ");
        sql.append("       G_DEPARTMENT_TO_APROVALS.APPROVALS, ");
        sql.append("       G_DEPARTMENT_TO_APROVALS.NOTIFICATION, ");
        sql.append("       G_DEPARTMENT_TO_APROVALS.BUSINESS_UNIT, ");
        sql.append("       G_DEPARTMENT_TO_APROVALS_EXT.REVISED_BY, ");
        sql.append("       G_DEPARTMENT_TO_APROVALS_EXT.DATE_REVISED "); // TODO: add commma
//        sql.append("       G_DEPARTMENT_TO_APROVALS_EXT.ORIG_BUSINESS_UNIT ");
        sql.append("FROM   G_DEPARTMENT_TO_APROVALS ");
        sql.append("LEFT JOIN G_DEPARTMENT_TO_APROVALS_EXT ON G_DEPARTMENT_TO_APROVALS.G_DEPARTMENT_TO_APROVALS_PK = G_DEPARTMENT_TO_APROVALS_EXT.G_DEPARTMENT_TO_APROVALS_PK ");
        sql.append(" AND G_DEPARTMENT_TO_APROVALS.BUSINESS_UNIT = G_DEPARTMENT_TO_APROVALS_EXT.BUSINESS_UNIT ");
        sql.append(" WHERE  G_DEPARTMENT_TO_APROVALS.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append("AND ( G_DEPARTMENT_TO_APROVALS.DEPT_NUMBER = :deptNumber)");
        
        if(!StringHelper.isNullorEmpty(approvalGroup)) {
            sql.append("AND ( G_DEPARTMENT_TO_APROVALS.APPROVAL_GROUP = :approvalGroup)");
        }
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());

        query.setParameterList("businessUnitList", buList);
        query.setParameter("deptNumber", deptNumber);
        
        if(!StringHelper.isNullorEmpty(approvalGroup)) {
            query.setParameter("approvalGroup", approvalGroup);
        }
        
        List<Object[]> queryResult = query.list();
        List<GDepartmentToAprovalRelationsDetailsDTO> response = new ArrayList();
        for (Object[] element : queryResult) {
            GDepartmentToAprovalRelationsDetailsDTO record = new GDepartmentToAprovalRelationsDetailsDTO(element);
            response.add(record);
        }
        return response;
    }
    
    public GDepartmentToAprovalsExt getSingleDepartmentToApprovalExt(long gdepartmentToAprovalsPk) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GDepartmentToAprovalsExt> criteria = builder.createQuery(GDepartmentToAprovalsExt.class);
        Root<GDepartmentToAprovalsExt> root = criteria.from(GDepartmentToAprovalsExt.class);

        List<Predicate> predicates = new ArrayList<>();

        predicates.add(builder.equal(root.get("gdepartmentToAprovalsPk"), gdepartmentToAprovalsPk));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        return (GDepartmentToAprovalsExt) session.createQuery(criteria).uniqueResult();
    }
    
}
