// LINT_TAG 3EA0FFF36B482D02508B7559E6B7782CDC365FE684A5C98A076B8345C8D973ED
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.TmPersonnelAudit;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

@Repository(value = "tmPersonnelAuditDAO")
public class TmPersonnelAuditDAO {
    final static Logger logger = LogManager.getLogger(TmPersonnelDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    public Boolean saveOrUpdatePersonnel(TmPersonnelAudit tmPersonnelAudit, Boolean isNewRecord, long logId) throws Exception {
        Boolean response = false;
        Session session = null;
        try {
            session = sessionFactory.openSession();
            if (isNewRecord) {
                session.save(tmPersonnelAudit);
            } else {
                session.update(tmPersonnelAudit);
            }
            response = true;
        } catch (Exception e) {

        } finally {
            session.close();
        }
        return response;
    }
}
