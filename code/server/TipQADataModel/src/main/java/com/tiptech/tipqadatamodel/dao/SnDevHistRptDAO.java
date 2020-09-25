// LINT_TAG AB2A1D1B7108B41FDD0ED70C7B6976144773064CE7649CB3985EABBB1DA6740C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SnDevHistRpt;
import java.util.ArrayList;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */

@Repository(value = "SnDevHistRptDAO")
@Transactional
public class SnDevHistRptDAO extends BaseDAO{
    
    final static Logger logger = LogManager.getLogger(SnDevHistRptDAO.class);
    
    public List<SnDevHistRpt> getSnProcessReportTypeList(String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SnDevHistRpt> criteria = builder.createQuery(SnDevHistRpt.class);
        Root<SnDevHistRpt> root = criteria.from(SnDevHistRpt.class);
        List<Predicate> predicates = new ArrayList<>(1);
        
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(root.get("snRptTypeOrder")), builder.asc(root.get("snRptType")));

        List<SnDevHistRpt> chTypeList = session.createQuery(criteria).getResultList();
        return chTypeList;
    }
    
    public SnDevHistRpt getSnProcessRptType(String snRptType, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnDevHistRpt.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("snRptType", snRptType));
        SnDevHistRpt response = (SnDevHistRpt) cr.uniqueResult();  
        return response;
    }
    
    public boolean deleteSnProcessRptType(SnDevHistRpt snDevHistRpt){
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess = false;
        try{
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            session.delete(snDevHistRpt);

            session.flush();
            transaction.commit();
            session.close();
            isSuccess = true;
        } catch(Exception e) {
            if(transaction != null) {
                transaction.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        
        return isSuccess;
    }
    
    public boolean saveOrUpdateSnProcRptType(SnDevHistRpt snDevHistRpt, boolean isNew){
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess = false;
        try{
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            if(isNew){
                session.save(snDevHistRpt);
            }
            else{
                session.update(snDevHistRpt);
            }

            session.flush();
            transaction.commit();
            session.close();
            isSuccess = true;
        } catch(Exception e) {
            if(transaction != null) {
                transaction.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        
        return isSuccess;
    }
    
}
