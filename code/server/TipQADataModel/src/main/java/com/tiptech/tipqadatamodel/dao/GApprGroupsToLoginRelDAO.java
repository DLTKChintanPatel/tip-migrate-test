// LINT_TAG 9858E66F03E361B8288927F2E145829F9DABCADBBE563DCBD077957F18094E92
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
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.codehaus.plexus.util.StringUtils;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository( value = "GApprGroupsToLoginRelDAO" )
@Transactional
public class GApprGroupsToLoginRelDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(GApprGroupsToLoginRelDAO.class);
    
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
    
    public List<GApprGroupsToLoginRel> getGApprGroupsToLoginRelRecords(String approvalGroup, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GApprGroupsToLoginRel> criteria = builder.createQuery(GApprGroupsToLoginRel.class);
        Root<GApprGroupsToLoginRel> root = criteria.from(GApprGroupsToLoginRel.class);

        /** Build Predicate List Begins */
        final List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(root.get("approvalGroup"), approvalGroup));

        if (buList != null && !buList.isEmpty()) {
            predicates.add(builder.in(root.get("businessUnit")).value(buList));
        }
        /** Build Predicate List Ends */
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(root.get("appliesToModule")));
        criteria.orderBy(builder.asc(root.get("loginid")));
        List<GApprGroupsToLoginRel> recordList = session.createQuery(criteria).getResultList();

        if ( isNull( recordList ) ) {
            recordList = new ArrayList<>();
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
    
    public GApprGroupsToLoginRel getGApprGroupsToLoginRel(String approvalGroup, String businessUnit, String appliesToModule, String loginid) throws Exception {
        Session session = sessionFactory.getCurrentSession();

        return getGApprGroupsToLoginRel(approvalGroup, businessUnit, appliesToModule, loginid, session);
    }

    public GApprGroupsToLoginRel getGApprGroupsToLoginRel(String approvalGroup, String businessUnit, String appliesToModule, String loginid, Session session) throws Exception {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GApprGroupsToLoginRel> criteria = builder.createQuery(GApprGroupsToLoginRel.class);
        Root<GApprGroupsToLoginRel> root = criteria.from(GApprGroupsToLoginRel.class);
        final List<Predicate> predicates = new ArrayList<>(4);
        predicates.add(builder.equal(root.get("approvalGroup"), approvalGroup));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("appliesToModule"), appliesToModule));
        predicates.add(builder.equal(root.get("loginid"), loginid));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        GApprGroupsToLoginRel record = session.createQuery(criteria).getSingleResult();

        return record;
    }

    public boolean deleteGApprGroupsToLoginRel(String approvalGroup, String businessUnit, String appliesToModule, String loginid) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            GApprGroupsToLoginRel record = getGApprGroupsToLoginRel(approvalGroup, businessUnit, appliesToModule, loginid, session);
            session.delete(record);

            tx.commit();
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            session.close();
        }
        return true;
    }
    
    public int clearUseForEscalation(String approvalGroup, String businessUnit, String appliesToModule, String loginId) {
        StringBuilder sql = new StringBuilder(256);
        sql.append("UPDATE G_APPR_GROUPS_TO_LOGIN_REL \n");
        sql.append("SET USE_AS_ESCALATION = 'F' \n");
        sql.append("WHERE APPROVAL_GROUP = :apprGroup \n");
        sql.append("AND APPLIES_TO_MODULE = :module \n");
        sql.append("AND BUSINESS_UNIT = :busUnit \n");
        sql.append("AND LOGINID <> :loginId");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("apprGroup", approvalGroup);
        query.setParameter("busUnit", businessUnit);
        query.setParameter("module", appliesToModule);
        query.setParameter("loginId", loginId);
        int updateCnt = query.executeUpdate();

        return updateCnt;
    }
    
    public int clearUseAsPrimary(String approvalGroup, String businessUnit, String appliesToModule, String loginId) {
        StringBuilder sql = new StringBuilder(256);
        sql.append("UPDATE G_APPR_GROUPS_TO_LOGIN_REL \n");
        sql.append("SET USE_AS_PRIMARY = 'F' \n");
        sql.append("WHERE APPROVAL_GROUP = :apprGroup \n");
        sql.append("AND APPLIES_TO_MODULE = :module \n");
        sql.append("AND BUSINESS_UNIT = :busUnit \n");
        sql.append("AND LOGINID <> :loginId");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("apprGroup", approvalGroup);
        query.setParameter("busUnit", businessUnit);
        query.setParameter("module", appliesToModule);
        query.setParameter("loginId", loginId);
        int updateCnt = query.executeUpdate();

        return updateCnt;
    }

}
