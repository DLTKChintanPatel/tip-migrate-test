// LINT_TAG 569BB4797B176D709D730212E0BA716EAD727CA2417B016F93B9E4307FA11550
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIdsAudit;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

@Repository(value = "acIdsAuditDAO")
public class AcIdsAuditDAO {
    final static Logger logger = LogManager.getLogger(TmPersonnelDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    public Boolean saveOrUpdateAcIdsAudit(AcIdsAudit acIdsAudit, boolean newRecord) {
        Boolean response = true;
        try {
            Session session = sessionFactory.openSession();
            if (newRecord) {
                session.save(acIdsAudit);
            } else {
                session.update(acIdsAudit);
            }
            response = true;
        } catch (Exception e) {
            e.printStackTrace();
        }
        return response;
    }
}
