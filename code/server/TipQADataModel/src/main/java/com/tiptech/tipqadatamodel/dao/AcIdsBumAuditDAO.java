// LINT_TAG 581E08818008A48E2E0C4C99ABD1EBB0124C76674B049CF17E8470ADE19268EC
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIdsBumAudit;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

@Repository(value = "acIdsBumAuditDAO")
public class AcIdsBumAuditDAO {
    final static Logger logger = LogManager.getLogger(StgPersonnelBumDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    public Boolean saveOrUpdateAcIdsBum(AcIdsBumAudit acIdsBumAudit, Boolean newRecord) {
        Boolean response = false;
        try {
            Session session = sessionFactory.openSession();
            if (newRecord) {
                session.save(acIdsBumAudit);
            } else {
                session.update(acIdsBumAudit);
            }
            response = true;
        } catch (Exception e) {
            e.printStackTrace();
        }
        return response;
    }
}
