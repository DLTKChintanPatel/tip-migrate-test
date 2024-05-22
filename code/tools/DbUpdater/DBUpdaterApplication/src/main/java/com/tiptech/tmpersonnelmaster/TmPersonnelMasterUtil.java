// LINT_TAG A5DDA5BCECD655C6F3DC40824B9A6AE6C1C4771642014D221C6AB888F559B2EC
package com.tiptech.tmpersonnelmaster;

import com.tiptech.dbupdaterapplication.ConnectionSettings;
import com.tiptech.dbupdaterapplication.Log;
import com.tiptech.util.GetSessionFactoryForConfiguration;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;

import java.math.BigDecimal;


public class TmPersonnelMasterUtil {
    private SessionFactory sessionFactory;
    private Session session;
    public boolean duplicatePersonnelIdExists (ConnectionSettings connectionSettings) throws Exception{
        try {
            sessionFactory = new GetSessionFactoryForConfiguration().getSessionFactoryForConfiguration(connectionSettings);
            session = sessionFactory.openSession();
            session.beginTransaction();
            StringBuilder sql = getDuplicatePersonnelIdCntSql();
            NativeQuery query = session.createNativeQuery(sql.toString());
            boolean duplicateExists = !query.list().isEmpty();
            return duplicateExists;
        } catch (Exception e) {
            Log.appendLog("Error occurred while getting session factory", e);
            e.printStackTrace();
            return false;
        } finally {
            session.close();
            sessionFactory.close();
        }
    }

    private StringBuilder getDuplicatePersonnelIdCntSql() {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("Select Distinct\n");
        sql.append("tp2.CNT,\n");
        sql.append("tp2.NULL_CNT\n");
        sql.append(getDuplicatePersonnelIdSql());
        return sql;
    }

    public StringBuilder getAllDuplicatePersonnelIdDetailsSql() {
        StringBuilder sql = new StringBuilder(1024);
        sql.append(getTmPersonnelSelects());
        sql.append(getDuplicatePersonnelIdSql());
        return sql;
    }

    public StringBuilder getTmPersonnelSelects() {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("Select Distinct \n");
        sql.append("tp.ASSESSED_BY, \n");
        sql.append("tp.DATE_ASSESSED, \n");
        sql.append("tp.DATE_ASSIGNED, \n");
        sql.append("tp.DATE_HIRED, \n");
        sql.append("tp.DATE_MODIFIED, \n");
        sql.append("tp.DEV_PLAN_CREATED, \n");
        sql.append("tp.EMAIL, \n");
        sql.append("tp.FIRSTNAME, \n");
        sql.append("tp.FIRST_INITIAL, \n");
        sql.append("tp.HOST_LAST_IMPORT_DATE, \n");
        sql.append("tp.HOST_MRP_TYPE, \n");
        sql.append("tp.HOST_ORGANIZATION, \n");
        sql.append("tp.INSP_STAMP_ID, \n");
        sql.append("tp.LASTNAME, \n");
        sql.append("tp.LOGINID, \n");
        sql.append("tp.NEXT_ASSESSMENT_DATE, \n");
        sql.append("tp.PERSONNEL_CLASS, \n");
        sql.append("tp.PERSONNEL_ID, \n");
        sql.append("tp.PERSONNEL_TYPE, \n");
        sql.append("tp.PHONE, \n");
        sql.append("tp.PHONE_EXTENSION, \n");
        sql.append("tp.PISN, \n");
        sql.append("tp.REVISION, \n");
        sql.append("tp.R_STATUS, \n");
        sql.append("tp.TM_PERSONNEL_PK, \n");
        sql.append("tp.VALID_DL, \n");
        sql.append("tp.WHO_MODIFIED, \n");
        sql.append("tp.WORK_CENTER \n");

        return sql;
    }

