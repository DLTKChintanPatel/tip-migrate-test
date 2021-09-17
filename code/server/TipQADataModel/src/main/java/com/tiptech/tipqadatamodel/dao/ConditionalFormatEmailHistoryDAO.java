// LINT_TAG BA819AB440801164DE889FAB0BFE940C50736837E4A02BAF1FD80822C1629353
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ConditionalFormatEmailHistory;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Repository(value = "ConditionalFormatEmailHistoryDAO")
@Transactional
public class ConditionalFormatEmailHistoryDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    
    public List<ConditionalFormatEmailHistory> getEmailHistoryByFormatId(long conditionalFormatId, String refTableName) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT CONDTNL_FRMT_EMAIL_HIST.CONDTNL_FRMT_EMAIL_HIST_PK, \n");
        sql.append("        CONDTNL_FRMT_EMAIL_HIST.CONDITIONAL_FORMAT_ID, \n");
        sql.append("        CONDTNL_FRMT_EMAIL_HIST.REF_TABLE_NAME, \n");
        sql.append("        CONDTNL_FRMT_EMAIL_HIST.REF_TABLE_NAME_PK, \n");
        sql.append("        CONDTNL_FRMT_EMAIL_HIST.PROCESSED_DATE \n");
        sql.append("FROM CONDTNL_FRMT_EMAIL_HIST \n");
        sql.append("WHERE CONDTNL_FRMT_EMAIL_HIST.CONDITIONAL_FORMAT_ID = :conditionalFormatId \n");
        if (refTableName != null) {
            sql.append("AND CONDTNL_FRMT_EMAIL_HIST.REF_TABLE_NAME = :refTableName \n");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("conditionalFormatId", conditionalFormatId);
        if (refTableName != null) {
            query.setParameter("refTableName", refTableName);
        }

        List<Object[]> queryResponse = query.list();
        List<ConditionalFormatEmailHistory> results = new ArrayList();

        for(Object item[] : queryResponse) {
            ConditionalFormatEmailHistory emailHistory = new ConditionalFormatEmailHistory();
            int it = 0;
            emailHistory.setCndtnlFrmtEmailHistPk((item[it] != null) ? ((BigDecimal) item[it]).longValue() : 0);
            it++;
            emailHistory.setConditionalFormatId((item[it] != null) ? ((BigDecimal) item[it]).longValue() : 0);
            it++;
            emailHistory.setRefTableName((String) item[it]);
            it++;
            emailHistory.setRefTableNamePk((item[it] != null) ? ((BigDecimal) item[it]).longValue() : 0);
            it++;
            emailHistory.setProcessedDate((item[it] != null) ? (Date)item[it] : null);

            results.add(emailHistory);
        }

        return results;
    }
    
    public boolean deleteAllHistoryByFormatId(long conditionalFormatId, String refTableName) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("DELETE FROM CONDTNL_FRMT_EMAIL_HIST \n");
        sql.append("WHERE CONDTNL_FRMT_EMAIL_HIST.CONDITIONAL_FORMAT_ID = :conditionalFormatId \n");
        if (refTableName != null) {
            sql.append("AND CONDTNL_FRMT_EMAIL_HIST.REF_TABLE_NAME = :refTableName \n");
        }
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("conditionalFormatId", conditionalFormatId);
        if (refTableName != null) {
            query.setParameter("refTableName", refTableName);
        }
        
        int count = query.executeUpdate();
        return count > 0;
    }

    public boolean saveEmailHistory(ConditionalFormatEmailHistory emailHistory) throws Exception {
        Transaction tx = null;
        boolean isSuccess = false;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            session.save(emailHistory);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (IllegalArgumentException ex) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(ex);
            throw exception;
        } finally {
            session.close();
        }
        
        return isSuccess;
    }
}
