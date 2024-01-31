// LINT_TAG 111D0954455860E66AFFADB342FB759C9D6924AAC415D5FE66C5A7C07C2FCB40
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.DmRepository;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.DMRepositoryResultDTO;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Projection;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author jmc
 */
@Repository( value = "DMRepositoryDAO" )
@Transactional

public class DMRepositoryDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public DMRepositoryResultDTO getDmRepository ( long dmrsn, String businessUnit ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria( DmRepository.class );
        cr.add( Restrictions.eq( "dmrsn", dmrsn ) );
        cr.add( Restrictions.eq( "businessUnit", businessUnit ) );
        DmRepository vendor = (DmRepository) cr.uniqueResult();
        DMRepositoryResultDTO result = new DMRepositoryResultDTO();
        BeanUtils.copyProperties( vendor, result );

        return result;

    }

    public DMRepositoryResultDTO getMaxDmRepository ( String businessUnit ) {

        Session session = sessionFactory.getCurrentSession();

        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass( DmRepository.class );
        Projection proj = Projections.max( "dmrsn" );
        maxRevisionQuery.add( Restrictions.eq( "businessUnit", businessUnit ) );
        maxRevisionQuery.setProjection( proj );

        Criteria cr = session.createCriteria( DmRepository.class );
        cr.add( Restrictions.eq( "businessUnit", businessUnit ) );
        cr.add( Subqueries.propertyEq( "dmrsn", maxRevisionQuery ) );

        DmRepository dmRepository = (DmRepository) cr.uniqueResult();
        DMRepositoryResultDTO result = new DMRepositoryResultDTO();
        BeanUtils.copyProperties( dmRepository, result );

        return result;
    }
    
    public Boolean saveDmRepository ( DmRepository smRecord, Session session ) throws Exception {
        ZNextId zNextIdDmDocument = null;
        if ( smRecord.getDmrsn() == 0 ) {
            zNextIdDmDocument = getNext( "DM_REPOSITORY", smRecord.getBusinessUnit(), "DMRSN" );
            smRecord.setDmrsn( zNextIdDmDocument.getNextId() );
        }
        
        session.saveOrUpdate( smRecord );
        
        return true;
    }

    public Boolean saveDmRepository ( DmRepository smRecord ) throws Exception {
        Transaction tx = null;
        ZNextId zNextIdDmDocument = null;
        if ( smRecord.getDmrsn() == 0 ) {
            zNextIdDmDocument = getNext( "DM_REPOSITORY", smRecord.getBusinessUnit(), "DMRSN" );
            smRecord.setDmrsn( zNextIdDmDocument.getNextId() );
        }
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            session.saveOrUpdate( smRecord );
            tx.commit();
            isSuccess = true;
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            isSuccess = false;
            throw e;
        } finally {
            session.close();
        }
        return isSuccess;
    }
    
    public Long saveDmRepositoryRec ( DmRepository smRecord ) throws Exception {
        Transaction tx = null;
        ZNextId zNextIdDmDocument = null;
        if ( smRecord.getDmrsn() == 0 ) {
            zNextIdDmDocument = getNext( "DM_REPOSITORY", smRecord.getBusinessUnit(), "DMRSN" );
            smRecord.setDmrsn( zNextIdDmDocument.getNextId() );
        }
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            session.saveOrUpdate( smRecord );
            tx.commit();
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return zNextIdDmDocument.getNextId();
    }

}
