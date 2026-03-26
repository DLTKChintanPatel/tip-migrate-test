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
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.engine.jdbc.BlobProxy;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Subquery;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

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
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "dmrsn", dmrsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        DmRepository vendor = querySingle(session, DmRepository.class, conditions);
        DMRepositoryResultDTO result = new DMRepositoryResultDTO();
        BeanUtils.copyProperties( vendor, result );

        return result;

    }

    public DMRepositoryResultDTO getMaxDmRepository ( String businessUnit ) {

        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<DmRepository> criteria = builder.createQuery(DmRepository.class);
        Root<DmRepository> root = criteria.from(DmRepository.class);

        Subquery<Integer> subquery = criteria.subquery(Integer.class);
        Root<DmRepository> subRoot = subquery.from(DmRepository.class);
        subquery.select(builder.max(subRoot.get("dmrsn"))).where(builder.equal(subRoot.get("businessUnit"), businessUnit));

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("dmrsn"), subquery));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        DmRepository dmRepository = session.createQuery(criteria).getSingleResult();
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
    
    public Long saveDmRepositoryRecFromStream(String filename, String businessUnit, String documentStoredAs,
                                               InputStream inputStream, long fileSize) throws Exception {
        ZNextId zNextId = getNext("DM_REPOSITORY", businessUnit, "DMRSN");
        DmRepository repository = new DmRepository(zNextId.getNextId(), filename, new Date(),
                BlobProxy.generateProxy(inputStream, fileSize), businessUnit, documentStoredAs);
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(repository);
            tx.commit();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return zNextId.getNextId();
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
