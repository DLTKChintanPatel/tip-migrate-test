//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.NcPwadmin;
import com.tiptech.tipqadatamodel.domain.NcSerialMaster;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.NCLetterDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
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
        if (businessUnit == null || masterBusinessUnit == null){
            return null;//Malformed input.
        }
        if (ncsn == null){
            ncsn = (long)0;
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT NCL.NC_LETTER, NCL.LINE_QTY, NCL.DEFECT_QTY, NCL.DEFECT_CODE, GDFC.DEF_LONG_DESC, NCL.PROCESS_CODE, GPC.PROCESS_DESC, NCL.DEFECT_LOCATION, NCL.DISP_PN, NCL.DISP_PN_SN, NCL.REFERENCE_DESIGNATOR, NCL.CHILD_DOC_NCSN, NCD.LINE_QTY AS NCD_LINE_QTY, NCD.COST_OF_QUALITY, NCD.DISPOSITION, GDC.DIS_LONG_DESC, NCD.CAUSE_CODE, GCC.CAUSE_LONG_DESC, NCD.DETAIL_TASK_PLAN_REQ, NCLS.PHYSICAL_QTY, NCD.DISP_MTSN, NCLS.CLOSE_MTSN, NCLS.ATTACHMENT_GRP, NCLS.NCLINE_CLS_PK, NCLS.LINE_NUMBER \n");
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
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add parameters in:
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("masterBusinessUnit", masterBusinessUnit);
        query.setParameter("ncsn", ncsn);
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        //Convert query response to return type:
        List<NCLetterDTO> response = new ArrayList();
        for (Object[] queryResponse : queryResponseList) {
            response.add(new NCLetterDTO(queryResponse));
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
        SQLQuery query = session.createSQLQuery(sql.toString());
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
                if (highestNumber.compareTo(ncLetter.getLineNumber().toString()) < 0){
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
        String securityGroups = "";    
        for (int i=0; i<securityGroupsList.size(); i++){
            if (i<securityGroupsList.size()-1){
                securityGroups = securityGroups+"'"+securityGroupsList.get(i)+"', ";
            } else {
                securityGroups = securityGroups+"'"+securityGroupsList.get(i)+"'";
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
        SQLQuery query = session.createSQLQuery(sql.toString());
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
    
    public Boolean updateNCLineCls(long ncLineClsPk, Long closeMtsn, String isTextRevised, long revision, String loginId, long attachmentGrp) throws Exception{
        if (isTextRevised == null || loginId == null){
            return false;//Malformed input.
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("UPDATE NCLINE_CLS \n");
        sql.append("SET CLOSE_MTSN = :closeMtsn, IS_TEXT_REVISED = :isTextRevised, REVISION = :revision, LOGINID = :loginId, ATTACHMENT_GRP = :attachmentGrp \n");
        sql.append("WHERE NC_LINE_CLS_PK = :ncLineClsPk \n");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add parameters in:
        query.setParameter("ncLineClsPk", ncLineClsPk);
        query.setParameter("closeMtsn", closeMtsn);
        query.setParameter("isTextRevised", isTextRevised);
        query.setParameter("revision", revision);
        query.setParameter("loginId", loginId);
        query.setParameter("attachmentGrp", attachmentGrp);
        //Execute query and get response:
        int result = query.executeUpdate();
        return result > 0;
    }
    
    public Boolean updateNonconform(){
        return false;
    }
}