    private StringBuilder getDuplicatePersonnelIdSql() {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("    from TM_PERSONNEL tp\n");
        sql.append("    join\n");
        sql.append("    ( Select PERSONNEL_ID, count(PERSONNEL_ID) CNT,\n");
        sql.append("    SUM(CASE WHEN PERSONNEL_ID IS NULL THEN 1 ELSE 0 END) AS NULL_CNT\n");
        sql.append("    from\n");
        sql.append("    TM_PERSONNEL group by PERSONNEL_ID ) tp2\n");
        sql.append("    On\n");
        sql.append("    (tp.PERSONNEL_ID = tp2.PERSONNEL_ID and tp2.CNT > 1)\n");
        sql.append("    or (tp.PERSONNEL_ID IS NULL and tp2.NULL_CNT > 1)\n");
        return sql;
    }

    public String getDuplicatePersonnelIdWarningMessage(String fileName) {
        return "The script " + fileName + " has identified duplicate personnel IDs in your system. \n" +
                "This cannot be corrected by the script and need user intervention. \n" +
                "Please execute the following script against your TIPQA database to identify the duplicate records and manually correct them  \n" +
                "-Assign new personnel IDs or delete the duplicate records per your discretion.\n" +
                "\n" +
                getAllDuplicatePersonnelIdDetailsSql() +
                "\n" +
                " Once you have corrected the duplicate personnel IDs, Please navigate to the \"Personnel to Skill Relations\" and the \"Class Scheduling\" menu items within the application and add/update the records for the corrected personnel IDs\" \n" +
                "Once completed, re-run the DBUpdater to allow this script to execute.\n";
    }

    public String getCaseSensitiveDuplicatePersonnelIdWarningMessage(String fileName) {
        return "The script " + fileName + " cannot update records, TM_PERSONNEL table has multiple records with same personnel_id. The system does not support duplicate Personnel IDs. \n" +
                "Note that Oracle Servers treat Upper and Lower case records separately but should be treated as a duplicate. \n" +
                "Please run the following script on the database to find the duplicate records and take action to correct the data:  \n" +
                "SELECT UPPER(PERSONNEL_ID) AS PERSONNEL_ID \n" +
                "FROM TM_PERSONNEL \n" +
                "GROUP BY UPPER(PERSONNEL_ID) \n" +
                "HAVING COUNT(PERSONNEL_ID) > 1 \n";
    }

    public String getCaseSensitiveDuplicatePersonnelIdWarningMessageAcIds(String fileName) {
        return "The script " + fileName + " cannot update records, TM_PERSONNEL table has multiple records with same personnel_id. The system does not support duplicate Personnel IDs. \n" +
                "Note that Oracle Servers treat Upper and Lower case records separately but should be treated as a duplicate. \n" +
                "Please run the following script on the database to find the duplicate records and take action to correct the data:  \n" +
                "SELECT UPPER(PERSONNEL_ID) AS PERSONNEL_ID \n" +
                "FROM AC_IDS \n" +
                "GROUP BY UPPER(PERSONNEL_ID) \n" +
                "HAVING COUNT(PERSONNEL_ID) > 1 \n";
    }

    public String getCaseSensitiveDuplicatePersonnelIdWarningMessageAcIdsAudit(String fileName) {
        return "The script " + fileName + " cannot update records, TM_PERSONNEL table has multiple records with same personnel_id. The system does not support duplicate Personnel IDs. \n" +
                "Note that Oracle Servers treat Upper and Lower case records separately but should be treated as a duplicate. \n" +
                "Please run the following script on the database to find the duplicate records and take action to correct the data:  \n" +
                "SELECT UPPER(PERSONNEL_ID) AS PERSONNEL_ID \n" +
                "FROM AC_IDS_AUDIT \n" +
                "GROUP BY UPPER(PERSONNEL_ID) \n" +
                "HAVING COUNT(PERSONNEL_ID) > 1 \n";
    }

