// LINT_TAG 6F7265C8C2AF13B163E618CFC08E088499FF05F9B2D4F776F05C8FD6ED5485BB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GStandardText;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import java.util.ArrayList;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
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
    
    public GStandardText getStandardTextRecord(List<String> businessUnitList, String shortDesc) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GStandardText.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("shortDesc", shortDesc));
        GStandardText standardText = (GStandardText) cr.uniqueResult();
        return standardText;
    }
    
    public List<GStandardText> getCriteriaStatusList(GStandardText standardText, String RStatus, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GStandardText> criteria = builder.createQuery(GStandardText.class);
        Root<GStandardText> root = criteria.from(GStandardText.class);

        List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));

        if(!StringHelper.isNullorEmpty(RStatus)){
            predicates.add(builder.equal(root.get("RStatus"), RStatus));
        }else{
            predicates.add(builder.equal(root.get("RStatus"), "A"));
        }
  
        if(!StringHelper.isNullorEmpty(standardText.getShortDesc())){
            if(standardText.getShortDesc().contains("%") || standardText.getShortDesc().contains("_")){
                predicates.add(builder.like(root.get("shortDesc"), standardText.getShortDesc()));
            }else{
                predicates.add(builder.equal(root.get("shortDesc"), standardText.getShortDesc()));
            }
        }
        
        if(!StringHelper.isNullorEmpty(standardText.getAppliesToAmCriteria())){
            predicates.add(builder.equal(root.get("appliesToAmCriteria"), standardText.getAppliesToAmCriteria()));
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
            predicates.add(builder.equal(root.get("appliesToRiResult"), standardText.getAppliesToRiResult()));
        }
        
        if(!StringHelper.isNullorEmpty(standardText.getAppliesToCaDiscrepancy())){
            predicates.add(builder.equal(root.get("appliesToCaDiscrepancy"), standardText.getAppliesToCaDiscrepancy()));
        }
        
        if(!StringHelper.isNullorEmpty(standardText.getAppliesToCaCause())){
            predicates.add(builder.equal(root.get("appliesToCaCause"), standardText.getAppliesToCaCause()));
        }
        
        if(!StringHelper.isNullorEmpty(standardText.getAppliesToCaFollowup())){
            predicates.add(builder.equal(root.get("appliesToCaFollowup"), standardText.getAppliesToCaFollowup()));
        }
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GStandardText> response = session.createQuery(criteria).getResultList();

        return response;
    }
    
    public List<GStandardText> getStandardTextListForCa(GStandardText standardText, String RStatus, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GStandardText> criteria = builder.createQuery(GStandardText.class);
        Root<GStandardText> root = criteria.from(GStandardText.class);

        List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));

        if(!StringHelper.isNullorEmpty(RStatus)){
            predicates.add(builder.equal(root.get("RStatus"), RStatus));
        }else{
            predicates.add(builder.equal(root.get("RStatus"), "A"));
        }
        
        predicates.add(builder.or(
                    builder.equal(root.get("appliesToCaDiscrepancy"), "T"),
                    builder.equal(root.get("appliesToCaCause"), "T"),
                    builder.equal(root.get("appliesToCaFollowup"), "T")));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.select(root).orderBy(
                builder.asc(root.get("shortDesc"))
        );
        List<GStandardText> response = session.createQuery(criteria).getResultList();

        return response;
    }
    
    public Long updateSaveStandardText(GStandardText standardText, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        long uniquesn = 0;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                ZNextId zNextId = null;
                zNextId = getNext("G_STANDARD_TEXT", standardText.getBusinessUnit(), "UNIQUESN");
                standardText.setUniquesn(zNextId.getNextId());
                uniquesn = zNextId.getNextId();
                standardText.setRStatus("A");
                session.save(standardText);
            }
            else{
                uniquesn = standardText.getUniquesn();
                session.update(standardText);
            }

            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        return uniquesn;
    }
    
    public GStandardText getStandardText(String businessUnit, Long uniquesn) throws Exception{
        if (businessUnit == null){
            return null;//Malformed input.
        }
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GStandardText.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("uniquesn", uniquesn));
        cr.add(Restrictions.eq("RStatus", "A"));
        GStandardText gStandardtext = (GStandardText) cr.uniqueResult();  
        return gStandardtext;
    }

    public List<GStandardText> getGStandardTextList(List<String> descriptionList, List<String> businessUnitList, String rStatus) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "shortDesc", descriptionList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (!StringHelper.isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        return queryList(GStandardText.class, conditions);
    }
}
