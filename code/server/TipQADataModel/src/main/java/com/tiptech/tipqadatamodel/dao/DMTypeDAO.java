// LINT_TAG 9E44EFAAA63DF8B4426565437431F84B2713EAD91D23603986059F38212DB83C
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
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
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

}
