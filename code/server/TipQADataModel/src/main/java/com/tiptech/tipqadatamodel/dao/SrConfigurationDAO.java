package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrConfiguration;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.MatchMode;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projection;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "SrConfigurationDAO")
@Transactional
public class SrConfigurationDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public SrConfiguration getSrConfiguration(String categoryName, String businessUnit, Long srCategoryRev){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrConfiguration.class);
        cr.add(Restrictions.eq("srCategory", categoryName));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("srCategoryRev", srCategoryRev));
        List<SrConfiguration> srConfigList = cr.list();

        if ( srConfigList.size() == 0){
            SrConfiguration srConfig = new SrConfiguration();
            srConfig.setBusinessUnit(businessUnit);
            srConfig.setSrCategory(categoryName);
            srConfig.setSrCategoryRev(srCategoryRev);
            return srConfig;
        } else {
            return (SrConfiguration)srConfigList.get(0);
        }
            
    }

    public SrConfiguration getSrConfigurationDetails(String categoryName, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        
        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(SrConfiguration.class);
        Projection proj = Projections.max("srCategoryRev");
        maxRevisionQuery.add(Restrictions.eq("srCategory", categoryName));
        maxRevisionQuery.add(Restrictions.eq("businessUnit", businessUnit));    
        maxRevisionQuery.setProjection(proj);      
        
        Criteria cr = session.createCriteria(SrConfiguration.class);
        cr.add(Restrictions.eq("srCategory", categoryName));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Subqueries.propertyEq("srCategoryRev", maxRevisionQuery));
       
        List<SrConfiguration> srConfigList = cr.list();

        if ( srConfigList.size() == 0){
            SrConfiguration srConfig = new SrConfiguration();
            srConfig.setBusinessUnit(businessUnit);
            srConfig.setSrCategory(categoryName);
            srConfig.setSrCategoryRev(0);
            return srConfig;
        } else {
            return (SrConfiguration)srConfigList.get(0);
        }
            
    }

    public Boolean createOrUpdateSrConfiguration(SrConfiguration srConfiguration){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(srConfiguration); 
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
