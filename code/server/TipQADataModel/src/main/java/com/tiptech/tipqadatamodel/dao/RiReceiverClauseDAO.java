// LINT_TAG EBBD921DBDC365967A70CBECD92398A92E4B4F0A17CA6910E7234F58A7C486E6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiReceiverClause;
import jakarta.persistence.NoResultException;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Root;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Anand
 */

@Repository(value = "RiReceiverClauseDAO")
@Transactional
public class RiReceiverClauseDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(RiReceiverClauseDAO.class);
    @Autowired
    private SessionFactory sessionFactory;
    
    public void saveClauseCode(RiReceiverClause riReceiverClause) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(riReceiverClause);
            tx.commit();
            session.close();
        } catch (IllegalArgumentException e) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(e);
            throw exception;
        }
    }
    
    public RiReceiverClause getClauseCode(long risn, String businessUnit, String clauseCode) {
        RiReceiverClause objInDb = null;
        Session session = sessionFactory.getCurrentSession();
        try {
                CriteriaBuilder builder = session.getCriteriaBuilder();
                CriteriaQuery<RiReceiverClause> criteria = builder.createQuery(RiReceiverClause.class);
                Root<RiReceiverClause> root = criteria.from(RiReceiverClause.class);
                criteria.select(root).where(
                        builder.equal(root.get("risn"), risn),
                        builder.equal(root.get("businessUnit"), businessUnit),
                        builder.equal(root.get("clauseCode"), clauseCode));
                objInDb = session.createQuery(criteria).getSingleResult();
            } catch (NoResultException e) {
                return null;
            } catch (Exception ex) {
                logger.error("unable to fetch RiReceiverClause: " + risn);
                logger.error("Unable to fetch RiReceiverClause by risn from the database. ", ex);
            }
        return objInDb;
    }
}
