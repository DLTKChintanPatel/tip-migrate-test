package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.util.NextIdGenerator;
import com.tiptech.tipqadatamodel.util.NextIdGeneratorFactory;
import static java.sql.JDBCType.NULL;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class MemosDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private NextIdGeneratorFactory idFactory;
    
    private long getMemoSN(String moduleType, String rStatus, String businessUnit)
    {
        String tablename = moduleType + "_MEMO_TEXT";
        //TODO: use the NextID functionality somehow?
        
        NextIdGenerator nidg = idFactory.getNextIdGenerator(tablename, businessUnit, "MTSN");
        Session session = sessionFactory.getCurrentSession();
        return nidg.getNext(session).getNextId();
    }
    
    public String getMemoText(String moduleType, String rStatus, String businessUnit, long mtsn) {
        return getMemoText(moduleType, rStatus, businessUnit, mtsn, false);
    }
    
    public String getMemoText(String moduleType, String rStatus, String businessUnit, long mtsn, boolean useHistory)
    {
        if (mtsn == 0)
            return "";
        
        StringBuilder sb = new StringBuilder(200);
        sb.append("SELECT MEMO_TEXT");
        sb.append("  FROM :MODULE_TYPE"  );
        if (useHistory) {
            sb.append("_MEMO_HIST_TEXT");
        } else {
            sb.append("_MEMO_TEXT");
        }
        sb.append(" WHERE (BUSINESS_UNIT = :BUSINESS_UNIT)  ");
        sb.append("   and (mtsn = :MTSN)");
        sb.append("   and (r_status = :RStatus)");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("MTSN", mtsn);
        query.setParameter("MODULE_TYPE", moduleType);
        query.setParameter("RStatus", rStatus);

        if (query.uniqueResult() == NULL){
            return "";
        } else {
            return query.uniqueResult().toString();   
        }
    }
    
    public void deleteMemo(String moduleType, String businessUnit, long mtsn)
    {
        StringBuilder sb = new StringBuilder(200);
        sb.append("UPDATE :MODULE_TYPE");
        sb.append("_MEMO_TEXT SET r_status = 'I' ");
        sb.append("	WHERE (BUSINESS_UNIT = :BUSINESS_UNIT)  ");
        sb.append("	and (mtsn = :MTSN)");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("MTSN", mtsn);
        query.setParameter("MODULE_TYPE", moduleType);

        query.executeUpdate();
    }
    
    private void insertMemo(String moduleType, String businessUnit, String text, long mtsn)
    {
        
        StringBuilder sb = new StringBuilder(200);
        sb.append("INSERT INTO :MODULE_TYPE");
        sb.append("_MEMO_TEXT (mtsn, memo_text, r_status, Business_Unit) ");
        sb.append("	VALUES (:MTSN, :Txt, 'A', :BUSINESS_UNIT)");
        sb.append("	and (mtsn = :MTSN)");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("MTSN", mtsn);
        query.setParameter("MODULE_TYPE", moduleType);
        query.setParameter("Txt", text);

        query.executeUpdate();

    }

    public long updateMemo(String moduleType, String text, String businessUnit, long mtsn)
    {
        //First delete the memo, if there is one
        deleteMemo(moduleType, businessUnit, mtsn);
        
        long memoSN = 0;
        
        if (!text.isEmpty())
        {
            //Get a new memo sequence number
            memoSN = getMemoSN(moduleType, "", businessUnit);
            //Next insert the memo
            insertMemo(moduleType, businessUnit, text, memoSN);
        }
        
        //Based on the specs we don't do anything if the text is empty
        return memoSN;
    }
}
