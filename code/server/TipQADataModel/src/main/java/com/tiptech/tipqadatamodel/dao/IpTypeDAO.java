// LINT_TAG 5366CBA7D4B13F04A96D565E508A861F6A995057393206A0233DE9FD7FA2CEB6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.IpType;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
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

@Repository(value = "IpTypeDAO")
@Transactional
public class IpTypeDAO {
    
    final static Logger logger = LogManager.getLogger(IpTypeDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public void saveUpdateDeleteIpType ( IpType ipType, IpType oldIpType, boolean isNew, boolean isDelete) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            if(isDelete){
                session.update( ipType );
            }
            else if(isNew){
                session.save( ipType );
            }
            else{
                session.save( ipType );
                session.update( oldIpType );
            }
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
    
    public IpType getIpTypeRecord(String typeCode, String busUnit) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<IpType> criteria = builder.createQuery(IpType.class);
        Root<IpType> root = criteria.from(IpType.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), busUnit),
                builder.equal(root.get("RStatus"), "A"),
                builder.equal(root.get("typeCode"), typeCode)
        );
        IpType ipType = session.createQuery(criteria).uniqueResult();
        
        return ipType;
    }
    
    public List<IpType> getIpTypeRecordHistory(String typeCode, String busUnit) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<IpType> criteria = builder.createQuery(IpType.class);
        Root<IpType> root = criteria.from(IpType.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), busUnit),
                builder.equal(root.get("typeCode"), typeCode)
        );
        
        criteria.orderBy(builder.desc(root.get("typeRev")));
        List<IpType> ipTypeList = session.createQuery(criteria).getResultList();
        
        return ipTypeList;
    }

    public IpType getSingleIpTypeRecFromHistory(String typeCode, String busUnit) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<IpType> criteria = builder.createQuery(IpType.class);
        Root<IpType> root = criteria.from(IpType.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), busUnit),
                builder.equal(root.get("typeCode"), typeCode)
        );

        criteria.orderBy(builder.desc(root.get("typeRev")));
        List<IpType> ipTypeList = session.createQuery(criteria).getResultList();
        if(ipTypeList != null && ipTypeList.size() > 0) {
            return ipTypeList.get(0);
        }
        return null;

    }

}
