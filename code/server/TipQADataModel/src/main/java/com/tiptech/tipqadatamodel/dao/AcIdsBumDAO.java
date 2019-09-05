// LINT_TAG 22231FAAB4B2407004496659978DB40AE28AA4B2F679B324BEDAC5EEDA8C736C
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

@Repository(value = "acIdsBumDAO")
public class AcIdsBumDAO {
    final static Logger logger = LogManager.getLogger(StgPersonnelBumDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    public AcIdsBum getAcIdsBumByLoginId(String loginId, String businessUnit) throws Exception {
        AcIdsBum acIdsBum = null;
        Session session = null;
        try {
            session = sessionFactory.openSession();
            Criteria cr = session.createCriteria(AcIdsBum.class);
            cr.add(Restrictions.eq("loginid", loginId));
            cr.add(Restrictions.eq("businessUnit", businessUnit));
            acIdsBum = (AcIdsBum) cr.uniqueResult();
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            session.close();
        }
        return acIdsBum;
    }

    public Boolean saveOrUpdateAcIdsBum(AcIdsBum acIdsBum, Boolean newRecord) {
        Boolean response = false;
        Session session = null;
        try {
            session = sessionFactory.openSession();
            if (newRecord) {
                session.save(acIdsBum);
            } else {
                session.update(acIdsBum);
            }
            response = true;
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            session.close();
        }
        return response;
    }
}
