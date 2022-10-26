// LINT_TAG 66B366533F0A97B8E1EA82CDB4421A49AECB9946C4E0C9BD62BF6DE3085617E1
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcMemoHist;
import com.tiptech.tipqadatamodel.domain.AcMemoText;
import com.tiptech.tipqadatamodel.domain.AmMemoHist;
import com.tiptech.tipqadatamodel.domain.AmMemoText;
import com.tiptech.tipqadatamodel.domain.ApqMemoHist;
import com.tiptech.tipqadatamodel.domain.ApqMemoText;
import com.tiptech.tipqadatamodel.domain.CaMemoText;
import com.tiptech.tipqadatamodel.domain.ChMemoHist;
import com.tiptech.tipqadatamodel.domain.ChMemoText;
import com.tiptech.tipqadatamodel.domain.CmMemoHist;
import com.tiptech.tipqadatamodel.domain.CmMemoText;
import com.tiptech.tipqadatamodel.domain.DmMemoHist;
import com.tiptech.tipqadatamodel.domain.DmMemoText;
import com.tiptech.tipqadatamodel.domain.FmeMemoHist;
import com.tiptech.tipqadatamodel.domain.FmeMemoText;
import com.tiptech.tipqadatamodel.domain.GMemoHist;
import com.tiptech.tipqadatamodel.domain.GMemoText;
import com.tiptech.tipqadatamodel.domain.GtMemoHist;
import com.tiptech.tipqadatamodel.domain.GtMemoText;
import com.tiptech.tipqadatamodel.domain.IpMemoHist;
import com.tiptech.tipqadatamodel.domain.IpMemoText;
import com.tiptech.tipqadatamodel.domain.NcMemoHist;
import com.tiptech.tipqadatamodel.domain.NcMemoText;
import com.tiptech.tipqadatamodel.domain.RiMemoHist;
import com.tiptech.tipqadatamodel.domain.RiMemoText;
import com.tiptech.tipqadatamodel.domain.RskMemoHist;
import com.tiptech.tipqadatamodel.domain.RskMemoText;
import com.tiptech.tipqadatamodel.domain.SnMemoHist;
import com.tiptech.tipqadatamodel.domain.SnMemoText;
import com.tiptech.tipqadatamodel.domain.SpcMemoHist;
import com.tiptech.tipqadatamodel.domain.SpcMemoText;
import com.tiptech.tipqadatamodel.domain.SrMemoText;
import com.tiptech.tipqadatamodel.domain.TcmMemoHist;
import com.tiptech.tipqadatamodel.domain.TcmMemoText;
import com.tiptech.tipqadatamodel.domain.TmMemoHist;
import com.tiptech.tipqadatamodel.domain.TmMemoText;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.domain.facade.MemoTextIntfc;
import com.tiptech.tipqadatamodel.util.TipUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.BufferedReader;
import java.sql.Clob;
import java.util.HashMap;
import java.util.Map;

