// LINT_TAG 31A4786511296496895505CD594500248A1DF95C6F4F03EACEBD345526DCE63F
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ChManufacturerSite;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "ChManufacturerSiteDao")
@Transactional
public class ChManufacturerSiteDao extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public ChManufacturerSite getManufacturerSite(String manufactureSite, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChManufacturerSite> criteria = builder.createQuery(ChManufacturerSite.class);
        Root<ChManufacturerSite> root = criteria.from(ChManufacturerSite.class);
        criteria.select(root).where(
            builder.equal(root.get("manufactureSite"), manufactureSite),
            builder.in(root.get("businessUnit")).value(businessUnits)
        );
        ChManufacturerSite ChManufacturerSite = session.createQuery(criteria).uniqueResult();
        return ChManufacturerSite;
    }
    
    public List<ChManufacturerSite> getManufacturerSiteList(String manufactureSite, String manufactureSiteDesc, String rStatus, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChManufacturerSite> criteria = builder.createQuery(ChManufacturerSite.class);
        Root<ChManufacturerSite> root = criteria.from(ChManufacturerSite.class);
        
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        
        if(!StringHelper.isNullorEmpty(rStatus)){
            predicates.add(builder.equal(root.get("RStatus"), rStatus));
        }else{
            predicates.add(builder.equal(root.get("RStatus"), "A"));
        }
        
        if(!StringHelper.isNullorEmpty(manufactureSite)){
            if(manufactureSite.contains("%") || manufactureSite.contains("_")){
                predicates.add(builder.like(root.get("manufactureSite"), manufactureSite));
            }else{
                predicates.add(builder.equal(root.get("manufactureSite"), manufactureSite));
            }
        }
        
        if(!StringHelper.isNullorEmpty(manufactureSiteDesc)){
            if(manufactureSiteDesc.contains("%") || manufactureSiteDesc.contains("_")){
                predicates.add(builder.like(root.get("manufactureSiteDesc"), manufactureSiteDesc));
            }else{
                predicates.add(builder.equal(root.get("manufactureSiteDesc"), manufactureSiteDesc));
            }
        }
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<ChManufacturerSite> manufacturerSiteList = session.createQuery(criteria).getResultList();
        return manufacturerSiteList;
    }
}