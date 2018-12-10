// LINT_TAG F28B7F24FADB22762BD4FC67B034B474ED919B6E807E76FACCCAC47D96617A98
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.IpSetup;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.ArrayList;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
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
 * @author Dhaivat
 */
@Repository(value = "IpSetupDAO")
@Transactional
public class IpSetupDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(IpSetupDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<IpSetup> getIpSetupList(String businessUnit){
        List<IpSetup> responseList = null;
        try {
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<IpSetup> criteria = builder.createQuery(IpSetup.class);
            Root<IpSetup> root = criteria.from(IpSetup.class);

            /** Build Predicate List Begins */
            final List<Predicate> predicates = new ArrayList<>();
            if (!isNullorEmpty(businessUnit)) {
                predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
                
            }
            criteria.orderBy(builder.desc(root.get("ipsetupSn")));
            
            /** Build Predicate List Ends */
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            responseList = session.createQuery(criteria).getResultList();
        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }
        return responseList;
    }
    
    public void saveUpdateIpSetup( IpSetup ipSetup) throws Exception {
        Transaction tx = null;
        ipSetup.setIpsetupSn(ipSetup.getIpsetupSn() + 1);

        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            session.save( ipSetup );
            tx.commit();
            session.close();
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
}