@Repository(value = "MemosDAO")
public class MemosDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(MemosDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    private Map<String, Class> memoTextTableMap = new HashMap();

    public MemosDAO() {
        memoTextTableMap.put("IP_MEMO_HIST", IpMemoHist.class);
        memoTextTableMap.put("IP_MEMO_TEXT", IpMemoText.class);
        memoTextTableMap.put("NC_MEMO_TEXT", NcMemoText.class);
        memoTextTableMap.put("NC_MEMO_HIST", NcMemoHist.class);
        memoTextTableMap.put("G_MEMO_TEXT", GMemoText.class);
        memoTextTableMap.put("G_MEMO_HIST", GMemoHist.class);
        memoTextTableMap.put("DM_MEMO_TEXT", DmMemoText.class);
        memoTextTableMap.put("DM_MEMO_HIST", DmMemoHist.class);
        memoTextTableMap.put("SN_MEMO_TEXT", SnMemoText.class);
        memoTextTableMap.put("SN_MEMO_HIST", SnMemoHist.class);
        memoTextTableMap.put("AM_MEMO_TEXT", AmMemoText.class);
        memoTextTableMap.put("AM_MEMO_HIST", AmMemoHist.class);
        memoTextTableMap.put("SR_MEMO_TEXT", SrMemoText.class);
        memoTextTableMap.put("CA_MEMO_TEXT", CaMemoText.class);
        memoTextTableMap.put("CH_MEMO_TEXT", ChMemoText.class);
        memoTextTableMap.put("CH_MEMO_HIST", ChMemoHist.class);
        memoTextTableMap.put("RI_MEMO_TEXT", RiMemoText.class);
        memoTextTableMap.put("RI_MEMO_HIST", RiMemoHist.class);
        memoTextTableMap.put("AC_MEMO_TEXT", AcMemoText.class);
        memoTextTableMap.put("AC_MEMO_HIST", AcMemoHist.class);
        memoTextTableMap.put("GT_MEMO_TEXT", GtMemoText.class);
        memoTextTableMap.put("GT_MEMO_HIST", GtMemoHist.class);
        memoTextTableMap.put("TM_MEMO_TEXT", TmMemoText.class);
        memoTextTableMap.put("TM_MEMO_HIST", TmMemoHist.class);
        memoTextTableMap.put("SPC_MEMO_TEXT", SpcMemoText.class);
        memoTextTableMap.put("SPC_MEMO_HIST", SpcMemoHist.class);
        memoTextTableMap.put("TCM_MEMO_TEXT", TcmMemoText.class);
        memoTextTableMap.put("TCM_MEMO_HIST", TcmMemoHist.class);
        memoTextTableMap.put("APQ_MEMO_TEXT", ApqMemoText.class);
        memoTextTableMap.put("APQ_MEMO_HIST", ApqMemoHist.class);
        memoTextTableMap.put("RSK_MEMO_TEXT", RskMemoText.class);
        memoTextTableMap.put("RSK_MEMO_HIST", RskMemoHist.class);
        memoTextTableMap.put("FME_MEMO_TEXT", FmeMemoText.class);
        memoTextTableMap.put("FME_MEMO_HIST", FmeMemoHist.class);
        memoTextTableMap.put("CM_MEMO_TEXT", CmMemoText.class);
        memoTextTableMap.put("CM_MEMO_HIST", CmMemoHist.class);
    }

    private long getMemoSN(String moduleType, String businessUnit) {
        String tableName = moduleType + "_MEMO_TEXT";

        ZNextId zNext = getNext(tableName, businessUnit, "MTSN");

        long nextId = zNext.getNextId();
        return nextId;
    }
    
    private long getMemoHistSN(String moduleType, String businessUnit) {
        String tableName = moduleType + "_MEMO_HIST";

        ZNextId zNext = getNext(tableName, businessUnit, "MTSN");

        long nextId = zNext.getNextId();
        return nextId;
    }

    public MemoTextIntfc getMemoText(String moduleType, String rStatus, String businessUnit, long mtsn) {
        return getMemoText(businessUnit, moduleType, rStatus, mtsn, false);
    }

    @Transactional
    public MemoTextIntfc getMemoText(String businessUnit, String moduleType, String rStatus, long mtsn, boolean useHistory) {
        Session session = sessionFactory.getCurrentSession();
        return getMemoText(session, businessUnit, moduleType, rStatus, mtsn, useHistory);
    }

    public MemoTextIntfc getMemoText(Session session, String businessUnit, String moduleType, String rStatus, long mtsn, boolean useHistory) {
        StringBuilder sql = new StringBuilder(200);
        StringBuilder tableName = new StringBuilder(16);
        tableName.append(moduleType);
        if(useHistory) {
            tableName.append("_MEMO_HIST");
        } else if(!useHistory) {
            tableName.append("_MEMO_TEXT");
        }

        sql.append(" SELECT * FROM ");
        sql.append(tableName.toString());
        sql.append(" WHERE (BUSINESS_UNIT = :BUSINESS_UNIT)  ");
        sql.append("   and (mtsn = :MTSN)");
        if(!useHistory && StringUtils.isNotEmpty(rStatus)) {
            sql.append("   and (r_status = :RStatus)");
        }
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity((Class)memoTextTableMap.get(tableName.toString()));
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("MTSN", mtsn);
        if(!useHistory && StringUtils.isNotBlank(rStatus)) {
            query.setParameter("RStatus", rStatus);
        }

        MemoTextIntfc memoBase = (MemoTextIntfc)query.uniqueResult();
        return memoBase;
    }

    @Transactional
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
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity((Class)memoTextTableMap.get(tableName.toString()));
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("MTSN", mtsn);

        MemoTextIntfc memoBase = (MemoTextIntfc)query.uniqueResult();
        return memoBase;
    }

    @Transactional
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
    
    public int deleteHardMemo(Session session, String moduleType, String businessUnit, long mtsn) {
        StringBuilder sql = new StringBuilder(128);
        sql.append("DELETE FROM ").append(moduleType).append("_MEMO_TEXT  \n");
        sql.append("WHERE MTSN = :mtsn \n");
        sql.append("AND BUSINESS_UNIT = :bu ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("mtsn", mtsn);
        query.setParameter("bu", businessUnit);

        int cnt = query.executeUpdate();
        return cnt;
    }

//    @Transactional
//    private void insertMemo(String moduleType, String businessUnit, String text, long mtsn) {
//        Session session = sessionFactory.getCurrentSession();
//        
//        insertMemo(session, moduleType, businessUnit, text, mtsn);
//    }
    
    private void insertMemo(Session session, String moduleType, String businessUnit, String text, long mtsn) {
        StringBuilder sb = new StringBuilder(200);
        sb.append("INSERT INTO ").append(moduleType).append("_MEMO_TEXT (mtsn, memo_text, r_status, Business_Unit) \n");
        sb.append("VALUES (:MTSN, :Txt, 'A', :BUSINESS_UNIT) \n");
        
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("MTSN", mtsn);
        query.setParameter("Txt", text);
        query.executeUpdate();
    }
    
    @Transactional
    public long updateMemo(String moduleType, String text, String businessUnit, long mtsn) {
        //First delete the memo, if there is one
        Session session = sessionFactory.getCurrentSession();
        
        long memoSN = 0;

        if(text != null && !text.isEmpty()) {
            //Get a new memo sequence number
            memoSN = getMemoSN(moduleType, businessUnit);
            //Next insert the memo
            insertMemo(session, moduleType, businessUnit, text, memoSN);
        }

        if(mtsn > 0) {
            deleteMemo(session, moduleType, businessUnit, mtsn);
        }

        //Based on the specs we don't do anything if the text is empty
        return memoSN;
    }

    public long updateMemo(Session session, String moduleType, String text, String businessUnit, long mtsn) throws Exception {
        //First delete the memo, if there is one
        long memoSN = 0;

        if(StringUtils.isNotEmpty(text)) {
            //Get a new memo sequence number
            memoSN = getMemoSN(moduleType, businessUnit);
            insertMemo(session, moduleType, businessUnit, text, memoSN);
        }

        if(mtsn > 0) {
            deleteMemo(session, moduleType, businessUnit, mtsn);
        }

        //Based on the specs we don't do anything if the text is empty
        return memoSN;
    }
    
    @Transactional
    private void insertMemoHist(String moduleType, String businessUnit, String text, long mtsn) {
        Session session = sessionFactory.getCurrentSession();
        insertMemoHist(session, moduleType, businessUnit, text, mtsn);
    }
    
    private void insertMemoHist(Session session, String moduleType, String businessUnit, String text, long mtsn) {
        StringBuilder sb = new StringBuilder(200);
        sb.append("INSERT INTO ").append(moduleType).append("_MEMO_HIST (mtsn, memo_text, Business_Unit) \n");
        sb.append("VALUES (:MTSN, :Txt, :BUSINESS_UNIT) \n");
        
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("MTSN", mtsn);
        query.setParameter("Txt", text);
        query.executeUpdate();
    }
    
    @Transactional
    public long updateMemoHist(String moduleType, String text, String businessUnit) {
        long memoSN = 0;

        if(text != null && !text.isEmpty()) {
            //Get a new memo sequence number
            memoSN = getMemoHistSN(moduleType, businessUnit);
            //Next insert the memo
            insertMemoHist(moduleType, businessUnit, text, memoSN);
        }

        //Based on the specs we don't do anything if the text is empty
        return memoSN;
    }

    public long updateMemoHist(Session session, String moduleType, String text, String businessUnit) throws Exception {
        long memoSN = 0;
        
        if(StringUtils.isNotEmpty(text)) {
            //Get a new memo sequence number
            memoSN = getMemoHistSN(moduleType, businessUnit);
            insertMemoHist(session, moduleType, businessUnit, text, memoSN);
        }

        //Based on the specs we don't do anything if the text is empty
        return memoSN;
    }

    @Transactional
    public String getMemoHistText(String moduleType, String businessUnit, long mtsn) throws Exception {
        if(moduleType == null || businessUnit == null) {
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
        NativeQuery query = session.createNativeQuery(sql.toString());
        //Add parameters in:
        query.setParameter("MTSN", mtsn);
        query.setParameter("BU", businessUnit);
        //Execute query and convert response to String.
        Clob queryResult = (Clob)query.uniqueResult();
        //Check if there was a result:
        if(queryResult == null) {
            return "";
        }
        //Convert Clob to String:
        StringBuilder resultString = new StringBuilder(2048);
        BufferedReader resultReader = new BufferedReader(queryResult.getCharacterStream());
        String resultLine;
        while((resultLine = resultReader.readLine()) != null) {
            resultString.append(resultLine);
            resultString.append(System.getProperty("line.separator"));
        }
        resultReader.close();
        return resultString.toString();
    }

    @Transactional
    public long copyMemo(String srcModule, long srcMtsn, String srcBusinessUnit, String dstModule, String dstBusinessUnit) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        return copyMemo(session, srcModule, srcMtsn, srcBusinessUnit, dstModule, dstBusinessUnit);
    }

    public long copyMemo(Session session, String srcModule, long srcMtsn, String srcBusinessUnit, String dstModule, String dstBusinessUnit) throws Exception {
        long dstMtsn = 0;
        
        MemoTextIntfc res = (srcMtsn > 0 ? getMemoText(session, srcBusinessUnit, srcModule, null, srcMtsn, false) : null);
        
        if (res != null) {
            Clob txt = res.getMemoText();
            String text = TipUtils.clobToString(txt);
        
            if (txt != null && txt.length() > 0) {
                //Get a new memo sequence number
                dstMtsn = getMemoSN(dstModule, dstBusinessUnit);
                //Next insert the memo
                insertMemo(session, dstModule, dstBusinessUnit, text, dstMtsn);
            }
        }
        return dstMtsn;
    }
    
    @Transactional
    public long updateMemoUsingTransaction(String moduleType, String text, String businessUnit, long mtsn) {//Needs Testing
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        long memoSN = 0;
        
        try{
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if(text != null && !text.isEmpty()) {
                memoSN = getMemoSN(moduleType, businessUnit);
                insertMemo(session, moduleType, businessUnit, text, memoSN);
            }
            if(mtsn > 0) {
                deleteMemo(session, moduleType, businessUnit, mtsn);
            }
            tx.commit();
        }catch(Exception e){
            if(tx != null){
                tx.rollback();
            }
            throw e;
        }finally{
            session.close();
        }
        return memoSN;
    }

    @Transactional
    public void handleCancelledMemo(String moduleType, String businessUnit, long mtsnToActivate, long mtsnToDelete) {
        Session session = sessionFactory.getCurrentSession();

        deleteMemo(session, moduleType, businessUnit, mtsnToDelete);
        activateMemo(session, moduleType, businessUnit, mtsnToActivate);
    }

    public void activateMemo(Session session, String moduleType, String businessUnit, long mtsn) {
        StringBuilder sb = new StringBuilder(200);
        sb.append("UPDATE ").append(moduleType).append("_MEMO_TEXT SET R_STATUS = 'A' ");
        sb.append("	WHERE (BUSINESS_UNIT = :business_unit)  ");
        sb.append("	AND (MTSN = :mtsn)");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("business_unit", businessUnit);
        query.setParameter("mtsn", mtsn);

        query.executeUpdate();
    }

    @Transactional
    public void activateMemo(String moduleType, String businessUnit, long mtsn) {
        Session session = sessionFactory.getCurrentSession();
        activateMemo(session, moduleType, businessUnit, mtsn);
    }
}
