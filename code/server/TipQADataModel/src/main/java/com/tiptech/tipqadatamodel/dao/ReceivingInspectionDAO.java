package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.enums.RecordStatus;
import java.util.List;
import org.hibernate.Criteria;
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

    public List<RiRecord> getReceivingInspections(String supplier, String businessUnit, String activateSupplierBySiteCode, String siteCode, RecordStatus recordStatus) {

        String inspStatuses[] = {"W", "S"};
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiRecord.class);

        cr.add(Restrictions.eq("supplier", supplier));
        cr.add(Restrictions.eq("inspOrigin", "S"));
        cr.add(Restrictions.in("inspStatus", inspStatuses));

        if (activateSupplierBySiteCode.equals("T")) {
            cr.add(Restrictions.eq("siteCode", siteCode));
            cr.add(Restrictions.eq("businessUnit", businessUnit));
        }
        
        List riRecords = cr.list();
        return riRecords;

    }

    public void setSessionFactory(SessionFactory sessionFactory) {
        this.sessionFactory = sessionFactory;
    }
}
