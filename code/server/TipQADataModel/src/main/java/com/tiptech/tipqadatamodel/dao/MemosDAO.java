// LINT_TAG 4C7301AD45F114E3CDE5614EB09FE6279E942C8B9046589E439EDEFA318BAC5E
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcMemoHist;
import com.tiptech.tipqadatamodel.domain.AcMemoText;
import com.tiptech.tipqadatamodel.domain.AmMemoHist;
import com.tiptech.tipqadatamodel.domain.AmMemoText;
import com.tiptech.tipqadatamodel.domain.CaMemoText;
import com.tiptech.tipqadatamodel.domain.GMemoHist;
import com.tiptech.tipqadatamodel.domain.GMemoText;
import com.tiptech.tipqadatamodel.domain.IpMemoHist;
import com.tiptech.tipqadatamodel.domain.IpMemoText;
import com.tiptech.tipqadatamodel.domain.NcMemoHist;
import com.tiptech.tipqadatamodel.domain.NcMemoText;
import com.tiptech.tipqadatamodel.domain.RiMemoHist;
import com.tiptech.tipqadatamodel.domain.RiMemoText;
import com.tiptech.tipqadatamodel.domain.SnMemoHist;
import com.tiptech.tipqadatamodel.domain.SnMemoText;
import com.tiptech.tipqadatamodel.domain.SrMemoText;
import com.tiptech.tipqadatamodel.domain.facade.MemoTextIntfc;
import com.tiptech.tipqadatamodel.util.NextIdGenerator;
import com.tiptech.tipqadatamodel.util.NextIdGeneratorFactory;
import java.io.BufferedReader;
import java.sql.Clob;
import java.util.HashMap;
import java.util.Map;
import javax.sql.rowset.serial.SerialClob;
import org.apache.maven.shared.utils.StringUtils;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.StatelessSession;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "MemosDAO")
@Transactional
public class MemosDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private NextIdGeneratorFactory idFactory;

    private Map<String, Class> memoTextTableMap = new HashMap();

    public MemosDAO() {
        memoTextTableMap.put("IP_MEMO_HIST", IpMemoHist.class);
        memoTextTableMap.put("IP_MEMO_TEXT", IpMemoText.class);
        memoTextTableMap.put("NC_MEMO_TEXT", NcMemoText.class);
        memoTextTableMap.put("NC_MEMO_HIST", NcMemoHist.class);
        memoTextTableMap.put("G_MEMO_TEXT", GMemoText.class);
        memoTextTableMap.put("G_MEMO_HIST", GMemoHist.class);
        memoTextTableMap.put("SN_MEMO_TEXT", SnMemoText.class);
        memoTextTableMap.put("SN_MEMO_HIST", SnMemoHist.class);
        memoTextTableMap.put("AM_MEMO_TEXT", AmMemoText.class);
        memoTextTableMap.put("AM_MEMO_HIST", AmMemoHist.class);
        memoTextTableMap.put("SR_MEMO_TEXT", SrMemoText.class);
        memoTextTableMap.put("CA_MEMO_TEXT", CaMemoText.class);
        memoTextTableMap.put("RI_MEMO_TEXT", RiMemoText.class);
        memoTextTableMap.put("RI_MEMO_HIST", RiMemoHist.class);
        memoTextTableMap.put("AC_MEMO_TEXT", AcMemoText.class);
        memoTextTableMap.put("AC_MEMO_HIST", AcMemoHist.class);
    }

    private long getMemoSN(String moduleType, String rStatus, String businessUnit) {
        String tablename = moduleType + "_MEMO_TEXT";
        //TODO: use the NextID functionality somehow?
        if (rStatus != null) {}

        NextIdGenerator nidg = idFactory.getNextIdGenerator(tablename, businessUnit, "MTSN");
        StatelessSession session = sessionFactory.openStatelessSession();
        long nextId = nidg.getNext(session, 1).getNextId();
        return nextId;
    }

    public MemoTextIntfc getMemoText(String moduleType, String rStatus, String businessUnit, long mtsn) {
        return getMemoText(businessUnit, moduleType, rStatus, mtsn, false);
    }
    
    public MemoTextIntfc getMemoText(String businessUnit, String moduleType, String rStatus, long mtsn, boolean useHistory) {
        Session session = sessionFactory.getCurrentSession();
        return getMemoText(session, businessUnit, moduleType, rStatus, mtsn, useHistory);
    }

    public MemoTextIntfc getMemoText(Session session, String businessUnit, String moduleType, String rStatus, long mtsn, boolean useHistory) {
        StringBuilder sql = new StringBuilder(200);
        StringBuilder tableName = new StringBuilder(16);
        tableName.append(moduleType);
        if (useHistory) {
            tableName.append("_MEMO_HIST");
        } else if (!useHistory) {
            tableName.append("_MEMO_TEXT");
        }

        sql.append(" SELECT * FROM ");
        sql.append(tableName.toString());
        sql.append(" WHERE (BUSINESS_UNIT = :BUSINESS_UNIT)  ");
        sql.append("   and (mtsn = :MTSN)");
        if ( !useHistory && StringUtils.isNotBlank( rStatus ) ) {
            sql.append("   and (r_status = :RStatus)");
        }
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity((Class) memoTextTableMap.get(tableName.toString()));
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("MTSN", mtsn);
        if ( !useHistory && StringUtils.isNotBlank( rStatus ) ) {
            query.setParameter("RStatus", rStatus);
        }

        MemoTextIntfc memoBase = (MemoTextIntfc) query.uniqueResult();
        return memoBase;
    }
    
    public MemoTextIntfc getMemoTextAuditData(String businessUnit, String moduleType, String rStatus, long mtsn) {
        StringBuilder sql = new StringBuilder(200);
        StringBuilder tableName = new StringBuilder(16);
        tableName.append(moduleType);
        tableName.append("_MEMO_TEXT");
        
        sql.append(" SELECT * FROM ");
        sql.append(tableName.toString());
        sql.append(" WHERE (BUSINESS_UNIT = :BUSINESS_UNIT)  ");
        sql.append("   and (mtsn = :MTSN)");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.addEntity((Class) memoTextTableMap.get(tableName.toString()));
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("MTSN", mtsn);
        
        MemoTextIntfc memoBase = (MemoTextIntfc) query.uniqueResult();
        return memoBase;
    }
    
    public void deleteMemo(String moduleType, String businessUnit, long mtsn) {
        Session session = sessionFactory.getCurrentSession();
        deleteMemo(session, moduleType, businessUnit, mtsn);
    }

    public void deleteMemo(Session session, String moduleType, String businessUnit, long mtsn) {
        StringBuilder sb = new StringBuilder(200);
        sb.append("UPDATE ").append(moduleType).append("_MEMO_TEXT SET r_status = 'I' ");
        sb.append("	WHERE (BUSINESS_UNIT = :BUSINESS_UNIT)  ");
        sb.append("	and (mtsn = :MTSN)");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("MTSN", mtsn);

        query.executeUpdate();
    }

    private void insertMemo(String moduleType, String businessUnit, String text, long mtsn) {

        StringBuilder sb = new StringBuilder(200);
        sb.append("INSERT INTO ").append(moduleType).append("_MEMO_TEXT (mtsn, memo_text, r_status, Business_Unit) \n");
        sb.append("VALUES (:MTSN, :Txt, 'A', :BUSINESS_UNIT) \n");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("MTSN", mtsn);
        query.setParameter("Txt", text);
        query.executeUpdate();

    }
    
    private void insertMemo(String moduleType, String businessUnit, Clob text, long mtsn) {
        Session session = sessionFactory.getCurrentSession();
        insertMemo(session, moduleType, businessUnit, text, mtsn);
    }
    
    private void insertMemo(Session session, String moduleType, String businessUnit, Clob text, long mtsn) {

        StringBuilder sb = new StringBuilder(200);
        sb.append("INSERT INTO ").append(moduleType).append("_MEMO_TEXT (mtsn, memo_text, r_status, Business_Unit) \n");
        sb.append("VALUES (:MTSN, :Txt, 'A', :BUSINESS_UNIT) \n");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("MTSN", mtsn);
        query.setParameter("Txt", text);
        query.executeUpdate();
    }
    
    public long updateMemo(String moduleType, String text, String businessUnit, long mtsn) {
        //First delete the memo, if there is one
        if (mtsn > 0) {
            deleteMemo(moduleType, businessUnit, mtsn);
        }

        long memoSN = 0;

        if (text != null && !text.isEmpty()) {
            //Get a new memo sequence number
            memoSN = getMemoSN(moduleType, "", businessUnit);
            //Next insert the memo
            insertMemo(moduleType, businessUnit, text, memoSN);
        }

        //Based on the specs we don't do anything if the text is empty
        return memoSN;
    }
    
    public long updateMemo(Session session, String moduleType, String text, String businessUnit, long mtsn) throws Exception {
        //First delete the memo, if there is one
        if (mtsn > 0) {
            deleteMemo(session, moduleType, businessUnit, mtsn);
        }

        long memoSN = 0;

        if (StringUtils.isNotEmpty(text)) {
            //Get a new memo sequence number
            memoSN = getMemoSN(moduleType, "", businessUnit);
            //Next insert the memo
            Clob clob = new SerialClob(text.toCharArray());
            insertMemo(session, moduleType, businessUnit, clob, memoSN);
        }

        //Based on the specs we don't do anything if the text is empty
        return memoSN;
    }
    
    public String getMemoHistText(String moduleType, String businessUnit, long mtsn) throws Exception{
        if (moduleType == null || businessUnit == null){
            return "Invalid input.";
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT MEMO_TEXT \n");
        sql.append("FROM ").append(moduleType).append("_MEMO_HIST \n");
        sql.append("WHERE (mtsn = :MTSN) \n");
        sql.append("AND (business_unit=:BU) \n");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add parameters in:
        query.setParameter("MTSN", mtsn);
        query.setParameter("BU", businessUnit);
        //Execute query and convert response to String.
        Clob queryResult = (Clob)query.uniqueResult();
        //Check if there was a result:
        if (queryResult == null){
            return "";
        }
        //Convert Clob to String:
        StringBuilder resultString = new StringBuilder(2048);
        BufferedReader resultReader = new BufferedReader(queryResult.getCharacterStream());
        String resultLine;
        while ((resultLine=resultReader.readLine())!=null){
            resultString.append(resultLine);
            resultString.append(System.getProperty("line.separator"));
        }
        resultReader.close();
        return resultString.toString();
    }
    
    public long copyMemo(String srcModule, long srcMtsn, String srcBusinessUnit, String dstModule, String dstBusinessUnit) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        return copyMemo(session, srcModule, srcMtsn, srcBusinessUnit, dstModule, dstBusinessUnit);
    }
    
    public long copyMemo(Session session, String srcModule, long srcMtsn, String srcBusinessUnit, String dstModule, String dstBusinessUnit) throws Exception {
        long dstMtsn = 0;
        MemoTextIntfc res =  getMemoText(session, srcModule, null, srcBusinessUnit, srcMtsn, false);
        
        if (res.getMemoText() != null && res.getMemoText().length() > 0) {
            //Get a new memo sequence number
            dstMtsn = getMemoSN(dstModule, "", dstBusinessUnit);
            //Next insert the memo
            insertMemo(session, dstModule, dstBusinessUnit, res.getMemoText(), dstMtsn);
        }
        
        return dstMtsn;
    }
}
