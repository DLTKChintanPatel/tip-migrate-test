// LINT_TAG BD44AFB6C84B81BB05417F8F869A8B46C47C6D3DC83E7181F0D2747A22FEAB5F
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SfeWorkOrderPriority;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "SfeWorkOrderPriorityDAO")
@Transactional
public class SfeWorkOrderPriorityDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(SfeWorkOrderPriorityDAO.class);

    @Autowired
    private SessionFactory sessionFactory;
    
    public SfeWorkOrderPriority getSfeWorkOrderPriority(String priority, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "priority", priority));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(SfeWorkOrderPriority.class, conditions);
    }

    public SfeWorkOrderPriority getSfeWorkOrderPriorityWithPK(long sfeWorkOrderPriorityPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "sfeWorkOrderPriorityPk", sfeWorkOrderPriorityPk));
        return querySingle(SfeWorkOrderPriority.class, conditions);
    }
    
    public List<SfeWorkOrderPriority> getSfeWorkOrderPriorityList(String priority, String RStatus, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        if (!StringHelper.isNullorEmpty(priority)) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "priority", priority));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(SfeWorkOrderPriority.class, conditions);
    }
    
    public boolean saveOrUpdateSfeWorkOrderPriority(SfeWorkOrderPriority sfeWorkOrderPriority, boolean isNew) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess = false;
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            if (isNew) {
                session.save(sfeWorkOrderPriority);
            } else {
                session.update(sfeWorkOrderPriority);
            }
            transaction.commit();
            session.close();
            isSuccess = true;
        } catch(Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }
}