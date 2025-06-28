// LINT_TAG 77504C4B0186642CC7EABAD35D16743E4CDC97353C57B314CB4948EB3BEC3391
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SnSpecInstReviewHist;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Repository(value = "SnSpecInstReviewHistDAO")
public class SnSpecInstReviewHistDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(SnSpecInstReviewHistDAO.class);

    @Transactional
    public SnSpecInstReviewHist getSnSpecInstReviewHist(SnSpecInstReviewHist req) {
        return getSnSpecInstReviewHist(sessionFactory.getCurrentSession(), req);
    }

    public SnSpecInstReviewHist getSnSpecInstReviewHist(Session session, SnSpecInstReviewHist req) {
        return getSnSpecInstReviewHist(session, req.getWorkOrder(),
                req.getStepOrder(),
                req.getStepOrderSub(),
                req.getOperationCode(),
                req.getAcknowledgedBy(),
                req.getBusinessUnit());
    }
    @Transactional
    public SnSpecInstReviewHist getSnSpecInstReviewHist(String workOrder,
                                                           long stepOrder,
                                                           long stepOrderSub,
                                                           String operationCode,
                                                           String acknowledgedBy,
                                                           String businessUnit) {
        return getSnSpecInstReviewHist(sessionFactory.getCurrentSession(),
                workOrder, stepOrder, stepOrderSub, operationCode, acknowledgedBy, businessUnit);
    }
    public SnSpecInstReviewHist getSnSpecInstReviewHist(Session session,
                                                        String workOrder,
                                                        long stepOrder,
                                                        long stepOrderSub,
                                                        String operationCode,
                                                        String acknowledgedBy,
                                                        String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrder", stepOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrderSub", stepOrderSub));
        conditions.add(new QueryCondition(ConditionType.EQ, "acknowledgedBy", acknowledgedBy));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        return querySingle(session, SnSpecInstReviewHist.class, conditions);
    }

    public boolean saveOrUpdateSnSpecInstReviewHist(SnSpecInstReviewHist snSpecInstReviewHist) throws Exception {
        Transaction tx = null;
        Boolean isSuccess = false;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            SnSpecInstReviewHist dbObject = getSnSpecInstReviewHist(session, snSpecInstReviewHist);
            if(dbObject == null) {
                session.saveOrUpdate(snSpecInstReviewHist);
                tx.commit();
                isSuccess = true;
            } else {
                throw new Exception("DUPLICATE_ACKNOWLEDGMENT");
            }
        } catch (Exception ex) {
            if(tx != null) {
                tx.rollback();
            }
            throw ex;
        } finally {
             session.close();
        }
        return isSuccess;
    }
}
