/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GFactoryCode;
import com.tiptech.tipqadatamodel.dto.FindFormFactoryCodeRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author lgh
 */

@Repository(value = "FactoryDAO")
@Transactional
public class FactoryDAO {
    @Autowired
    private SessionFactory sessionFactory;    
    
    public GFactoryCode getFactory(String aFactory, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
               
        Criteria cr = session.createCriteria(GFactoryCode.class);
        cr.add(Restrictions.eq("factoryCode", aFactory));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        GFactoryCode gFactoryCode = (GFactoryCode) cr.uniqueResult();
        return gFactoryCode;
    }
    
    public List<GFactoryCode> getFactoryCodesBasedOnModule(List<String> businessUnits, String module) {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GFactoryCode.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        
        if(!StringHelper.isNullorEmpty(module)){
            cr.add(Restrictions.eq(StringHelper.formatAppliesTo(module), "T"));
        }
        
        List<GFactoryCode> factoryCodes = cr.list();
        return factoryCodes;     
    }
    
    public List<GFactoryCode> getFactoryCodesPerModule(List<String> businessUnits, FindFormFactoryCodeRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GFactoryCode.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        
        if(!StringHelper.isNullorEmpty(req.getModuleType())){
            cr.add(Restrictions.eq(StringHelper.formatAppliesTo(req.getModuleType()), "T"));
        }
        
        if(!StringHelper.isNullorEmpty(req.getDescription())){
            if(req.getDescription().contains("%") || req.getDescription().contains("_")){
                cr.add(Restrictions.like("factoryDesc", req.getDescription()));
            }else{
                cr.add(Restrictions.eq("factoryDesc", req.getDescription()));
            }
            
        }
        
        if(!StringHelper.isNullorEmpty(req.getFactoryCode())){
            if(req.getFactoryCode().contains("%") || req.getFactoryCode().contains("_")){
                cr.add(Restrictions.like("factoryCode", req.getFactoryCode()));
            }else{
                cr.add(Restrictions.eq("factoryCode", req.getFactoryCode()));
            }
        } 
        List<GFactoryCode> factoryCodes = cr.list();
        return factoryCodes;     
    }
    
    public List<String> getFactoryCodeCaTypeRelation (List<String> businessUnits, String caType, String useCaTypeToFactory){
        
        StringBuilder sql = new StringBuilder(512);
         sql.append("SELECT G_FACTORY_CODE.FACTORY_CODE \n");
         sql.append("FROM G_FACTORY_CODE \n");
         sql.append("WHERE     (G_FACTORY_CODE.BUSINESS_UNIT IN (:businessUnits)) \n");
         sql.append("AND (APPLIES_TO_CA = 'T') \n");
         sql.append("AND (R_STATUS = 'A') \n");
         if ( "T".equals(useCaTypeToFactory) ) {
            sql.append("AND FACTORY_CODE IN (SELECT FACTORY_CODE \n");
            sql.append("FROM CA_TYPE_FACTORY_CODE_REL \n");
            sql.append("WHERE CA_TYPE = :caType AND BUSINESS_UNIT IN (:businessUnits)) \n");
         }
         sql.append("ORDER BY FACTORY_CODE \n");

         Session session = sessionFactory.getCurrentSession();
         SQLQuery query = session.createSQLQuery(sql.toString());
         query.setParameterList("businessUnits", businessUnits);
         if ( "T".equals(useCaTypeToFactory) ) {
            query.setParameter("caType", caType);
         }
         
         List<String> queryResponse = query.list();
            
         
         return queryResponse;
    }
}
