//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.IpRecord;
import com.tiptech.tipqadatamodel.domain.IpRecordAudit;
import com.tiptech.tipqadatamodel.domain.IpTransact;
import com.tiptech.tipqadatamodel.domain.NcPwadmin;
import com.tiptech.tipqadatamodel.domain.NcSerialMaster;
import com.tiptech.tipqadatamodel.domain.NclineCls;
import com.tiptech.tipqadatamodel.domain.NclineClsHist;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.NCLetterDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.apache.commons.beanutils.BeanUtils;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "NonconformanceClosureDAO")
@Transactional
public class NonconformanceClosureDAO extends BaseDAO{

    public Nonconform getNonconformanceInfo(String businessUnit, String ncNumber) throws Exception{
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(Nonconform.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("ncnumber", ncNumber));
        Nonconform nonconform = (Nonconform)cr.uniqueResult();
        return nonconform;
    }
    
    public List<NCLetterDTO> getNonconformanceLetterInfo(String businessUnit, String masterBusinessUnit, Long ncsn) throws Exception{
        if (businessUnit == null){
            return null;//Malformed input.
        }
        if (ncsn == null){
            ncsn = (long)0;
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT NCL.NC_LETTER, NCL.LINE_QTY, NCL.DEFECT_QTY, NCL.DEFECT_CODE, GDFC.DEF_LONG_DESC, ");
        sql.append("NCL.PROCESS_CODE, GPC.PROCESS_DESC, NCL.DEFECT_LOCATION, NCD.DISP_PN, NCD.DISP_PN_SN, ");
        sql.append("NCD.REFERENCE_DESIGNATOR, NCD.CHILD_DOC_NCSN, NCD.LINE_QTY AS NCD_LINE_QTY, NCD.COST_OF_QUALITY, ");
        sql.append("NCD.DISPOSITION, GDC.DIS_LONG_DESC, NCD.CAUSE_CODE, GCC.CAUSE_LONG_DESC, NCD.DETAIL_TASK_PLAN_REQ, ");
        sql.append("NCLS.PHYSICAL_QTY, NCD.DISP_MTSN, NCLS.CLOSE_MTSN, NCLS.ATTACHMENT_GRP, NCLS.NCLINE_CLS_PK, ");
        sql.append("NCLS.LINE_NUMBER, NCL.NCLINE_MTSN, NCL.ATTACHMENT_GRP as NCLINE_ATTACHMENT_GRP, ");
        sql.append("NCD.ATTACHMENT_GRP as NCLINED_ATTACHMENT_GRP, ");
        sql.append("(SELECT NC_STATUS FROM NONCONFORM N WHERE N.NCSN = NCD.CHILD_DOC_NCSN AND N.BUSINESS_UNIT = NCD.BUSINESS_UNIT) AS CHILD_STATUS, ");
        sql.append("NCLS.REVISION \n");
        sql.append("FROM NCLINE NCL \n");
        sql.append("LEFT OUTER JOIN G_DEFECT_CODES GDFC \n");
        sql.append("  ON (GDFC.DEFECT_CODE = NCL.DEFECT_CODE) \n");
        sql.append("  AND (GDFC.BUSINESS_UNIT IN (:businessUnit, :masterBusinessUnit)) \n");
        sql.append("LEFT OUTER JOIN G_PROCESS_CODES GPC \n");
        sql.append("  ON (GPC.PROCESS_CODE = NCL.PROCESS_CODE) \n");
        sql.append("  AND (GPC.BUSINESS_UNIT IN (:businessUnit, :masterBusinessUnit)) \n");
        sql.append("LEFT JOIN NCLINE_D NCD \n");
        sql.append("  ON (NCD.NCSN = NCL.NCSN) \n");
        sql.append("  AND (NCD.BUSINESS_UNIT = NCL.BUSINESS_UNIT) \n");
        sql.append("  AND (NCD.NC_LETTER = NCL.NC_LETTER) \n");
        sql.append("LEFT OUTER JOIN G_DISP_CODES GDC \n");
        sql.append("  ON (GDC.DIS_CODE = NCD.DISPOSITION) \n");
        sql.append("  AND (GDC.BUSINESS_UNIT IN (:businessUnit, :masterBusinessUnit)) \n");
        sql.append("LEFT OUTER JOIN G_CAUSE_CODES GCC \n");
        sql.append("  ON (GCC.CAUSE_CODE = NCD.CAUSE_CODE) \n");
        sql.append("  AND (GCC.BUSINESS_UNIT IN (:businessUnit, :masterBusinessUnit)) \n");
        sql.append("  LEFT JOIN NCLINE_CLS NCLS ON (NCLS.NCSN = NCL.NCSN) \n");
        sql.append("  AND (NCLS.NC_LETTER = NCL.NC_LETTER) \n");
        sql.append("  AND (NCLS.BUSINESS_UNIT = NCL.BUSINESS_UNIT) \n");
        sql.append("  AND (NCLS.LINE_NUMBER = NCD.LINE_NUMBER) \n");
        sql.append("WHERE NCL.NCSN = :ncsn \n");
        sql.append("AND NCL.BUSINESS_UNIT = :businessUnit \n");
        sql.append("ORDER BY NCL.NC_LETTER, NCLS.LINE_NUMBER \n");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        System.out.println("SQL QUERY  "+sql.toString());
        //Add parameters in:
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("masterBusinessUnit", masterBusinessUnit);
        query.setParameter("ncsn", ncsn);
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        //Convert query response to return type:
        Map<String, List<String>> letterSerials = getLettersSerialNumbers(session, ncsn, businessUnit);
        List<NCLetterDTO> response = new ArrayList();
        for (Object[] queryResponse : queryResponseList) {
            NCLetterDTO dto = new NCLetterDTO(queryResponse);
            List<String> serials = letterSerials.get(dto.getNcLetter());
            if (serials == null) {
                serials = new ArrayList<>();
            }
            dto.setSerialNumbers(serials);
            response.add(dto);
        }
        return response;
    }
    
    //TODO need list of serials/letters so we can determine if a letter should be added to a serial
    private Map<String, List<String>> getLettersSerialNumbers(Session session, long ncsn, String busUnit) {
        Map<String, List<String>> response = new HashMap<>();
        Map<String, Set<String>> sets = new HashMap<>();
        
        // try nc_serial_cls first
        List<String> qlist = new ArrayList<>();
        qlist.add("select m.sn, c.nc_letter from nc_serial_cls c inner join nc_serial_master m on m.ncsn = c.ncsn and m.business_unit = c.business_unit and m.nc_transact_sn = c.nc_transact_sn where m.ncsn = :ncsn and m.business_unit = :busUnit");
        qlist.add("select m.sn, c.nc_letter from nc_serial_disp c inner join nc_serial_master m on m.ncsn = c.ncsn and m.business_unit = c.business_unit and m.nc_transact_sn = c.nc_transact_sn where m.ncsn = :ncsn and m.business_unit = :busUnit");
        qlist.add("select m.sn, c.nc_letter from nc_serial_create c inner join nc_serial_master m on m.ncsn = c.ncsn and m.business_unit = c.business_unit and m.nc_transact_sn = c.nc_transact_sn where m.ncsn = :ncsn and m.business_unit = :busUnit");
        
        List<Object[]> queryResponseList = null;
        for (String sql : qlist) {
            NativeQuery query = session.createNativeQuery(sql);
            query.setParameter("ncsn", ncsn);
            query.setParameter("busUnit", busUnit);
            queryResponseList = query.list();
            if (queryResponseList != null && !queryResponseList.isEmpty()) {
                break;
            }
        }
        
        if (queryResponseList != null && !queryResponseList.isEmpty()) {
            for (Object[] item : queryResponseList) {
                String key = (String) item[1];
                String ser = (String) item[0];
                Set<String> list = sets.get(key);
                if (list == null) {
                    list = new HashSet<>();
                    sets.put(key, list);
                }
                list.add(ser);
            }
        }
        for (Map.Entry<String, Set<String>> entry : sets.entrySet()) {
            response.put(entry.getKey(), new ArrayList<>(entry.getValue()));
        }
        return response;
    }

    
    public void populateNCLetterSerials(String businessUnit, Long ncsn, NCLetterDTO ncLetter) throws Exception{
        if (businessUnit == null || ncsn == null || ncLetter.getNcLetter() == null || ncLetter.getLineNumber() == null){
            return;//Malformed input.
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT M.SN \n");
        sql.append("FROM NC_SERIAL_CLS C, NC_SERIAL_MASTER M \n");
        sql.append("WHERE M.NCSN = C.NCSN \n");
        sql.append("AND M.NC_TRANSACT_SN = C.NC_TRANSACT_SN \n");
        sql.append("AND M.BUSINESS_UNIT = C.BUSINESS_UNIT \n");
        sql.append("AND C.NCSN = :ncsn \n");
        sql.append("AND C.BUSINESS_UNIT = :businessUnit \n");
        sql.append("AND C.NC_LETTER = :ncLetter \n");
        sql.append("AND C.LINE_NUMBER = :lineNumber \n");
        sql.append("ORDER BY C.NC_TRANSACT_SN \n");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        //Add parameters in:
        query.setParameter("ncsn", ncsn);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("ncLetter", ncLetter.getNcLetter());
        query.setParameter("lineNumber", ncLetter.getLineNumber());
        //Execute query and get response:
        List<String> queryResponseList = query.list();
        ncLetter.setSerialNumbers(queryResponseList);
    }
    
    public String getHighestLetter(List<NCLetterDTO> ncLetters) throws Exception{
        String highestLetter = "";
        String highestNumber = "";
        for (NCLetterDTO ncLetter : ncLetters){
            if (highestLetter.compareTo(ncLetter.getNcLetter()) < 0){
                highestLetter = ncLetter.getNcLetter();
            }
            if (highestLetter.compareTo(ncLetter.getNcLetter()) == 0) {
                if (ncLetter.getLineNumber() != null && highestNumber.compareTo(ncLetter.getLineNumber().toString()) < 0){
                    highestNumber = ncLetter.getLineNumber().toString();
                }
            }     
        }
        return highestLetter+highestNumber;
    }
    
    public NcPwadmin getPWAdminSecurity(String businessUnit, List<String> securityGroupsList) throws Exception{
        if (businessUnit == null || securityGroupsList == null){
            return null;//Malformed input.
        }
        StringBuilder securityGroups = new StringBuilder(2048);   
        for (int i=0; i<securityGroupsList.size(); i++){
            if (i<securityGroupsList.size()-1){
                securityGroups.append("'").append(securityGroupsList.get(i)).append("', ");
            } else {
                securityGroups.append("'").append(securityGroupsList.get(i)).append("'");
            }
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT * \n");
        //sql.append("SELECT ALLOW_EDIT_KEY_TASK_DATA, ALLOW_DOCUMENT_CREATION, ALW_REASSIGN, ALLOW_PROC_WCL \n");
        sql.append("FROM NC_PWADMIN \n");
        sql.append("WHERE (SECURITY_GROUP IN (").append(securityGroups).append(")) and (BUSINESS_UNIT = :businessUnit) \n");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        //Add class and parameters in:
        query.addEntity(NcPwadmin.class);
        query.setParameter("businessUnit", businessUnit);
        //Execute query:
        List<NcPwadmin> ncPwadminList = query.list();
        //Consolidate results:
        NcPwadmin consolidatedAdmin = PropertyHelper.consolidateSecurityProperties(ncPwadminList, NcPwadmin.class);
        return consolidatedAdmin;
    }
    
    public List<NcSerialMaster> getNcSerialMasters(long ncsn, String aBusinessUnit) throws Exception{
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(NcSerialMaster.class);
        cr.add(Restrictions.eq("ncsn", ncsn));
        cr.add(Restrictions.eq("businessUnit", aBusinessUnit));
        List<NcSerialMaster> result = cr.list();
        return result;
    }
    
    public Boolean updateNCLineCls(long ncLineClsPk, Long closeMtsn, String isTextRevised, long revision, String loginId, long attachmentGrp, Date dateRevised) throws Exception{
        boolean updateResult = false;
        
        if (isTextRevised != null && loginId != null) {
            
           /** Retrieve the appropriate NCLINE_CLS record */
            Session session = sessionFactory.getCurrentSession();
            Criteria cr = session.createCriteria(NclineCls.class);
            cr.add(Restrictions.eq("nclineClsPk", ncLineClsPk));
            NclineCls ncLineClsRecord = (NclineCls)cr.uniqueResult();
            
            /** Update the appropriate NCLINE_CLS record with the passed values in memory and database */
            ncLineClsRecord.setCloseMtsn(closeMtsn);
            ncLineClsRecord.setIsAttachmentRevised(ncLineClsRecord.getAttachmentGrp() != attachmentGrp ? "T" : "F");  //JPC 4/8/16 ID#32305 
            ncLineClsRecord.setAttachmentGrp(attachmentGrp);
            ncLineClsRecord.setIsTextRevised(isTextRevised);
            ncLineClsRecord.setRevision(revision);
            ncLineClsRecord.setLoginid(loginId);
            ncLineClsRecord.setNdate(dateRevised);
            
            updateResult = commitChanges(ncLineClsRecord);
            if(updateResult) {
                /** Update Audit Trail */
                NclineClsHist auditTrailRecord = new NclineClsHist();
                BeanUtils.copyProperties(auditTrailRecord, ncLineClsRecord);
                /** 
                 * NOTE : If the audit trail record commit fails, we are not panicking and throwing an exception
                 * or changing the return value to false. This is due to the way we have architected the legacy product  - We do our
                 * best to update Audit Trail record and if the update fails, we move on.
                 */
                commitChanges(auditTrailRecord);
            }
        }
        return updateResult;
    }
    
    public Boolean isTaskPlanComplete(String businessUnit, String masterBusinessUnit, Long ncsn) throws Exception{
        if (businessUnit == null || ncsn == null){
            return false;//Malformed input.
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT COUNT(*) \n");
        sql.append("FROM NC_TASK_PLAN, NC_TASK_CODE \n");
        sql.append("WHERE NC_TASK_PLAN.TASK_CODE = NC_TASK_CODE.TASK_CODE \n");
        sql.append("AND NC_TASK_CODE.BUSINESS_UNIT IN (NC_TASK_PLAN.BUSINESS_UNIT, :masterBusinessUnit) \n");
        sql.append("AND (((NC_TASK_PLAN.TASK_COMPLETE = 'F') \n");
        sql.append("  AND ((NC_TASK_CODE.TASK_PLAN_TYPE = 'T') \n");
        sql.append("    OR (NC_TASK_CODE.TASK_PLAN_TYPE = 'B'))) \n");
        sql.append("  OR ((NC_TASK_PLAN.INSPECT_COMPLETE = 'F') \n");
        sql.append("    AND ((NC_TASK_CODE.TASK_PLAN_TYPE = 'I') \n");
        sql.append("    OR (NC_TASK_CODE.TASK_PLAN_TYPE = 'B')))) \n");
        sql.append("AND NC_TASK_PLAN.NCSN IN ( \n");
        sql.append("  SELECT NCSN \n");
        sql.append("  FROM NCLINE_D \n");
        sql.append("  WHERE NCSN = NC_TASK_PLAN.NCSN \n");
        sql.append("  AND NC_LETTER = NC_TASK_PLAN.NC_LETTER \n");
        sql.append("  AND LINE_NUMBER = NC_TASK_PLAN.LINE_NUMBER \n");
        sql.append("  AND BUSINESS_UNIT = NC_TASK_PLAN.BUSINESS_UNIT) \n");
        sql.append("AND NC_TASK_PLAN.NCSN = :ncsn \n");
        sql.append("AND NC_TASK_PLAN.BUSINESS_UNIT in (:businessUnit, :masterBusinessUnit) \n");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        //Add parameters in:
        query.setParameter("ncsn", ncsn);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("masterBusinessUnit", masterBusinessUnit);
//        return ((BigDecimal) query.uniqueResult() == BigDecimal.ZERO);
        long value = ((Number)query.uniqueResult()).longValue();
        return (value == 0);  
    }
    
    public List<String[]> getAffectedNCSerials(String businessUnit, String masterBusinessUnit, Long ncsn){
        if (businessUnit == null || ncsn == null){
            return null;//Malformed input.
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT G_DISP_CODES.MRP_DIS_CODE, NC_SERIAL_MASTER.SN \n");
        sql.append("FROM NCLINE_D \n");
        sql.append("  LEFT JOIN G_DISP_CODES ON (NCLINE_D.DISPOSITION=G_DISP_CODES.DIS_CODE) \n");
        sql.append("  AND (G_DISP_CODES.BUSINESS_UNIT IN (:businessUnit, :masterBusinessUnit)), NC_SERIAL_CLS, NC_SERIAL_MASTER \n");
        sql.append("WHERE (NCLINE_D.NCSN = :ncsn) \n");
        sql.append("AND (G_DISP_CODES.R_STATUS = 'A') \n");
        sql.append("AND ((NCLINE_D.NCSN = NC_SERIAL_CLS.NCSN) \n");
        sql.append("  AND (NCLINE_D.NC_LETTER = NC_SERIAL_CLS.NC_LETTER) \n");
        sql.append("  AND (NCLINE_D.LINE_NUMBER = NC_SERIAL_CLS.LINE_NUMBER)) \n");
        sql.append("AND ((NC_SERIAL_MASTER.NC_TRANSACT_SN = NC_SERIAL_CLS.NC_TRANSACT_SN) \n");
        sql.append("  AND (NC_SERIAL_MASTER.BUSINESS_UNIT = NC_SERIAL_CLS.BUSINESS_UNIT)) \n");
        sql.append("AND (NC_SERIAL_MASTER.MOD_LINK_TRANSACT_SN > 0) \n");
        sql.append("AND (NCLINE_D.BUSINESS_UNIT = NC_SERIAL_CLS.BUSINESS_UNIT) \n");
        sql.append("AND (NCLINE_D.BUSINESS_UNIT = :businessUnit) \n");
        sql.append("ORDER BY NC_SERIAL_MASTER.SN \n");
        /* this should be moved to all new format
        sql.append("SELECT G_DISP_CODES.MRP_DIS_CODE, NC_SERIAL_MASTER.SN \n);
        sql.append("FROM NCLINE_D \n);
        sql.append("LEFT JOIN G_DISP_CODES ON (NCLINE_D.DISPOSITION=G_DISP_CODES.DIS_CODE) \n);
        sql.append("  AND (G_DISP_CODES.BUSINESS_UNIT IN (:businessUnit, :masterBusinessUnit)) \n);
        sql.append("  AND (G_DISP_CODES.R_STATUS = 'A') \n);
        sql.append("INNER JOIN NC_SERIAL_CLS ON (NCLINE_D.NCSN = NC_SERIAL_CLS.NCSN) \n);
        sql.append("  AND (NCLINE_D.NC_LETTER = NC_SERIAL_CLS.NC_LETTER) \n);
        sql.append("  AND (NCLINE_D.LINE_NUMBER = NC_SERIAL_CLS.LINE_NUMBER) \n);
        sql.append("  AND (NCLINE_D.BUSINESS_UNIT = NC_SERIAL_CLS.BUSINESS_UNIT)\n);
        sql.append("INNER JOIN NC_SERIAL_MASTER ON (NC_SERIAL_MASTER.NC_TRANSACT_SN = NC_SERIAL_CLS.NC_TRANSACT_SN) \n);
        sql.append("  AND (NC_SERIAL_MASTER.BUSINESS_UNIT = NC_SERIAL_CLS.BUSINESS_UNIT) \n);
        sql.append("  AND (NC_SERIAL_MASTER.MOD_LINK_TRANSACT_SN > 0)\n);
        sql.append("WHERE (NCLINE_D.NCSN = :ncsn) \n);
        sql.append("AND (NCLINE_D.BUSINESS_UNIT = :businessUnit) \n);
        sql.append("ORDER BY NC_SERIAL_MASTER.SN \n);
         */
        
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        //Add parameters in:
        query.setParameter("ncsn", ncsn);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("masterBusinessUnit", masterBusinessUnit);
        List<Object[]> queryResponse = query.list();
        List<String[]> queryResponseStr = new ArrayList();
        for (Object[] objArray : queryResponse){
            String[] str = new String[objArray.length];
            for (int i=0; i<objArray.length; i++){
                str[i] = (String) objArray[i];
            }
            queryResponseStr.add(str);
        }
        return queryResponseStr;
    }
    
    public Nonconform getNonconformToUpdate(String businessUnit, Long ncsn){
        if (businessUnit == null || ncsn == null){
            return null;
        }
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(Nonconform.class);
        cr.add(Restrictions.eq("ncsn", ncsn));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        Nonconform response = (Nonconform)cr.uniqueResult();
        return response;
    }
    
    public String[] lookupIPTypeParameters(String businessUnit, Long ipsn){
        if (businessUnit == null || ipsn == null){
            return null;//Malformed input.
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT CREATE_SN_TRANS_RECORD, CREATE_TRACEABLE_TRANS_RECORD, CREATE_WORKORDER_TRANS_RECORD, REQ_RESULT_TEXT \n");
        sql.append("FROM IP_TYPE \n");
        sql.append("WHERE TYPE_CODE = ( \n");
        sql.append("  SELECT TYPE_CODE \n");
        sql.append("  FROM IP_RECORD \n");
        sql.append("  WHERE IPSN = :ipsn \n");
        sql.append("  AND BUSINESS_UNIT = :businessUnit) \n");
        sql.append("AND TYPE_REV = ( \n");
        sql.append("  SELECT TYPE_REV \n");
        sql.append("  FROM IP_RECORD \n");
        sql.append("  WHERE IPSN = :ipsn \n");
        sql.append("  AND BUSINESS_UNIT = :businessUnit) \n");
        sql.append("AND (BUSINESS_UNIT = :businessUnit) \n");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        //Add parameters in:
        query.setParameter("ipsn", ipsn);
        query.setParameter("businessUnit", businessUnit);
        //Execute query and get response:
        Object[] queryResponse = (Object[])query.uniqueResult();
        String[] queryResponseStrings = new String[queryResponse.length];
        for (int i=0; i<queryResponse.length; i++){
            queryResponseStrings[i] = (String)queryResponse[i];
        }
        return queryResponseStrings;
    }
    
    public IpTransact getIpTransactBySN(String businessUnit, Long ipsn, String serialNum) throws Exception{
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IpTransact.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("ipsn", ipsn));
        cr.add(Restrictions.eq("serialNum", serialNum));
        IpTransact response = (IpTransact)cr.uniqueResult();
        return response;
    }
    
    public IpRecordAudit queryRecordAudit(String businessUnit, Long ipsn, Long revision){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IpRecordAudit.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("ipsn", ipsn));
        cr.add(Restrictions.eq("revision", revision));
        IpRecordAudit response = (IpRecordAudit)cr.uniqueResult();
        return response;
    }
    
    public void updateRecordAudit(IpRecord ipInspection) throws Exception{
        IpRecordAudit audit = new IpRecordAudit();
        BeanUtils.copyProperties(audit, ipInspection);
        commitChanges(audit);
    }
    
    public Boolean commitChanges(Object objectToUpdate) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(objectToUpdate);
            tx.commit();
            session.close();
            return true;
        } catch (IllegalArgumentException e) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(e);
            throw exception;
        }
    }
    
    //mwi 6/9/2015 #31965 - check to see if there are criteria that have not been completed.
    public BigDecimal getOpenCriteriaCount(Long ipsn, String businessUnit, String reqResultText){
        StringBuilder sql = new StringBuilder(512);
        sql.append("Select count(*) ");
        sql.append("From IP_RESULT ");
        sql.append("Where IPSN = :IPSN ");
        sql.append("  and BUSINESS_UNIT = :BUSINESS_UNIT ");
        sql.append("  and CRIT_CODE Not In (Select CRIT_CODE ");
        sql.append("  From IP_RESULT ");
        sql.append("  Where IPSN = :IPSN ");
        sql.append("  and BUSINESS_UNIT = :BUSINESS_UNIT ");
        sql.append("  and ((PASS_QTY > 0 ) ");
        sql.append("  or (FAIL_QTY > 0 and CHILD_NCSN is not null)) ");
        if(!"N".equals(reqResultText)){
            sql.append(" and RESULT_MTSN > 0)");
        } else{
            sql.append(")");
        }
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("IPSN", ipsn);
        query.setParameter("BUSINESS_UNIT", businessUnit);
//        BigDecimal count = (BigDecimal) query.uniqueResult();
        Object result = (Number)query.uniqueResult();
        BigDecimal count = new BigDecimal(result.toString());
        return count;
                
    }
    
    public List<Object[]> getNcClsSerialDisp(String businessUnit, String masterBusinessUnit, Long ncsn){
        StringBuilder sql = new StringBuilder(512);
        sql.append(" select NC_SERIAL_MASTER.SN, "
                + " (select MRP_DIS_CODE from G_DISP_CODES where DIS_CODE = NCLINE_D.DISPOSITION and business_unit in (:businessUnit, :masterBusinessUnit) and R_STATUS = 'A') as mrpDisCode \n");
        sql.append(" from NCLINE_D, NC_SERIAL_CLS, NC_SERIAL_MASTER \n");
        sql.append(" where NCLINE_D.NCSN = :ncsn  \n");
        sql.append(" and NCLINE_D.BUSINESS_UNIT = :businessUnit \n");
        sql.append(" and ((NCLINE_D.NCSN = NC_SERIAL_CLS.NCSN) \n");
        sql.append(" and (NCLINE_D.NC_LETTER = NC_SERIAL_CLS.NC_LETTER) \n");
        sql.append(" and (NCLINE_D.LINE_NUMBER = NC_SERIAL_CLS.LINE_NUMBER) \n");
        sql.append(" and (NCLINE_D.BUSINESS_UNIT = NC_SERIAL_CLS.BUSINESS_UNIT)) \n");
        sql.append(" and ((NC_SERIAL_MASTER.NC_TRANSACT_SN = NC_SERIAL_CLS.NC_TRANSACT_SN) \n");
        sql.append(" and (NC_SERIAL_MASTER.BUSINESS_UNIT = NC_SERIAL_CLS.BUSINESS_UNIT)) \n");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("masterBusinessUnit", masterBusinessUnit);
        query.setParameter("ncsn", ncsn);
        
        return query.list();
    
    }//Placeholder
    
    public List<Object[]> getNcClsNonserialDisp(String businessUnit, String masterBusinessUnit, Long ncsn){
        StringBuilder sql = new StringBuilder(512);
        sql.append(" select NCLINE_CLS.PHYSICAL_QTY, "
                + "( select MRP_DIS_CODE from G_DISP_CODES where DIS_CODE = NCLINE_D.DISPOSITION and business_unit in (:businessUnit, :masterBusinessUnit) and R_STATUS = 'A' ) as mrpDisCode \n");
        sql.append(" from NCLINE_D, NCLINE_CLS \n");
        sql.append(" where NCLINE_D.NCSN = :ncsn \n");
        sql.append(" AND NCLINE_D.BUSINESS_UNIT = :businessUnit \n");
        sql.append(" AND (NCLINE_D.NCSN = NCLINE_CLS.NCSN) \n");
        sql.append(" AND (NCLINE_D.NC_LETTER = NCLINE_CLS.NC_LETTER) \n");
        sql.append(" AND (NCLINE_D.LINE_NUMBER = NCLINE_CLS.LINE_NUMBER) \n");
        sql.append(" AND (NCLINE_D.BUSINESS_UNIT = NCLINE_CLS.BUSINESS_UNIT) \n");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("masterBusinessUnit", masterBusinessUnit);
        query.setParameter("ncsn", ncsn);
        
        return query.list();
    }

}