    public boolean duplicatePersonnelIdExistsInTmPersonnel (ConnectionSettings connectionSettings) throws Exception{
        try {
            sessionFactory = new GetSessionFactoryForConfiguration().getSessionFactoryForConfiguration(connectionSettings);
            session = sessionFactory.openSession();
            session.beginTransaction();
            StringBuilder sql = getDuplicatePersonnelIdExistSqlTmPersonnel();
            NativeQuery query = session.createNativeQuery(sql.toString());
            BigDecimal duplicateCount= (BigDecimal)(query.getSingleResult());
            return duplicateCount == null ? false : duplicateCount.compareTo(BigDecimal.ZERO) > 0;
        } catch (Exception e) {
            Log.appendLog("Error occurred while getting session factory", e);
            e.printStackTrace();
            return false;
        } finally {
            session.close();
            sessionFactory.close();
        }
    }

    public boolean duplicatePersonnelIdExistsInAcIds (ConnectionSettings connectionSettings) throws Exception{
        try {
            sessionFactory = new GetSessionFactoryForConfiguration().getSessionFactoryForConfiguration(connectionSettings);
            session = sessionFactory.openSession();
            session.beginTransaction();
            StringBuilder sql = getDuplicatePersonnelIdExistSqlAcIds();
            NativeQuery query = session.createNativeQuery(sql.toString());
            BigDecimal duplicateCount= (BigDecimal)(query.getSingleResult());
            return duplicateCount == null ? false : duplicateCount.compareTo(BigDecimal.ZERO) > 0;
        } catch (Exception e) {
            Log.appendLog("Error occurred while getting session factory", e);
            e.printStackTrace();
            return false;
        } finally {
            session.close();
            sessionFactory.close();
        }
    }

    public boolean duplicatePersonnelIdExistsInAcIdsAudit (ConnectionSettings connectionSettings) throws Exception{
        try {
            sessionFactory = new GetSessionFactoryForConfiguration().getSessionFactoryForConfiguration(connectionSettings);
            session = sessionFactory.openSession();
            session.beginTransaction();
            StringBuilder sql = getDuplicatePersonnelIdExistSqlAcIdsAudit();
            NativeQuery query = session.createNativeQuery(sql.toString());
            BigDecimal duplicateCount= (BigDecimal)(query.getSingleResult());
            return duplicateCount == null ? false : duplicateCount.compareTo(BigDecimal.ZERO) > 0;
        } catch (Exception e) {
            Log.appendLog("Error occurred while getting session factory", e);
            e.printStackTrace();
            return false;
        } finally {
            session.close();
            sessionFactory.close();
        }
    }

    private StringBuilder getDuplicatePersonnelIdExistSqlTmPersonnel() {
        StringBuilder sql = new StringBuilder(1024);

        sql.append(" SELECT COUNT(UPPER(PERSONNEL_ID)) ");
        sql.append("     FROM ( ");
        sql.append("         SELECT UPPER(PERSONNEL_ID) AS PERSONNEL_ID ");
        sql.append("         FROM TM_PERSONNEL  ");
        sql.append("         GROUP BY UPPER(PERSONNEL_ID) ");
        sql.append("         HAVING COUNT(PERSONNEL_ID) > 1 )");


        return sql;
    }

    private StringBuilder getDuplicatePersonnelIdExistSqlAcIds() {
        StringBuilder sql = new StringBuilder(1024);

        sql.append(" SELECT COUNT(UPPER(PERSONNEL_ID)) ");
        sql.append("     FROM ( ");
        sql.append("         SELECT UPPER(PERSONNEL_ID) AS PERSONNEL_ID ");
        sql.append("         FROM AC_IDS  ");
        sql.append("         GROUP BY UPPER(PERSONNEL_ID) ");
        sql.append("         HAVING COUNT(PERSONNEL_ID) > 1 )");


        return sql;
    }

    private StringBuilder getDuplicatePersonnelIdExistSqlAcIdsAudit() {
        StringBuilder sql = new StringBuilder(1024);

        sql.append(" SELECT COUNT(UPPER(PERSONNEL_ID)) ");
        sql.append("     FROM ( ");
        sql.append("         SELECT UPPER(PERSONNEL_ID) AS PERSONNEL_ID ");
        sql.append("         FROM AC_IDS_AUDIT  ");
        sql.append("         GROUP BY UPPER(PERSONNEL_ID) ");
        sql.append("         HAVING COUNT(PERSONNEL_ID) > 1 )");


        return sql;
    }
}
