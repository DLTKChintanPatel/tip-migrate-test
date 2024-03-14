// LINT_TAG 18D74A4A9F7D35E1723D46E1E664CDF7CD5400BF4590F294C2ECC82C41A56D5A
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
