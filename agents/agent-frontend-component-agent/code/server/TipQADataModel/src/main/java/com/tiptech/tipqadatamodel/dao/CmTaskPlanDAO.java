// LINT_TAG 9086B0110B8D93B1943B4CB5EA80F90F4ECB5139497437D1E2C542B571AB695F
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.CmTaskPlan;
import com.tiptech.tipqadatamodel.domain.CmTaskPlanHist;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;

@Repository(value = "CmTaskPlanDAO")
@Transactional
public class CmTaskPlanDAO extends BaseDAO {
    @Autowired
    private SessionFactory sessionFactory;

    public List<CmTaskPlan> getCmTaskPlanListForEscalation(String businessUnit) {
        List<QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        queryConditionList.add(new QueryCondition(ConditionType.NOT_NULL, "nextEscDate", null));
        return queryList(CmTaskPlan.class, queryConditionList);
    }

    public void saveOrUpdateCmTaskPlan(CmTaskPlan cmTaskPlan) {
        Transaction tx = null;
        ZNextId zNextId = null;
        if (cmTaskPlan.getTpsn() == 0) {
            zNextId = getNext("CM_TASK_PLAN", cmTaskPlan.getBusinessUnit(), "TPSN");
            cmTaskPlan.setTpsn(zNextId.getNextId());
        }
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            saveOrUpdateCmTaskPlan(session, cmTaskPlan);
            tx.commit();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
    }

    public void saveOrUpdateCmTaskPlanList(List<CmTaskPlan> cmTaskPlanList) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            for (CmTaskPlan cmTaskPlan : cmTaskPlanList) {
                saveOrUpdateCmTaskPlan(session, cmTaskPlan);
            }
            tx.commit();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
    }

    public void saveOrUpdateCmTaskPlan(Session session, CmTaskPlan cmTaskPlan) {
        ZNextId zNextIdCm;
        if (cmTaskPlan.getTpsn() == 0) {
            zNextIdCm = getNext("CM_TASK_PLAN", cmTaskPlan.getBusinessUnit(), "TPSN");
            cmTaskPlan.setTpsn(zNextIdCm.getNextId());
        }
        CmTaskPlanHist cmTaskPlanHist = new CmTaskPlanHist();
        copyProperties(cmTaskPlan, cmTaskPlanHist);
        session.saveOrUpdate(cmTaskPlan);
        session.save(cmTaskPlanHist);
    }

    public List<CmTaskPlan> getCmTaskPlanListByCmsn(String businessUnit, Long cmsn) {
        return getCmTaskPlanListByCmsn(null, businessUnit, cmsn);
    }

    public List<CmTaskPlan> getCmTaskPlanListByCmsn(Session session, String businessUnit, Long cmsn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "cmsn", cmsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return session != null ? queryList(CmTaskPlan.class, conditions, session) : queryList(CmTaskPlan.class, conditions);
    }
}
