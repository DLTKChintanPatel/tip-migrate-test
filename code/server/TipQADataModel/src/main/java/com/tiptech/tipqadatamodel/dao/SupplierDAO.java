// LINT_TAG 9848B172E1B4DC4243FB7F8F0926DF805788EC19F1B860FA15A3652099837874
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository( value = "SupplierDAO" )
public class SupplierDAO extends BaseDAO {

    @Transactional
    public List<String> getSupplierSiteCodes(String supplier, String businessUnit, String masterBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getSupplierSiteCodes(session, supplier, businessUnit, masterBusinessUnit);
    }
    
    public List<String> getSupplierSiteCodes(Session session, String supplier, String businessUnit, String masterBusinessUnit) {
        StringBuilder sql = new StringBuilder();
        sql.append("Select SITE_CODE ");
        sql.append("from G_VENDOR_SITES ");
        sql.append("where V_NUMBER = :supplier ");
        sql.append("and BUSINESS_UNIT in (:CBU, :MBU) ");
        
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("supplier", supplier);
        query.setParameter("CBU", businessUnit);
        query.setParameter("MBU", ((masterBusinessUnit != null) ? masterBusinessUnit : StringHelper.EMPTY_STRING));

        List<String> queryResponse = query.list();
        List<String> responseList = new ArrayList(queryResponse.size());

        for(String record : queryResponse) {
            if(record != null){
                responseList.add(record);
            }
        }
        return responseList;
    }
    
    public GVendor getSupplier(String supplier, String businessUnit, String masterBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getSupplier(session, supplier, businessUnit, masterBusinessUnit);
    }
    
    public GVendor getSupplier(Session session, String supplier, String businessUnit, String masterBusinessUnit) {
        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(businessUnit);
        businessUnitList.add(masterBusinessUnit);

        Criteria cr = session.createCriteria(GVendor.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("VNumber", supplier));
        cr.add(Restrictions.eq("RStatus", "A"));

        GVendor gVendor = (GVendor) cr.uniqueResult();
        return gVendor;
}


}
