// LINT_TAG 93C463B80B8A51A0F335BD357A17EB2802C1A382960334576D5F58B0DD8B0537
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GStandardText;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Anand
 */
@Repository(value = "GStandardTextDAO")
@Transactional
public class GStandardTextDAO extends BaseDAO{
    
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GStandardText> getStandardText(List<String> businessUnitList, String appliesToRiCriteria) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GStandardText.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("appliesToRiCriteria", appliesToRiCriteria));
        List<GStandardText> siStdLines = cr.list();
        return siStdLines;
    }
    
    public List<GStandardText> getCriteriaStatusList(GStandardText standardText, String RStatus, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GStandardText> criteria = builder.createQuery(GStandardText.class);
        Root<GStandardText> root = criteria.from(GStandardText.class);

        List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));

        if(!StringHelper.isNullorEmpty(RStatus)){
            predicates.add(builder.equal(root.get("rStatus"), RStatus));
        }else{
            predicates.add(builder.equal(root.get("rStatus"), "A"));
        }
  
        if(!StringHelper.isNullorEmpty(standardText.getShortDesc())){
            if(standardText.getShortDesc().contains("%") || standardText.getShortDesc().contains("_")){
                predicates.add(builder.like(root.get("shortDesc"), standardText.getShortDesc()));
            }else{
                predicates.add(builder.equal(root.get("shortDesc"), standardText.getShortDesc()));
            }
        }
        
        if(!StringHelper.isNullorEmpty(standardText.getAppliesToAmResult())){
            predicates.add(builder.equal(root.get("appliesToAmCriteria"), standardText.getAppliesToAmResult()));
        }
        
        if(!StringHelper.isNullorEmpty(standardText.getAppliesToAmResult())){
            predicates.add(builder.equal(root.get("appliesToAmResult"), standardText.getAppliesToAmResult()));
        }
        
        if(!StringHelper.isNullorEmpty(standardText.getAppliesToGtCriteria())){
            predicates.add(builder.equal(root.get("appliesToGtCriteria"), standardText.getAppliesToGtCriteria()));
        }
        
        if(!StringHelper.isNullorEmpty(standardText.getAppliesToGtResult())){
            predicates.add(builder.equal(root.get("appliesToGtResult"), standardText.getAppliesToGtResult()));
        }
        
        if(!StringHelper.isNullorEmpty(standardText.getAppliesToChProduct())){
            predicates.add(builder.equal(root.get("appliesToChProduct"), standardText.getAppliesToChProduct()));
        }
        
        if(!StringHelper.isNullorEmpty(standardText.getAppliesToChComplaint())){
            predicates.add(builder.equal(root.get("appliesToChComplaint"), standardText.getAppliesToChComplaint()));
        }
        
        if(!StringHelper.isNullorEmpty(standardText.getAppliesToChEval())){
            predicates.add(builder.equal(root.get("appliesToChEval"), standardText.getAppliesToChEval()));
        }
        
        if(!StringHelper.isNullorEmpty(standardText.getAppliesToChCause())){
            predicates.add(builder.equal(root.get("appliesToChCause"), standardText.getAppliesToChCause()));
        }
        
        if(!StringHelper.isNullorEmpty(standardText.getAppliesToChClose())){
            predicates.add(builder.equal(root.get("appliesToChClose"), standardText.getAppliesToChClose()));
        }
        
        if(!StringHelper.isNullorEmpty(standardText.getAppliesToSnTestInsp())){
            predicates.add(builder.equal(root.get("appliesToSnTestInsp"), standardText.getAppliesToSnTestInsp()));
        }
        
        if(!StringHelper.isNullorEmpty(standardText.getAppliesToIpResult())){
            predicates.add(builder.equal(root.get("appliesToIpResult"), standardText.getAppliesToIpResult()));
        }
        
        if(!StringHelper.isNullorEmpty(standardText.getAppliesToIpCriteria())){
            predicates.add(builder.equal(root.get("appliesToIpCriteria"), standardText.getAppliesToIpCriteria()));
        }
        
        if(!StringHelper.isNullorEmpty(standardText.getAppliesToIpFaiScope())){
            predicates.add(builder.equal(root.get("appliesToIpFaiScope"), standardText.getAppliesToIpFaiScope()));
        }
        
        if(!StringHelper.isNullorEmpty(standardText.getAppliesToRiCriteria())){
            predicates.add(builder.equal(root.get("appliesToRiCriteria"), standardText.getAppliesToRiCriteria()));
        }
        
        if(!StringHelper.isNullorEmpty(standardText.getAppliesToRiResult())){
            predicates.add(builder.equal(root.get("appliesToRiResult"), standardText.getAppliesToRiCriteria()));
        }
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GStandardText> response = session.createQuery(criteria).getResultList();

        return response;
    }
    
}
