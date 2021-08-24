// LINT_TAG 5D30688E6155C60C61FE39C4DE2FAA33388FF7D2857A5908917851080A4EF273
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.commons.lang.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author Dhaivat
 */

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

@Repository(value = "GApprovalGroupsDAO")
@Transactional
public class GApprovalGroupsDAO extends BaseDAO{
    
    final static Logger logger = LogManager.getLogger(GApprovalGroupsDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
   
    public GApprGroups getGApprovalGroups(List<String> buList, String approvalGroup) {
        return getGApprovalGroups(buList, approvalGroup, "A");
    }
    
    public GApprGroups getGApprovalGroups(List<String> businessUnitList, String approvalGroup, String rstatus) {
        return getGApprovalGroups(null, businessUnitList, approvalGroup, rstatus);
    }

    public GApprGroups getGApprovalGroups(Session session, List<String> businessUnitList, String approvalGroup, String rstatus) {
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        Criteria cr = session.createCriteria(GApprGroups.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        if (StringUtils.isNotEmpty(rstatus)) {
            cr.add(Restrictions.eq("RStatus", rstatus));
        }
        cr.add(Restrictions.eq("approvalGroup", approvalGroup));
        List<GApprGroups> glist = cr.list();
        if(glist == null || glist.isEmpty()) {
            return null;
        }
        GApprGroups gApprGroupRecord = null;
        for(GApprGroups gag : glist) {
            if (businessUnitList.get(0).equals(gag.getBusinessUnit())) {
                gApprGroupRecord = gag;
                break;
            }
        }
        if(gApprGroupRecord == null) {
            gApprGroupRecord = glist.get(0);
        }
        return gApprGroupRecord;
    }
    
    
    public List<GApprGroups> getApprovalGroups(
            List<String> businessUnitList, 
            String approvalGroup,
            String approvalGrpDesc,
            String forceLoginIDUse,
            String sendReminderEmail,
            String rStatus) {

        List<GApprGroups> approvalGroupsList = null;
        try {
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<GApprGroups> criteria = builder.createQuery(GApprGroups.class);
            Root<GApprGroups> root = criteria.from(GApprGroups.class);

            /** Build Predicate List Begins */
            final List<Predicate> predicates = new ArrayList<>(6);
            if (!StringHelper.isNullorEmpty(approvalGroup)) {
                if (approvalGroup.contains("%") || approvalGroup.contains("_")) {
                    predicates.add(builder.like(root.<String>get("approvalGroup"), approvalGroup));
                } else {
                    predicates.add(builder.equal(root.get("approvalGroup"), approvalGroup));
                }
            }

            if (!StringHelper.isNullorEmpty(approvalGrpDesc)) {
                if (approvalGrpDesc.contains("%") || approvalGrpDesc.contains("_")) {
                    predicates.add(builder.like(root.<String>get("groupName"), approvalGrpDesc));
                } else {
                    predicates.add(builder.equal(root.get("groupName"), approvalGrpDesc));
                }
            }

            if (!StringHelper.isNullorEmpty(forceLoginIDUse)) {
                predicates.add(builder.equal(root.get("forceLoginidUse"), forceLoginIDUse));
            }
            if (!StringHelper.isNullorEmpty(sendReminderEmail)) {
                predicates.add(builder.equal(root.get("sendReminderEmail"), sendReminderEmail));
            }
            if (!StringHelper.isNullorEmpty(rStatus)) {
                predicates.add(builder.equal(root.get("RStatus"), rStatus));
            }

            if (businessUnitList != null && !businessUnitList.isEmpty()) {
                predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
            }
            /** Build Predicate List Ends */
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            approvalGroupsList = session.createQuery(criteria).getResultList();
        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }

        return approvalGroupsList;
    }
    
    
    public boolean saveGAppGroups(GApprGroups group, boolean isNew) throws Throwable {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if(isNew) {
                session.persist(group);
            } else {
                session.update(group);
            }
            tx.commit();
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return true;
    }

    public List<GApprGroups> getApprovalGroupsList(List<String> approvalGroups, List<String> businessUnitList) {
        List<GApprGroups> approvalGroupsList = null;
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "approvalGroup", approvalGroups));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        approvalGroupsList = queryList(GApprGroups.class, conditions);

        return approvalGroupsList;
    }

    public List<GApprGroupsToLoginRel> getApprovalGroupToLoginRelList(List<String> approvalGroups, List<String> businessUnitList) {
        List<GApprGroupsToLoginRel> apprGroupsToLoginRels = null;
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "approvalGroup", approvalGroups));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        apprGroupsToLoginRels = queryList(GApprGroupsToLoginRel.class, conditions);

        return apprGroupsToLoginRels;
    }
}
