// LINT_TAG 82C6A9AC21D245242462093217A821A84704DF333C88638EDCD83D38AA449DBC
package com.tiptech.tmpersonnelmaster;

import com.tiptech.dbupdaterapplication.ConnectionSettings;
import com.tiptech.dbupdaterapplication.Log;
import com.tiptech.util.GetSessionFactoryForConfiguration;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;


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
        sql.append("tp2.CNT\n");
        sql.append(getDuplicatePersonnelIdSql());
        return sql;
    }

    public StringBuilder getAllDuplicatePersonnelIdDetailsSql() {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("Select Distinct tp.*\n");
        sql.append(getDuplicatePersonnelIdSql());
        return sql;
    }

    private StringBuilder getDuplicatePersonnelIdSql() {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("    from TM_PERSONNEL tp\n");
        sql.append("    join\n");
        sql.append("    ( Select PERSONNEL_ID, count(PERSONNEL_ID) CNT\n");
        sql.append("    from\n");
        sql.append("    TM_PERSONNEL group by PERSONNEL_ID ) tp2\n");
        sql.append("    On\n");
        sql.append("    tp.PERSONNEL_ID = tp2.PERSONNEL_ID and tp2.CNT > 1\n");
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
}
