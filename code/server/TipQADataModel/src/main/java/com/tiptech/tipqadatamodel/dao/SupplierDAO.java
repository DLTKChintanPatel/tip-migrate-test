// LINT_TAG 570B6E35D157E2D60CEE9C1A081FEF552E7A5D1B338217053EAC85886BEF205A
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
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
    
    public List<String> getSupplierSiteCodes(Session session, String supplier, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();
        sql.append("Select SITE_CODE ");
        sql.append("from G_VENDOR_SITES ");
        sql.append("where V_NUMBER = :supplier ");
        sql.append("and BUSINESS_UNIT in (:businessUnitList) ");
        
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("supplier", supplier);
        query.setParameterList("businessUnitList", businessUnitList);

        List<String> queryResponse = query.list();
        List<String> responseList = new ArrayList(queryResponse.size());

        for(String record : queryResponse) {
            if(record != null){
                responseList.add(record);
            }
        }
        return responseList;
    }
    
    @Transactional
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
    
    public List<GVendor> getSuppliers(Session session, List<String> businessUnitList) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GVendor> criteria = builder.createQuery(GVendor.class);
        Root<GVendor> root = criteria.from(GVendor.class);
        final List<Predicate> predicates = new ArrayList<>(2);
        if (businessUnitList != null && !businessUnitList.isEmpty()) {
            predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        }
        predicates.add(builder.equal(root.get("RStatus"), "A"));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        return session.createQuery(criteria).getResultList();
    }
    
    @Transactional
    public Map<String, Set<String>> getSiteCodes(List<String> businessUnitList) {
        return getSiteCodes(sessionFactory.getCurrentSession(), businessUnitList);
    }
    
    public Map<String, Set<String>> getSiteCodes(Session session, List<String> businessUnitList) {
        List<GVendor> suppliers = getSuppliers(session, businessUnitList);
        Map<String, Set<String>> siteCodeMap = new HashMap<>();
        for(GVendor supplier : suppliers) {
            List<String> siteCodes = getSupplierSiteCodes(session, supplier.getVNumber(), businessUnitList);
            siteCodeMap.put(supplier.getVNumber(), new HashSet<String>(siteCodes));
        }
        return siteCodeMap;
    }
}
