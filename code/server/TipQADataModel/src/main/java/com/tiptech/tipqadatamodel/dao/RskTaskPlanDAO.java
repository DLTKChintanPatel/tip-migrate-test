// LINT_TAG 77C8DD6BE5282EB0DC844BAE185337C8C4BE1B4E04756404D421459FE4B124BA
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.RskTaskPlan;
import com.tiptech.tipqadatamodel.domain.RskTaskPlanHist;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;

@Repository(value = "RskTaskPlanDAO")
@Transactional
public class RskTaskPlanDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(RskTaskPlanDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    public List<RskTaskPlan> getRskTaskPlanListForEscalation(String businessUnit) {
        List<QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        queryConditionList.add(new QueryCondition(ConditionType.NOT_NULL, "nextEscDate", null));
        return queryList(RskTaskPlan.class, queryConditionList);
    }

    public void saveOrUpdateRskTaskPlan(RskTaskPlan rskTaskPlan) {
        Transaction tx = null;
        ZNextId zNextId = null;
        if(rskTaskPlan.getTpsn() == 0) {
            zNextId = getNext("RSK_TASK_PLAN", rskTaskPlan.getBusinessUnit(), "TPSN");
            rskTaskPlan.setTpsn(zNextId.getNextId());
        }
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            saveOrUpdateRskTaskPlan(session, rskTaskPlan);
            tx.commit();
        }catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
    }

    public void saveOrUpdateRskTaskPlan(Session session, RskTaskPlan rskTaskPlan) {
        ZNextId zNextIdRsk;
        if(rskTaskPlan.getTpsn() == 0){
            zNextIdRsk = getNext("RSK_TASK_PLAN", rskTaskPlan.getBusinessUnit(), "TPSN");
            rskTaskPlan.setTpsn(zNextIdRsk.getNextId());
        }
        RskTaskPlanHist rskTaskPlanHist = new RskTaskPlanHist();
        copyProperties(rskTaskPlan, rskTaskPlanHist);
        session.saveOrUpdate(rskTaskPlan);
        session.save(rskTaskPlanHist);
    }

    public List<RskTaskPlan> getRskTaskPlanListByRsksn(String businessUnit, Long rsksn) {
        return getRskTaskPlanListByRsksn(null, businessUnit, rsksn);
    }

    public List<RskTaskPlan> getRskTaskPlanListByRsksn(Session session, String businessUnit, Long rsksn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rsksn", rsksn));
        return session != null ? queryList(RskTaskPlan.class, conditions, session) : queryList(RskTaskPlan.class, conditions);
    }

    public void saveOrUpdateRskTaskPlanList(List<RskTaskPlan> rskTaskPlanList) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            for (RskTaskPlan rskTaskPlan : rskTaskPlanList) {
                saveOrUpdateRskTaskPlan(session, rskTaskPlan);
            }
            tx.commit();
        }catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
    }
}
