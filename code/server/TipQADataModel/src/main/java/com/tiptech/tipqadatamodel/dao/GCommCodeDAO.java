// LINT_TAG 403F821802075207E80B36912A34CD6E5F46F9C6B516C1A4A89F28C379D550B5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCommCode;
import com.tiptech.tipqadatamodel.domain.GCommCodeToClauseRel;
import com.tiptech.tipqadatamodel.domain.GCommCodeToLoginRel;
import com.tiptech.tipqadatamodel.dto.CommCodeLoginIdRelationDTO;
import com.tiptech.tipqadatamodel.dto.ListCommCodeRequestDTO;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author jmc
 */
@Repository(value = "GCommCodeDAO")
@Transactional
public class GCommCodeDAO {
    
    final static Logger logger = LogManager.getLogger(GCommCodeDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
     public List<GCommCode> getCommCodeList (List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCommCode.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GCommCode> commCodes = cr.list();   
        return commCodes;
    }
     
    public List<GCommCode> getCommodityCodeList(String commodityCode, String description, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCommCode.class);
        if(!isNullorEmpty(commodityCode)){
            if(commodityCode.contains("_") || commodityCode.contains("%"))
            {
                cr.add(Restrictions.like("commRefNum", commodityCode));
            }
            else{
                cr.add(Restrictions.eq("commRefNum", commodityCode));
            }
        }
        if(!isNullorEmpty(description)){
            if(description.contains("_") || description.contains("%"))
            {
                cr.add(Restrictions.like("commDesc", description));
            }
            else{
                cr.add(Restrictions.eq("commDesc", description));
            }
        }

        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GCommCode> commCodes = cr.list();   
        return commCodes;
    }
    
    public GCommCode getCommodityCode(String commodityCode, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCommCode.class);
        cr.add(Restrictions.eq("commRefNum", commodityCode));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        GCommCode commCodes = (GCommCode) cr.uniqueResult();   
        return commCodes;
    }
    
    public List<CommCodeLoginIdRelationDTO> getCommodityCodeToLoginIdRelationRecords(
            String commRefNum, 
            String businessUnit) {
        List<CommCodeLoginIdRelationDTO> commCodeLoginIdRelRecords = null;
         /*try {
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<GCommCodeToLoginRel> criteria = builder.createQuery(GCommCodeToLoginRel.class);
            Root<GCommCodeToLoginRel> root = criteria.from(GCommCodeToLoginRel.class);
            
            
            
         } catch (Exception ex) {
             logger.error("Unable to load all fields from the database.", ex);
         }*/
        return commCodeLoginIdRelRecords;
    }
    
    public List<GCommCode> listCommodityCodes(ListCommCodeRequestDTO req, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCommCode.class);
        if(!isNullorEmpty(req.getLoginId())){
            DetachedCriteria detachedCr = DetachedCriteria.forClass(GCommCodeToLoginRel.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnitList));
            detachedCr.add(Restrictions.eq("loginid", req.getLoginId()));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("commRefNum")));
            cr.add(Subqueries.propertyIn("commRefNum", detachedCr));
        }
        if(!isNullorEmpty(req.getClauseCode())){
            DetachedCriteria detachedCr = DetachedCriteria.forClass(GCommCodeToClauseRel.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnitList));
            detachedCr.add(Restrictions.eq("clauseCode", req.getClauseCode()));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("commRefNum")));
            cr.add(Subqueries.propertyIn("commRefNum", detachedCr));
        }
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        if(!isNullorEmpty(req.getCommRefNum())){
            if(req.getCommRefNum().contains("_") || req.getCommRefNum().contains("%"))
            {
                cr.add(Restrictions.like("commRefNum", req.getCommRefNum()));
            }
            else{
                cr.add(Restrictions.eq("commRefNum", req.getCommRefNum()));
            }
        }
        if(!isNullorEmpty(req.getCommDesc())){
            if(req.getCommDesc().contains("_") || req.getCommDesc().contains("%"))
            {
                cr.add(Restrictions.like("commDesc", req.getCommDesc()));
            }
            else{
                cr.add(Restrictions.eq("commDesc", req.getCommDesc()));
            }
        }
        if(req.getOpportunityCount() != null) {
            cr.add(Restrictions.eq("opportunityCount", req.getOpportunityCount()));
        }
        if(!isNullorEmpty(req.getRStatus())) {
            cr.add(Restrictions.eq("RStatus", req.getRStatus()));
        }
        List<GCommCode> commCodes = cr.list();
        return commCodes;
    }
    
    public void updateSaveCommodityCode(GCommCode commCode, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                commCode.setRStatus("A");
                session.save(commCode);
            }
            else{
                session.update(commCode);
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
    }
}
