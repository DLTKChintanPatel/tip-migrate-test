// LINT_TAG FF3E0DAA4D0D5F10E0AC4AA81E8B3B1D137D835FAAB5FA3098F6DE3A59844F1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.QSavedMachine;
import com.tiptech.tipqadatamodel.dto.QSavedQueryDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author Paul
 */
@Repository( value = "SFEQueryDAO" )
@Transactional
public class SFEQueryDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger( SFEQueryDAO.class );

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private SessionFactory sessionFactory;

    public boolean saveMachineQuery ( String machineName, String name, String login, String businessUnit, String conditions ) throws Exception {
        boolean isSuccess = false;

        QSavedMachine sm = new QSavedMachine();

        sm.setOwnerId( machineName );
        sm.setBusinessUnit( businessUnit );
        sm.setName( name );
        sm.setWhoModified( login );
        sm.setDateModified( dateUtils.getCurrentUTCDate() );
        sm.setConditions( conditions );

        Transaction tx = null;
        Session session = sessionFactory.openSession();

        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            session.saveOrUpdate( sm );
            tx.commit();
            session.close();
            isSuccess = true;
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }

    public boolean deleteMachineQuery ( String machineName, String businessUnit ) {
        //
        String sql = "DELETE FROM Q_SAVED_MACHINE WHERE OWNER_ID = :ownerId AND BUSINESS_UNIT = :busUnit";

        Transaction tx = null;
        Session session = sessionFactory.openSession();

        boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            NativeQuery query = session.createNativeQuery( sql );
            query.setParameter( "ownerId", machineName );
            query.setParameter( "busUnit", businessUnit );

            query.executeUpdate();
            tx.commit();
            session.close();
            isSuccess = true;
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }

    public QSavedQueryDTO getMachineQuery ( String machineName, String businessUnit ) {
        String qType = "SFE_TI";
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "ownerId", machineName, "qSavedMachineId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit, "qSavedMachineId"));

        QSavedMachine qres = querySingle(session, QSavedMachine.class, conditions);
        QSavedQueryDTO dto = null;
        if ( qres != null ) {
            dto = new QSavedQueryDTO();
            dto.setId( 0 );
            dto.setName( qres.getName() );
            dto.setqMachine( "T" );
            dto.setqDefault( "F" );
            dto.setqType( qType );
            dto.setBusinessUnit(businessUnit);
            dto.setConditions( qres.getConditions() );
            dto.setSavePublic( "F" );
        }

        return dto;
    }

    // public List<QSavedQuery> getMachineQueries( String login, String businessUnit )
}
