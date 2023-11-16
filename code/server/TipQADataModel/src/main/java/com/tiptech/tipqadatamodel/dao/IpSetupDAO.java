// LINT_TAG B2770437E088CE0684C9A929B75DA8EFAAA713EDEF06BF3066208364885CA3A2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.IpSetup;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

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

    public IpSetup getIpSetupObject ( String businessUnit ) {
        Session session = sessionFactory.getCurrentSession();
        return getIpSetupObject(session, businessUnit);
    }

    public IpSetup getIpSetupObject ( Session session, String businessUnit ) {
        StringBuilder sb = new StringBuilder( 200 );
        sb.append( " SELECT A.* " );
        sb.append( " FROM IP_SETUP A" );
        sb.append( " WHERE A.IPSETUP_SN = " );
        sb.append( " (SELECT MAX(B.IPSETUP_SN) " );
        sb.append( "  FROM IP_SETUP B" );
        sb.append( "  WHERE (B.BUSINESS_UNIT =:BUSINESS_UNIT)) " );
        sb.append( " and a.business_unit = :BUSINESS_UNIT " );

        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity( IpSetup.class );
        query.setParameter( "BUSINESS_UNIT", businessUnit );

        IpSetup ipSetup = (IpSetup) query.uniqueResult();
        return ipSetup;
    }

    public IpSetup getIpSetup(String businessUnit) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT IP_SETUP_PK, IGNORE_PART_REV FROM IP_SETUP \n");
        sb.append("WHERE (BUSINESS_UNIT = :businessUnit) \n");
        sb.append("AND IPSETUP_SN = (SELECT MAX(IPSETUP_SN) FROM IP_SETUP \n");
        sb.append("WHERE (BUSINESS_UNIT = :businessUnit)) ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("businessUnit", businessUnit);

        List<Object[]> resultList = query.list();

        IpSetup ipSetup = new IpSetup();

        if (!resultList.isEmpty()) {
            Object[] obj = resultList.get(0);
            ipSetup.setIpSetupPk(((BigDecimal) obj[0]).longValue());
            ipSetup.setIgnorePartRev((String) obj[1]);
            // Need to set other fields too
        }

        return ipSetup;
    }

    public List<IpSetup> getIpSetupList ( List<String> businessUnitList ) {
        StringBuilder sb = new StringBuilder( 200 );
        sb.append( " SELECT A.* " );
        sb.append( " FROM IP_SETUP A" );
        sb.append( " WHERE A.IPSETUP_SN = " );
        sb.append( " (SELECT MAX(B.IPSETUP_SN) " );
        sb.append( "  FROM IP_SETUP B" );
        sb.append( "  WHERE (B.BUSINESS_UNIT = A.BUSINESS_UNIT)) " );
        sb.append( " and A.BUSINESS_UNIT IN :businessUnitList " );

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity( IpSetup.class );
        query.setParameter( "businessUnitList", businessUnitList );

        List<IpSetup> ipSetups = query.list();
        return ipSetups;
    }
}
