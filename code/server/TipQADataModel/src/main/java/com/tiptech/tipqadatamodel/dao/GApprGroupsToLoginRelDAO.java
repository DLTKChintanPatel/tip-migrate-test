// LINT_TAG DD15137A4638F9976D8E5FF98DB0FC05E1377EF55E00743799A1DD18E56ADE5D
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
import javax.persistence.criteria.CriteriaBuilder.In;
import javax.persistence.criteria.CriteriaQuery;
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
public class GApprGroupsToLoginRelDAO {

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
        if(StringUtils.isNotEmpty(approvalGroup)) {
            if(approvalGroup.contains("%") || approvalGroup.contains("_")) {
                criteria.select(root).where(builder.like(root.get("approvalGroup"), approvalGroup));
            } else {
                criteria.select(root).where(builder.equal(root.get("approvalGroup"), approvalGroup));
            }
        }
        In<String> inBuList = builder.in(root.get("businessUnit"));
        if(buList.isEmpty()) {
            inBuList.value((String)null);
        } else {
            for(String bu : buList) {
                inBuList.value(bu);
            }
        }
        criteria.where(inBuList);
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
        criteria.select(root).where(builder.equal(root.get("approvalGroup"), approvalGroup));
        criteria.select(root).where(builder.equal(root.get("businessUnit"), businessUnit));
        criteria.select(root).where(builder.equal(root.get("appliesToModule"), appliesToModule));
        criteria.select(root).where(builder.equal(root.get("loginid"), loginid));
        GApprGroupsToLoginRel record = session.createQuery(criteria).getSingleResult();

        return record;
    }

    public boolean deleteGApprGroupsToLoginRel(String approvalGroup, String businessUnit, String appliesToModule, String loginid) throws Exception {
        Transaction tx = null;
        try(Session session = sessionFactory.openSession()) {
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
        }
        return true;
    }
    
    public int clearUseForEscalation(String approvalGroup, String businessUnit, String appliesToModule, Session session) {
        StringBuilder sql = new StringBuilder(256);
        sql.append("UPDATE G_APPR_GROUPS_TO_LOGIN_REL \n");
        sql.append("SET USE_AS_ESCALATION = 'F' \n");
        sql.append("WHERE APPROVAL_GROUP = :apprGroup \n");
        sql.append("AND APPLIES_TO_MODULE = :module \n");
        sql.append("AND BUSINESS_UNIT = :busUnit");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("apprGroup", approvalGroup);
        query.setParameter("busUnit", businessUnit);
        query.setParameter("module", appliesToModule);
        int updateCnt = query.executeUpdate();

        return updateCnt;
    }

}
