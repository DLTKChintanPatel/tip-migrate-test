package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiRecord;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class ReceivingInspectionDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public List<RiRecord> getReceivingInspections(String supplier, String businessUnit, String inspOrigin) {

        String inspStatuses[] = {"W", "S"};
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiRecord.class);
        cr.add(Restrictions.eq("supplier", supplier));
        if ((businessUnit == null) || (businessUnit.length() == 0)) {
            // ignore businessUnit
        } else {
            cr.add(Restrictions.eq("businessUnit", businessUnit));
        }
        cr.add(Restrictions.eq("inspOrigin", inspOrigin));
        cr.add(Restrictions.in("inspStatus", inspStatuses));
        List riRecords = cr.list();
        return riRecords;
        
        
    }

    public void setSessionFactory(SessionFactory sessionFactory) {
        this.sessionFactory = sessionFactory;
    }
}
