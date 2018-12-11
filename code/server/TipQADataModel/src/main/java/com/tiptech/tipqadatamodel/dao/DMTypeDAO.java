// LINT_TAG 4A8DE83AC8EA454E739FEEDC5F856273B983F5D555EA9D8159B639CC598B814D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.DmType;
import com.tiptech.tipqadatamodel.domain.DmTypeToAprovals;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Anand
 */
@Repository( value = "DMTypeDAO" )
@Transactional
public class DMTypeDAO {

    
    final static Logger logger = LogManager.getLogger(DMTypeDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;

    public DmType getDmType ( List<String> businessUnitList, String type ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria( DmType.class );
        ca.add( Restrictions.in( "businessUnit", businessUnitList ) );
        ca.add( Restrictions.eq( "dmTypeCode", type ) );
        DmType dmTypes = (DmType) ca.uniqueResult();
        return dmTypes;
    }

    public List<DmType> getDmTypeList ( String businessUnit, List<String> allowedTypes ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria( DmType.class );
        ca.add( Restrictions.eq( "businessUnit", businessUnit ) );
        if(allowedTypes != null && !allowedTypes.isEmpty()) {
            ca.add( Restrictions.in( "dmTypeCode", allowedTypes ) );
         }
        List<DmType> dmTypeList = (List<DmType>) ca.list();
        return dmTypeList;
    }

    public List<DmTypeToAprovals> getDmTypeAprovals ( String businessUnit, String typeCode ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria( DmTypeToAprovals.class );
        ca.add( Restrictions.eq( "businessUnit", businessUnit ) );
        ca.add( Restrictions.eq( "dmTypeCode", typeCode ) );
        ca.addOrder( Order.asc( "asmntOrder" ) );
        List<DmTypeToAprovals> resList = (List<DmTypeToAprovals>) ca.list();
        if ( resList == null ) {
            resList = new ArrayList<>();
        }
        return resList;
    }
    
    public boolean saveOrUpdateDmType(DmType dmType) throws Throwable {
        Transaction tx = null;
        try (Session session = sessionFactory.openSession()) {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(dmType);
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

}
