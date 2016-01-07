package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrVendorRate;
import com.tiptech.tipqadatamodel.dto.SupplierRatingDTO;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Rich Werning
 */

@Repository
@Transactional
public class SupplierRatingDAO {
    @Autowired
    private SessionFactory sessionFactory;

    public List<SrVendorRate> getSupplierRating(String VNumber, String businessUnit, String siteCode, Boolean activateBySiteCode) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrVendorRate.class);
        cr.add(Restrictions.eq("VNumber", VNumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        if ((activateBySiteCode && (siteCode != null))) {
            cr.add(Restrictions.eq("siteCode", siteCode));
        }
        cr.addOrder(Order.desc("RYr"));
        cr.addOrder(Order.desc("RMnt"));
        cr.addOrder(Order.asc("siteCode"));
        List SrVendorRateList = cr.list();
        return SrVendorRateList;
    }
    
}
