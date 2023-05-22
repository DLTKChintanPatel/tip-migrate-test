// LINT_TAG 94DFA93E446A2CA5C789C817BB93D5E052A60B8B8191757519B12533309A4177
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.GtRepairCd;
import com.tiptech.tipqadatamodel.dto.GtRepairCdRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author SriHarsha
 */
@Repository(value = "GtRepairCdDAO")
@Transactional
public class GtRepairCdDAO extends BaseDAO {
    
     @Autowired
    private SessionFactory sessionFactory;

    public List<GtRepairCd> getRepair(List<String> businessUnits, GtRepairCdRequestDTO req) {

        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        if (!StringHelper.isNullorEmpty(req.getRepairCode())) {
            if (req.getRepairCode().contains("%") || req.getRepairCode().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "repairCode", req.getRepairCode()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "repairCode", req.getRepairCode()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getRepairDesc())) {
            if (req.getRepairDesc().contains("%") || req.getRepairDesc().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "repairDesc", req.getRepairDesc()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "repairDesc", req.getRepairDesc()));
            }
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));

        if(!StringHelper.isNullorEmpty(req.getStatus())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", req.getStatus()));
        }

        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "repairCode"));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "repairDesc"));

        return queryList(GtRepairCd.class, conditions, orders);

    }

    public GtRepairCd getRepair(String repairCode, String rstatus,List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "repairCode", repairCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rstatus));
        return querySingle(GtRepairCd.class, conditions);
    }

    public void saveOrUpdateRepair(GtRepairCd gtRepairCd, Boolean isNewRecord) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                // set RStatus?
                session.save(gtRepairCd);
            } else {
                session.update(gtRepairCd);
            }

            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }

    public void deleteRepair(GtRepairCd repair) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.delete(repair);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
}
