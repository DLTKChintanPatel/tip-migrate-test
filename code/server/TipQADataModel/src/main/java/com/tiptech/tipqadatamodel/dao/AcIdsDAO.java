// LINT_TAG 4630F2C458132E95F0BC5CCC93DE0A1BBEA10EBBCCBDEEEF4B6331B515AEA684
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIds;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

@Repository(value = "AcIdsDAO")
public class AcIdsDAO {
    final static Logger logger = LogManager.getLogger(TmPersonnelDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    public AcIds getAcIdsByPersonnelId(String personnelId) {
        AcIds acIds = new AcIds();
        try {
            Session session = sessionFactory.openSession();
            Criteria cr = session.createCriteria(AcIds.class);
            cr.add(Restrictions.eq("personnelId", personnelId));
            acIds = (AcIds) cr.uniqueResult();
            session.close();
        } catch (Exception e) {
            e.printStackTrace();
        }
        return acIds;
    }

    public Boolean saveOrUpdateAcIds(AcIds acIds, boolean newRecord) {
        Boolean response = true;
        try {
            Session session = sessionFactory.openSession();
            if (newRecord) {
                session.save(acIds);
            } else {
                session.update(acIds);
            }
            response = true;
        } catch (Exception e) {
            e.printStackTrace();
        }
        return response;
    }
}
