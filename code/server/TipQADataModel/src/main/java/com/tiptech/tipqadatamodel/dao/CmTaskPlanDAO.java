// LINT_TAG 982EE09CFFDF3A8D42AA55F1CBFB795846149966E5FD320FBD232ED2813C4BDF
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.CmTaskPlan;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Repository(value = "CmTaskPlanDAO")
@Transactional
public class CmTaskPlanDAO extends BaseDAO {
//    final static Logger logger = LogManager.getLogger(CmTaskPlanDAO.class);
//
//    @Autowired
//    private SessionFactory sessionFactory;

//    public List<CmTaskPlan> getCmTaskPlanListForEscalation(String businessUnit) {
//        List<QueryCondition> queryConditionList = new ArrayList<>();
//        queryConditionList.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
//        queryConditionList.add(new QueryCondition(ConditionType.NOT_NULL, "nextEscDate", null));
//        return queryList(CmTaskPlan.class, queryConditionList);
//    }
//
//    public void saveOrUpdateCmTaskPlan(CmTaskPlan cmTaskPlan) {
//        Transaction tx = null;
//        ZNextId zNextId = null;
//        if(cmTaskPlan.getTpsn() == 0) {
//            zNextId = getNext("CM_TASK_PLAN", cmTaskPlan.getBusinessUnit(), "TPSN");
//            cmTaskPlan.setTpsn(zNextId.getNextId());
//        }
//        Session session = sessionFactory.openSession();
//        try {
//            tx = session.beginTransaction();
//            saveOrUpdateCmTaskPlan(session, cmTaskPlan);
//            tx.commit();
//        }catch (Exception e) {
//            if(tx != null) {
//                tx.rollback();
//            }
//            throw e;
//        } finally {
//            session.close();
//        }
//    }
//
//    public void saveOrUpdateCmTaskPlan(Session session, CmTaskPlan cmTaskPlan) {
//        ZNextId zNextIdCm;
//        if(cmTaskPlan.getTpsn() == 0){
//            zNextIdCm = getNext("CM_TASK_PLAN", cmTaskPlan.getBusinessUnit(), "TPSN");
//            cmTaskPlan.setTpsn(zNextIdCm.getNextId());
//        }
//        CmTaskPlanHist cmTaskPlanHist = new CmTaskPlanHist();
//        copyProperties(cmTaskPlan, cmTaskPlanHist);
//        session.saveOrUpdate(cmTaskPlan);
//        session.save(cmTaskPlanHist);
//    }

    public List<CmTaskPlan> getCmTaskPlanListByCmsn(String businessUnit, Long cmsn) {
        return getCmTaskPlanListByCmsn(null, businessUnit, cmsn);
    }

    public List<CmTaskPlan> getCmTaskPlanListByCmsn(Session session, String businessUnit, Long cmsn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "cmsn", cmsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return session != null ? queryList(CmTaskPlan.class, conditions, session) : queryList(CmTaskPlan.class, conditions);
    }

//    public void saveOrUpdateCmTaskPlanList(List<CmTaskPlan> cmTaskPlanList) {
//        Transaction tx = null;
//        Session session = sessionFactory.openSession();
//        try {
//            tx = session.beginTransaction();
//            for (CmTaskPlan cmTaskPlan : cmTaskPlanList) {
//                saveOrUpdateCmTaskPlan(session, cmTaskPlan);
//            }
//            tx.commit();
//        }catch (Exception e) {
//            if(tx != null) {
//                tx.rollback();
//            }
//            throw e;
//        } finally {
//            session.close();
//        }
//    }
}
