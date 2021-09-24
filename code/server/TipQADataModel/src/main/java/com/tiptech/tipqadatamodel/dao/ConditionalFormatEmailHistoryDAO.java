// LINT_TAG D5C414F0972AE7194DDF9D2A7670242E7D256DABA88E5FB8B03EA0094B9C1A98
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ConditionalFormatEmailHistory;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Repository(value = "ConditionalFormatEmailHistoryDAO")
@Transactional
public class ConditionalFormatEmailHistoryDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    
    public List<ConditionalFormatEmailHistory> getEmailHistoryByFormatId(long conditionalFormatId, String refTableName) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "conditionalFormatId", conditionalFormatId));
        if (refTableName != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "refTableName", refTableName));
        }
        return queryList(ConditionalFormatEmailHistory.class, conditions);
    }
    
    public boolean deleteAllHistoryByFormatId(long conditionalFormatId, String refTableName) {
        List<ConditionalFormatEmailHistory> historyList = getEmailHistoryByFormatId(conditionalFormatId, refTableName);
        
        Transaction tx = null;
        boolean result = true;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (historyList != null && historyList.size() > 0) {
                deleteObjects(historyList);
            } else {
                result = false;
            }
            
            tx.commit();
        } catch (Throwable e) {
            if (tx != null) {
                tx.rollback();
            }
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return result;
    }

    public boolean saveEmailHistory(ConditionalFormatEmailHistory emailHistory) throws Exception {
        boolean isSuccess = false;
        if (emailHistory != null) {
            isSuccess = saveOrUpdate(emailHistory);
        }
        
        return isSuccess;
    }
}
