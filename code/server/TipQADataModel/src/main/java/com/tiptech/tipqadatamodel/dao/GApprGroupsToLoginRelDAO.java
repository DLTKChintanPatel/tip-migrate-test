// LINT_TAG 3D6912D1033A90300CD55A97295BC1AF72EDEE4902A95445311370A6B08A61FB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.codehaus.plexus.util.StringUtils;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository( value = "GApprGroupsToLoginRelDAO" )
@Transactional
public class GApprGroupsToLoginRelDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public List<GApprGroupsToLoginRel> getGApprGroupsToLoginRelRecords ( String approvalGroup, List<String> businessUnitList, String appliesToModule, String appliesToApprovals ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria( GApprGroupsToLoginRel.class );
        cr.add( Restrictions.in( "businessUnit", businessUnitList ) );
        cr.add( Restrictions.eq( "approvalGroup", approvalGroup ) );
        cr.add( Restrictions.eq( "appliesToModule", appliesToModule ) );
        if ( StringUtils.isNotEmpty( appliesToApprovals ) ) {
            cr.add( Restrictions.eq( "appliesToApprovals", appliesToApprovals ) );
        }
        List<GApprGroupsToLoginRel> recordList = cr.list();
        if ( isNull( recordList ) || recordList.isEmpty() ) {
            return null;
        }
        return recordList;
    }

    public List<GApprGroupsToLoginRel> getGApprGroupsToLoginRelRecords ( String approvalGroup, List<String> businessUnitList, String appliesToModule ) {
        return getGApprGroupsToLoginRelRecords( approvalGroup, businessUnitList, appliesToModule, "T" );
    }

    public List<GApprGroupsToLoginRel> getGApprGroupsToLoginRelByLoginId ( String loginId, List<String> businessUnitList ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria( GApprGroupsToLoginRel.class );
        cr.add( Restrictions.in( "businessUnit", businessUnitList ) );
        cr.add( Restrictions.eq( "loginid", loginId ) );
        List<GApprGroupsToLoginRel> recordList = cr.list();
        return recordList;
    }

    public List<GApprGroupsToLoginRel> getApprovalGroupModulePrimary ( String group, String businessUnit, String module ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria( GApprGroupsToLoginRel.class );
        cr.add( Restrictions.eq( "businessUnit", businessUnit ) );
        cr.add( Restrictions.eq( "approvalGroup", group ) );
        cr.add( Restrictions.eq( "appliesToModule", module ) );
        cr.add( Restrictions.eq( "useAsPrimary", "T" ) );
        List<GApprGroupsToLoginRel> recordList = cr.list();
        if ( recordList == null ) {
            recordList = new ArrayList<>();
        }
        return recordList;
    }

}
