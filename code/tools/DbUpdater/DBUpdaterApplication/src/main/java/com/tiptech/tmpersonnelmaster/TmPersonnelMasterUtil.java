// LINT_TAG 8EC120A7FF2C6F81EA13E4241E7FFD38328C43B6D231A58DC74CA7F70302AB34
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
}
