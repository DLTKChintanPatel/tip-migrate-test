package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.enums.RecordStatus;
import java.time.LocalDate;
import java.util.Date;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Disjunction;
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

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiRecord.class);

        cr.add(Restrictions.eq("supplier", supplier));
        cr.add(Restrictions.eq("inspOrigin", "S"));

        switch (recordStatus) {
            case Open:
                String inspStatuses[] = {"W", "S"};
                cr.add(Restrictions.in("inspStatus", inspStatuses));
                break;
            case ClosedInLast365:
                LocalDate date = LocalDate.now();
                date = date.minusDays(365);
                Date saveDate = new Date(date.toEpochDay());
                cr.add(Restrictions.eq("inspStatus", "C"));
                cr.add(Restrictions.ge("dateCompleted", saveDate));
                break;
            default:
            // to nothing
        }

        if (activateSupplierBySiteCode.equals("T")) {
            if (siteCode == null) {
                Disjunction disjunction = Restrictions.disjunction();
                disjunction.add(Restrictions.isNull("siteCode"));
                cr.add(disjunction);
            } else {
                cr.add(Restrictions.eq("siteCode", siteCode));
            }
            cr.add(Restrictions.eq("businessUnit", businessUnit));
        }

        List riRecords = cr.list();
        return riRecords;

    }

    public void setSessionFactory(SessionFactory sessionFactory) {
        this.sessionFactory = sessionFactory;
    }
}
