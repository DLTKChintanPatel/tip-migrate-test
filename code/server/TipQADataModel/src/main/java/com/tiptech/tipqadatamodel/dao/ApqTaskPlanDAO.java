// LINT_TAG 77C8DD6BE5282EB0DC844BAE185337C8C4BE1B4E04756404D421459FE4B124BA
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.ApqTaskPlan;
import com.tiptech.tipqadatamodel.domain.ApqTaskPlanHist;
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

@Repository(value = "ApqTaskPlanDAO")
@Transactional
public class ApqTaskPlanDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(ApqTaskPlanDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    public List<ApqTaskPlan> getApqTaskPlanListForEscalation(String businessUnit) {
        List<QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        queryConditionList.add(new QueryCondition(ConditionType.NOT_NULL, "nextEscDate", null));
        return queryList(ApqTaskPlan.class, queryConditionList);
    }

    public void saveOrUpdateApqTaskPlan(ApqTaskPlan apqTaskPlan) {
        Transaction tx = null;
        ZNextId zNextId = null;
        if(apqTaskPlan.getTpsn() == 0) {
            zNextId = getNext("APQ_TASK_PLAN", apqTaskPlan.getBusinessUnit(), "TPSN");
            apqTaskPlan.setTpsn(zNextId.getNextId());
        }
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            saveOrUpdateApqTaskPlan(session, apqTaskPlan);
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

    public void saveOrUpdateApqTaskPlan(Session session, ApqTaskPlan apqTaskPlan) {
        ZNextId zNextIdApq;
        if(apqTaskPlan.getTpsn() == 0){
            zNextIdApq = getNext("APQ_TASK_PLAN", apqTaskPlan.getBusinessUnit(), "TPSN");
            apqTaskPlan.setTpsn(zNextIdApq.getNextId());
        }
        ApqTaskPlanHist apqTaskPlanHist = new ApqTaskPlanHist();
        copyProperties(apqTaskPlan, apqTaskPlanHist);
        session.saveOrUpdate(apqTaskPlan);
        session.save(apqTaskPlanHist);
    }

    public List<ApqTaskPlan> getApqTaskPlanListByApqsn(String businessUnit, Long apqsn) {
        return getApqTaskPlanListByApqsn(null, businessUnit, apqsn);
    }

    public List<ApqTaskPlan> getApqTaskPlanListByApqsn(Session session, String businessUnit, Long apqsn) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "apqsn", apqsn));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "taskSequence"));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "taskCode"));
        
        return session != null ? queryList(ApqTaskPlan.class, conditions, orders, session) : queryList(ApqTaskPlan.class, conditions, orders);
    }

    public void saveOrUpdateApqTaskPlanList(List<ApqTaskPlan> apqTaskPlanList) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            for (ApqTaskPlan apqTaskPlan : apqTaskPlanList) {
                saveOrUpdateApqTaskPlan(session, apqTaskPlan);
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
