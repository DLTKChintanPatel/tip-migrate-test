package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrVendorLetter;
import com.tiptech.tipqadatamodel.domain.SrVendorRate;
import com.tiptech.tipqadatamodel.domain.SrVendorRateActivity;
import com.tiptech.tipqadatamodel.domain.SrVendorRateCc;
import com.tiptech.tipqadatamodel.domain.SrVendorRateQm;
import com.tiptech.tipqadatamodel.domain.SrVendorRatePn;
import com.tiptech.tipqadatamodel.domain.BaseVendorRate;
import com.tiptech.tipqadatamodel.domain.SpSupplierSearch;
import com.tiptech.tipqadatamodel.util.EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projection;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Property;
import org.hibernate.criterion.Restrictions;
import static org.hibernate.type.StandardBasicTypes.INTEGER;
import org.hibernate.type.Type;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Rich Werning
 */

@Repository(value = "SupplierRatingDAO")
@Transactional
public class SupplierRatingDAO {
    @Autowired
    private SessionFactory sessionFactory;

    public List<SrVendorRate> getSupplierRating(String VNumber, String businessUnit, String siteCode, Boolean activateBySiteCode) {
        return getSupplierRating(VNumber, businessUnit, siteCode, activateBySiteCode, 0);
    }
    
    public List<SrVendorRate> getSupplierRating(String VNumber, String businessUnit, String siteCode, Boolean activateBySiteCode, long numberOfYears) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrVendorRate.class, "SVR");
        cr.add(Restrictions.eq("SVR.VNumber", VNumber));
        cr.add(Restrictions.eq("SVR.businessUnit", businessUnit));
        if (activateBySiteCode) {
            if (StringHelper.isNullorEmpty(siteCode)) {
                cr.add(Restrictions.or(Restrictions.isNull("SVR.siteCode"), Restrictions.eq("SVR.siteCode", "")));
            } else {
                cr.add(Restrictions.eq("SVR.siteCode", siteCode));
            }
        }
        
        if (numberOfYears > 0) {
            String years = Long.toString(numberOfYears);
            
            Projection max = Projections.sqlProjection("max(R_YR) - " + years + " as YEARS", new String[] { "YEARS" }, 
                    new Type[] {INTEGER});
            
            DetachedCriteria maxYears = DetachedCriteria.forClass(SrVendorRate.class, "sub")
                .setProjection(max)
                .add(Property.forName("sub.VNumber").eqProperty("SVR.VNumber"))
                .add(Property.forName("sub.businessUnit").eqProperty("SVR.businessUnit"));

            cr.add(Property.forName("SVR.RYr").ge(maxYears));
        }
        
        cr.addOrder(Order.desc("SVR.RYr"));
        cr.addOrder(Order.desc("SVR.RMnt"));
        cr.addOrder(Order.asc("SVR.siteCode"));
        List SrVendorRateList = cr.list();
        return SrVendorRateList;
    }

    public SrVendorLetter getChartPeriods(String aBusinessUnit, String aParentBU) {       
        StringBuilder sql = new StringBuilder(2048);
        
        sql.append("select * from SR_VENDOR_LETTER ");
        sql.append(" where CONFIG_NAME = "); 
        sql.append(" (select CONFIG_NAME from SR_VENDOR_LETTER ");
        sql.append(" where (BUSINESS_UNIT = :BUSINESS_UNIT) and (USE_AS_PORTAL_DEFAULT = 'T'))");
        sql.append(" and (BUSINESS_UNIT in (:BUSINESS_UNIT_LIST))");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.addEntity(SrVendorLetter.class);
        
        query.setParameter("BUSINESS_UNIT", aBusinessUnit);
        
        List<String> businessUnits = new ArrayList();
        businessUnits.add(aBusinessUnit);
        businessUnits.add(aParentBU);
        
        query.setParameterList("BUSINESS_UNIT_LIST", businessUnits);
        
        SrVendorLetter queryResult = (SrVendorLetter) query.uniqueResult();
        
        return queryResult;
    }
    
    public List<BaseVendorRate> getSupplierRating(SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType,
            String businessUnit, SpSupplierSearch spSupplierSearch) {
        
        Class vrClass;
        switch (calcType) {
            case PART_NUMBER:
                vrClass = SrVendorRatePn.class;
                break;
            case COMMODITY:
                vrClass = SrVendorRateCc.class;
                break;
            default :   //SUPPLIER
                vrClass = SrVendorRate.class;
                break;
        }
        
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(vrClass);
        cr.add(Restrictions.eq("VNumber", spSupplierSearch.getSupplier()));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        if (vrClass.equals(SrVendorRatePn.class)  && (!StringHelper.isNullorEmpty(spSupplierSearch.getPartNumber()))) {
            cr.add(Restrictions.eq("partNumber", spSupplierSearch.getPartNumber()));
        }
        else if (vrClass.equals(SrVendorRateCc.class)  && (!StringHelper.isNullorEmpty(spSupplierSearch.getCommodity()))) {
            cr.add(Restrictions.eq("commRef", spSupplierSearch.getCommodity()));
        }
        
        cr.addOrder(Order.desc("RYr"));
        cr.addOrder(Order.desc("RMnt"));
        List SrVendorRateList = cr.list();
        return SrVendorRateList;
    }
    
    public SrVendorRateActivity getSupplierRatingActivity(BaseVendorRate baseVendorRate, 
            SpSupplierSearch spSupplierSearch) {
        
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrVendorRateActivity.class);
        cr.add(Restrictions.eq("ratingType", spSupplierSearch.getCalcType().toString().substring(0, 1)));
        cr.add(Restrictions.eq("VNumber", baseVendorRate.getVNumber()));
        if (!StringHelper.isNullorEmpty(baseVendorRate.getSiteCode())) {
            cr.add(Restrictions.eq("siteCode", baseVendorRate.getSiteCode()));
        }
        if (!StringHelper.isNullorEmpty(spSupplierSearch.getPartNumber())) {
            cr.add(Restrictions.eq("partNumber", spSupplierSearch.getPartNumber()));
        }
        if (!StringHelper.isNullorEmpty(spSupplierSearch.getCommodity())) {
            cr.add(Restrictions.eq("commRef", spSupplierSearch.getCommodity()));
        }
        cr.add(Restrictions.eq("RYr", baseVendorRate.getRYr()));
        cr.add(Restrictions.eq("RMnt", baseVendorRate.getRMnt()));
        cr.add(Restrictions.eq("businessUnit", baseVendorRate.getBusinessUnit()));
        SrVendorRateActivity queryResult = (SrVendorRateActivity) cr.uniqueResult();
        return queryResult;
    }
    
    public SrVendorRateActivity getSupplierRatingActivity(long rateFk, String ratingType) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrVendorRateActivity.class);
        cr.add(Restrictions.eq("rateFk", rateFk));
        cr.add(Restrictions.eq("ratingType", ratingType));
        SrVendorRateActivity queryResult = (SrVendorRateActivity) cr.uniqueResult();
        return queryResult;
    }
    
    public SrVendorRateQm getSupplierRatingQm(BaseVendorRate baseVendorRate, 
            SpSupplierSearch spSupplierSearch) {
        
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrVendorRateQm.class);
        cr.add(Restrictions.eq("ratingType", spSupplierSearch.getCalcType().toString().substring(0, 1)));
        cr.add(Restrictions.eq("VNumber", baseVendorRate.getVNumber()));
        if (!StringHelper.isNullorEmpty(baseVendorRate.getSiteCode())) {
            cr.add(Restrictions.eq("siteCode", baseVendorRate.getSiteCode()));
        }
        if (!StringHelper.isNullorEmpty(spSupplierSearch.getPartNumber())) {
            cr.add(Restrictions.eq("partNumber", spSupplierSearch.getPartNumber()));
        }
        if (!StringHelper.isNullorEmpty(spSupplierSearch.getCommodity())) {
            cr.add(Restrictions.eq("commRef", spSupplierSearch.getCommodity()));
        }
        cr.add(Restrictions.eq("RYr", baseVendorRate.getRYr()));
        cr.add(Restrictions.eq("RMnt", baseVendorRate.getRMnt()));
        cr.add(Restrictions.eq("businessUnit", baseVendorRate.getBusinessUnit()));
        SrVendorRateQm queryResult = (SrVendorRateQm) cr.uniqueResult();
        return queryResult;
    }
    
    public SrVendorRateQm getSupplierRatingQm(long rateFk, String ratingType) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrVendorRateQm.class);
        cr.add(Restrictions.eq("rateFk", rateFk));
        cr.add(Restrictions.eq("ratingType", ratingType));
        SrVendorRateQm queryResult = (SrVendorRateQm) cr.uniqueResult();
        return queryResult;
    }
    
}
