// LINT_TAG 5173D22E04B114A1394988E02F6FB835E72489F119359D59E4B63E1F645ADD45
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.FmeTaskPlan;
import com.tiptech.tipqadatamodel.domain.FmeTaskPlanHist;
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

@Repository(value = "FmeTaskPlanDAO")
@Transactional
public class FmeTaskPlanDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(FmeTaskPlanDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    public List<FmeTaskPlan> getFmeTaskPlanListForEscalation(String businessUnit) {
        List<QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        queryConditionList.add(new QueryCondition(ConditionType.NOT_NULL, "nextEscDate", null));
        return queryList(FmeTaskPlan.class, queryConditionList);
    }

    public void saveOrUpdateFmeTaskPlan(FmeTaskPlan fmeTaskPlan) {
        Transaction tx = null;
        ZNextId zNextId = null;
        if(fmeTaskPlan.getTpsn() == 0) {
            zNextId = getNext("FME_TASK_PLAN", fmeTaskPlan.getBusinessUnit(), "TPSN");
            fmeTaskPlan.setTpsn(zNextId.getNextId());
        }
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            saveOrUpdateFmeTaskPlan(session, fmeTaskPlan);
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

    public void saveOrUpdateFmeTaskPlan(Session session, FmeTaskPlan fmeTaskPlan) {
        ZNextId zNextIdFme;
        if(fmeTaskPlan.getTpsn() == 0){
            zNextIdFme = getNext("FME_TASK_PLAN", fmeTaskPlan.getBusinessUnit(), "TPSN");
            fmeTaskPlan.setTpsn(zNextIdFme.getNextId());
        }
        FmeTaskPlanHist fmeTaskPlanHist = new FmeTaskPlanHist();
        copyProperties(fmeTaskPlan, fmeTaskPlanHist);
        session.saveOrUpdate(fmeTaskPlan);
        session.save(fmeTaskPlanHist);
    }

    public List<FmeTaskPlan> getFmeTaskPlanListByFmesn(String businessUnit, Long fmesn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "fmesn", fmesn));
        return queryList(FmeTaskPlan.class, conditions);
    }
}
