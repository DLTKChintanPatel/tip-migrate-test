// LINT_TAG BFA3141476393A0384832E822CF20C838392051657837576E80DFDFD5B5EEF8D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CaCategory;
import com.tiptech.tipqadatamodel.domain.CaTypeCategoryCdRel;
import com.tiptech.tipqadatamodel.dto.CaCategoryListRequestDTO;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.List;
import static java.util.Objects.isNull;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;


/**
 *
 * @author Anand
 */

@Repository(value = "CaCategoryDAO")
@Transactional
public class CaCategoryDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
     public List<CaCategory> getCaCategories (List<String> businessUnitList, String caType, String useCaToCategory){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(CaCategory.class);
        if(useCaToCategory.equalsIgnoreCase("T")){
            DetachedCriteria detachedCr = DetachedCriteria.forClass(CaTypeCategoryCdRel.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnitList));
            detachedCr.add(Restrictions.eq("caType", caType));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("caCategory")));
            cr.add(Subqueries.propertyIn("caCategory", detachedCr));
        }
        cr.add(Restrictions.in("businessUnit", businessUnitList));
            cr.add(Restrictions.eq("RStatus", "A"));
        List<CaCategory> CaCategories = cr.list();   
        return CaCategories;
      }
     
    public List<CaCategory> getCaCategoriesByQuery (CaCategoryListRequestDTO req, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(CaCategory.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        if(!isNullorEmpty(req.getCaCategory())){
            cr.add(Restrictions.eq("caCategory", req.getCaCategory()));
        }
        if(!isNullorEmpty(req.getCaCategoryDesc())){
            cr.add(Restrictions.eq("caCategoryDesc", req.getCaCategoryDesc()));
        }
        if("I".equals(req.getRStatus())){
            cr.add(Restrictions.eq("RStatus", "I"));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        List<CaCategory> CaCategories = cr.list();   
        return CaCategories;
      }
    
    public CaCategory getcaCategory(String caCategory, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(CaCategory.class);
        cr.add(Restrictions.eq("caCategory", caCategory));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        
        CaCategory caCategoryRecord = (CaCategory) cr.uniqueResult();
        if (isNull(caCategoryRecord)) {
            return null;
        }
        return caCategoryRecord;
    }
    
    public Boolean updateCategoryRecord(CaCategory caCategory) throws Exception{
        Transaction tx = null;

        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(caCategory);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }
    
    public Boolean deleteCaCategoryRecord(String caCategory, String businessUnit) {
        StringBuilder sb = new StringBuilder(2048);
        sb.append("DELETE \n");
        sb.append("FROM CA_CATEGORY CA_CATEGORY \n");
        sb.append("WHERE CA_CATEGORY.CA_CATEGORY = :caCategory \n");
        sb.append("AND CA_CATEGORY.BUSINESS_UNIT = :businessUnit \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("caCategory", caCategory);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
        return true;
    }
    
}
