package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcIdsAudit;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.domain.TmPersonnel;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import java.util.ArrayList;
import java.util.List;
import java.util.Date;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "UserDAO")
@Transactional
public class UserDAO extends BaseDAO {
    @Autowired
    DateUtils dateUtils;
            
    public List<GSkillsToEmp> getGSkillsToEmpList(String loginId, String businessUnit) {
        if (businessUnit == null || loginId == null){
            return null;//Malformed input.
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT * \n");
        sql.append("FROM G_SKILLS_TO_EMP \n");
        sql.append("WHERE (LOGINID = :loginId) \n");
        sql.append(" AND (BUSINESS_UNIT = :businessUnit) \n");
        sql.append(" AND (R_STATUS = 'A') \n");
        sql.append(" AND (DATE_SKILL_OBTAINED IS NOT NULL) \n");
        sql.append(" AND ((DATE_SKILL_EXPIRES IS NULL) \n");
        if(ConnectionStats.SUPPORTED_DATABASES.ORACLE.equals(ConnectionStats.USED_DATABASE)) {
            sql.append("       OR ((DATE_SKILL_EXPIRES IS NOT NULL) AND (DATE_SKILL_EXPIRES >= CURRENT_DATE)) \n");
            sql.append("       OR ((DATE_SKILL_EXPIRES IS NOT NULL) AND (DATE_EXTENDED IS NOT NULL) AND (DATE_EXTENDED >= CURRENT_DATE))) \n");
        }
        else{
            sql.append("       OR ((DATE_SKILL_EXPIRES IS NOT NULL) AND (DATE_SKILL_EXPIRES >= GETDATE())) \n");
            sql.append("       OR ((DATE_SKILL_EXPIRES IS NOT NULL) AND (DATE_EXTENDED IS NOT NULL) AND (DATE_EXTENDED >= GETDATE()))) \n");
        }
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.addEntity(GSkillsToEmp.class);
        //Add parameters in:
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("loginId", loginId);
        //Execute query and get response:
        List<GSkillsToEmp> response = query.list();
        return response;        
    }
    
    public Boolean updatePassword(String loginid, String password) {
        Date chgDate = dateUtils.getDate();
        Boolean result = false;

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(AcIds.class);
        cr.add(Restrictions.eq("loginid", loginid));
        AcIds acIds = (AcIds) cr.uniqueResult();
        acIds.setPasswd(password);
        acIds.setPasswordChgDate(chgDate);
        acIds.setChgPwNextLogin("F");
        acIds.setWhoModified(loginid);
        acIds.setDateModified(chgDate);
        acIds.setRevision(acIds.getRevision() + 1);
        try {
            session.update(acIds);
            // Insert Audit trail record
            AcIdsAudit acIdsAudit = new AcIdsAudit();
            PropertyHelper.copyProperties(acIds, acIdsAudit, PropertyHelper.getNullPropertyNames(acIds));
            session.save(acIdsAudit);
            result = true;
        }
        finally {
            return result;
        }
        
     

        
// rjw 12/4/15 : First pass, the more straight forward approach. This works but is more verbose       
//        StringBuilder sb = new StringBuilder(200);
//        sb.append("update AcIds");
//        sb.append(" set passwd=:passwd, passwordChgDate=:passwordChgDate, chgPwNextLogin=:chgPwNextLogin, ");
//        sb.append(" whoModified=:whoModified, dateModified=:dateModified, revision=revision + 1");
//        sb.append("	where loginid=:loginid");
//
//        Calendar cal = Calendar.getInstance();
//        cal.set(Calendar.HOUR_OF_DAY, 0);
//        cal.set(Calendar.MINUTE, 0);
//        cal.set(Calendar.SECOND, 0);
//        cal.set(Calendar.MILLISECOND, 0);
//        Date chgDate = cal.getTime();
//        
//        Session session = sessionFactory.getCurrentSession();
//        Query query=session.createQuery(sb.toString());
//        query.setParameter("passwd", password);
//        query.setParameter("passwordChgDate", chgDate);
//        query.setParameter("chgPwNextLogin", "F");        
//        query.setParameter("whoModified", loginid);
//        query.setParameter("dateModified", chgDate);
//        query.setParameter("loginid", loginid);
//        int rowCount=query.executeUpdate();
//        return rowCount;
    }
    
    
    public List<Object> getOldPasswords(String loginId, int maxNumPasswords){
        
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT PASSWD FROM AC_IDS_AUDIT WHERE LOGINID = :loginId AND PASSWORD_CHGED='T' ORDER BY REVISION DESC");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("loginId", loginId);
        query.setMaxResults(maxNumPasswords);
        System.out.println(query.list());
        List<Object> response = query.list();
        return response;
     }
        
    public String getDeptForUser(String businessUnit, String loginId){
        if (businessUnit == null || loginId == null){
            return null;//Malformed input.
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT AC_IDS_BUM.DEPT_NUM \n");
        sql.append("FROM AC_IDS, AC_IDS_BUM \n");
        sql.append("WHERE AC_IDS.LOGINID = :loginId \n");
        sql.append("AND AC_IDS.LOGINID = AC_IDS_BUM.LOGINID \n");
        sql.append("AND AC_IDS_BUM.BUSINESS_UNIT = :businessUnit \n");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add parameters in:
        query.setParameter("loginId", loginId);
        query.setParameter("businessUnit", businessUnit);
        //Execute query and return result:
        String response = (String)query.uniqueResult();
        return response;
    }
    
    public String getPersonnelId(String loginId){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmPersonnel.class);
        cr.add(Restrictions.eq("loginid", loginId));
        cr.add(Restrictions.eq("RStatus", "A"));
        TmPersonnel personnel = (TmPersonnel) cr.uniqueResult();
        if(personnel == null){
            return "";
        }
        else{
            return personnel.getPersonnelId();
        }
    }


    public boolean setDefaultBU(String loginId, String defaultBU) {
        
         StringBuilder sql = new StringBuilder(2048);
         sql.append("UPDATE AC_IDS SET DFLT_BUSINESS_UNIT = :defaultBU WHERE LOGINID = :loginId");
         Session session = sessionFactory.getCurrentSession();
         SQLQuery query = session.createSQLQuery(sql.toString());
         query.setParameter("loginId", loginId);
         query.setParameter("defaultBU", defaultBU);
         int result = query.executeUpdate();
         
        return result > 0;
         
    }
}
