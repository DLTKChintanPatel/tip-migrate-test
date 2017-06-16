/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrDelScale;
import com.tiptech.tipqadatamodel.domain.SrNcScale;
import com.tiptech.tipqadatamodel.domain.SrPoScale;
import com.tiptech.tipqadatamodel.domain.SrQicWeights;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SrSetupHist;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projection;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "SrSetupDAO")
@Transactional
public class SrSetupDAO {

    @Autowired
    private SessionFactory sessionFactory;
    
    public List<SrSetup> getActiveCategories(String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrSetup.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<SrSetup> srCategories = cr.list();
        return srCategories;
    }
    
    public SrSetup getActiveCategory(String categoryName, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrSetup.class);
        cr.add(Restrictions.eq("srCategory", categoryName));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        SrSetup srCategories = (SrSetup) cr.uniqueResult();
        return srCategories;
    }
    
    public List<SrSetupHist> getCategoryHistory(String srCategory, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrSetupHist.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("srCategory", srCategory));
        cr.addOrder(Order.desc("srCategoryRev"));
        List<SrSetupHist> srCategoryHist = cr.list();
        return srCategoryHist;
    }
    
    public SrSetupHist getMostRecentInactiveCategory(String categoryName, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        
        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(SrSetupHist.class);
        Projection proj = Projections.max("srCategoryRev");
        maxRevisionQuery.add(Restrictions.eq("srCategory", categoryName));
        maxRevisionQuery.add(Restrictions.eq("businessUnit", businessUnit));    
        maxRevisionQuery.setProjection(proj);      
        
        Criteria cr = session.createCriteria(SrSetupHist.class);
        cr.add(Restrictions.eq("srCategory", categoryName));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Subqueries.propertyEq("srCategoryRev", maxRevisionQuery));
        
        SrSetupHist srCategory = (SrSetupHist) cr.uniqueResult();
        return srCategory;
    }
    
    public List<SrDelScale> getRecDeliveryScale(String srCategory, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrDelScale.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("srCategory", srCategory));
        List<SrDelScale> recDelScale = cr.list();
        return recDelScale;
    }
    
    public List<SrNcScale> getNcScale(String srCategory, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrNcScale.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("srCategory", srCategory));
        List<SrNcScale> ncScale = cr.list();
        return ncScale;
    }
    
    public List<SrPoScale> getPoScale(String srCategory, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrPoScale.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("srCategory", srCategory));
        List<SrPoScale> poScale = cr.list();
        return poScale;
    }
    
    public List<SrQicWeights> getQicWeights(String srCategory, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrQicWeights.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("srCategory", srCategory));
        List<SrQicWeights> qciWeights = cr.list();
        return qciWeights;
    }
    
    public Boolean createOrUpdateSrCategory(SrSetup supplierCategory, List<SrDelScale> srDelScale, List<SrPoScale> srPoScale, List<SrNcScale> srNcScale, List<SrQicWeights> srQciWeights){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            SrSetupHist srSetupHist = new SrSetupHist();
            BeanUtils.copyProperties(supplierCategory, srSetupHist, PropertyHelper.getNullPropertyNames(supplierCategory)); 
            session.saveOrUpdate(supplierCategory); 
            session.save(srSetupHist);
            if(srDelScale != null){
                List<SrDelScale> oldSrDelScale = new ArrayList<>();
                oldSrDelScale = getRecDeliveryScale(supplierCategory.getSrCategory(), supplierCategory.getBusinessUnit());
                for(SrDelScale scale : oldSrDelScale){
                        session.delete(scale);
                }
                session.flush();
                for(SrDelScale scale : srDelScale){
                        session.save(scale);
                }
            }
            if(srPoScale != null){
                List<SrPoScale> oldSrPoScale = new ArrayList<>();
                oldSrPoScale = getPoScale(supplierCategory.getSrCategory(), supplierCategory.getBusinessUnit());
                for(SrPoScale scale : oldSrPoScale){
                    session.delete(scale);
                }
                session.flush();
                for(SrPoScale scale : srPoScale){
                    session.save(scale);
                }
            }
            if(srNcScale != null){
                List<SrNcScale> oldSrNcScale = new ArrayList<>();
                oldSrNcScale = getNcScale(supplierCategory.getSrCategory(), supplierCategory.getBusinessUnit());
                for(SrNcScale scale : oldSrNcScale){
                    session.delete(scale);
                }
                session.flush();
                for(SrNcScale scale : srNcScale){
                    session.merge(scale);
                }
            }
            if(srQciWeights != null){
                List<SrQicWeights> oldSrQicWeights = new ArrayList<>();
                oldSrQicWeights = getQicWeights(supplierCategory.getSrCategory(), supplierCategory.getBusinessUnit());
                for(SrQicWeights scale : oldSrQicWeights){
                    session.delete(scale);
                }
                session.flush();
                for(SrQicWeights scale : srQciWeights){
                    session.save(scale);
                }       
            }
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
    
    public Boolean deleteSrCategory(SrSetup supplierCategory){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            SrSetupHist srSetupHist = new SrSetupHist();
            BeanUtils.copyProperties(supplierCategory, srSetupHist, PropertyHelper.getNullPropertyNames(supplierCategory)); 
            session.delete(supplierCategory); 
            session.save(srSetupHist);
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
}
