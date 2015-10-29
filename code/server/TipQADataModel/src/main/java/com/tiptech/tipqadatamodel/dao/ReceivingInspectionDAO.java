package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiRecord;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import org.hibernate.criterion.Restrictions;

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
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("inspOrigin", inspOrigin));
        cr.add(Restrictions.in("inspStatus", inspStatuses));
        List riRecords = cr.list();
        return riRecords;
    }

    public void setSessionFactory(SessionFactory sessionFactory) {
        this.sessionFactory = sessionFactory;
    }
}
