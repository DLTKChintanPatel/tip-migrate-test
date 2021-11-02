// LINT_TAG B2918D577F093680725E7E38C8C6169258B3841471BBAC8F1DD1DB034DA12E81
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CaTypeDefectLocationRel;
import com.tiptech.tipqadatamodel.domain.GDefectLocation;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;

import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author lgh
 */

@Repository(value = "DefectLocationDAO")
@Transactional
public class DefectLocationDAO extends BaseDAO {
    @Autowired
    private SessionFactory sessionFactory;

    public List<GDefectLocation> getDefectLocations(String moduleType, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GDefectLocation.class);
        if("IR".equals(moduleType)) {
            cr.add(
                    Restrictions.or(
                            Restrictions.eq("appliesToIp", "T"),
                            Restrictions.eq("appliesToRi", "T")));
        } else if ("NC".equals(moduleType)) {
            cr.add(Restrictions.eq("appliesToNc", "T"));
        } else if("IP".equals(moduleType)){
            cr.add(Restrictions.eq("appliesToIp", "T"));
        } else if("RI".equals(moduleType)){
            cr.add(Restrictions.eq("appliesToRi", "T"));
        }

        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.asc("defectLocation"));

        return (List<GDefectLocation>) cr.list();
    }
    
     public List<GDefectLocation> getCaDefectLocation (List<String> businessUnits, String caType, String useCaToDefectLocation){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDefectLocation.class);
        if(useCaToDefectLocation.equalsIgnoreCase("T")){
            DetachedCriteria detachedCr = DetachedCriteria.forClass(CaTypeDefectLocationRel.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnits));
            detachedCr.add(Restrictions.eq("caType", caType));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("defectLocation")));
            cr.add(Subqueries.propertyIn("defectLocation", detachedCr));
        }
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("appliesToCa", "T"));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.asc("defectLocation"));
        
        List<GDefectLocation> caDefectLocation = cr.list();   
        return caDefectLocation;
      }
     
     public List<GDefectLocation> getDefectLocationList(List<String> businessUnits, String moduleType, String defectLocation, String defectLocDesc){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDefectLocation.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        if(!StringHelper.isNullorEmpty(moduleType)){
            switch (moduleType){
            case "CA":
                cr.add(Restrictions.eq("appliesToCa", "T"));
                break;
            case "IP":
                cr.add(Restrictions.eq("appliesToIp", "T"));
                break;
            case "NC":
                cr.add(Restrictions.eq("appliesToNc", "T"));
                break;
            case "RI":
                cr.add(Restrictions.eq("appliesToRi", "T"));
                break;
            case "SFE":
                cr.add(Restrictions.eq("appliesToSfe", "T"));
                break;
            default:
                break;
            }
        }
        
        if(!StringHelper.isNullorEmpty(defectLocation)){
           if(defectLocation.contains("%") || defectLocation.contains("_")){
               cr.add(Restrictions.like("defectLocation", defectLocation));
           }else{
               cr.add(Restrictions.eq("defectLocation", defectLocation));
           }
        }
        if(!StringHelper.isNullorEmpty(defectLocDesc)){
           if(defectLocDesc.contains("%") || defectLocDesc.contains("_")){
               cr.add(Restrictions.like("defectLocDesc", defectLocDesc));
           }else{
               cr.add(Restrictions.eq("defectLocDesc", defectLocDesc));
           }
        }
        cr.addOrder(Order.asc("defectLocation"));
        
        List<GDefectLocation> caDefectLocation = cr.list();   
        return caDefectLocation;
     }
     
     public List<GDefectLocation> getDefectLocationList(List<String> businessUnits, String RStatus, GDefectLocation defectLocation){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDefectLocation.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        if(!StringHelper.isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }else{
           cr.add(Restrictions.eq("RStatus", "A")); 
        }
        
        
        if(!StringHelper.isNullorEmpty(defectLocation.getDefectLocation())){
           if(defectLocation.getDefectLocation().contains("%") || defectLocation.getDefectLocation().contains("_")){
               cr.add(Restrictions.like("defectLocation", defectLocation.getDefectLocation()));
           }else{
               cr.add(Restrictions.eq("defectLocation", defectLocation.getDefectLocation()));
           }
        }
        if(!StringHelper.isNullorEmpty(defectLocation.getDefectLocDesc())){
           if(defectLocation.getDefectLocDesc().contains("%") || defectLocation.getDefectLocDesc().contains("_")){
               cr.add(Restrictions.like("defectLocDesc", defectLocation.getDefectLocDesc()));
           }else{
               cr.add(Restrictions.eq("defectLocDesc", defectLocation.getDefectLocDesc()));
           }
        }
        
        if(!StringHelper.isNullorEmpty(defectLocation.getAppliesToCa())){
             cr.add(Restrictions.eq("appliesToCa", defectLocation.getAppliesToCa()));
        }
        
        if(!StringHelper.isNullorEmpty(defectLocation.getAppliesToIp())){
             cr.add(Restrictions.eq("appliesToIp", defectLocation.getAppliesToIp()));
        }
        
        if(!StringHelper.isNullorEmpty(defectLocation.getAppliesToNc())){
             cr.add(Restrictions.eq("appliesToNc", defectLocation.getAppliesToNc()));
        }
        
        if(!StringHelper.isNullorEmpty(defectLocation.getAppliesToRi())){
             cr.add(Restrictions.eq("appliesToRi", defectLocation.getAppliesToRi()));
        }
        
        if(!StringHelper.isNullorEmpty(defectLocation.getAppliesToSfe())){
             cr.add(Restrictions.eq("appliesToSfe", defectLocation.getAppliesToSfe()));
        }
        cr.addOrder(Order.asc("defectLocation"));
        List<GDefectLocation> caDefectLocation = cr.list();   
        return caDefectLocation;
     }
     
    public void updateSaveDefectLocation(GDefectLocation defectLocation, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                defectLocation.setRStatus("A");
                session.save(defectLocation);
            }
            else{
                session.update(defectLocation);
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
    
    public GDefectLocation getDefectLocation (List<String> businessUnits, String defectLocation){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDefectLocation.class);
        cr.add(Restrictions.eq("defectLocation", defectLocation));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GDefectLocation response = (GDefectLocation) cr.uniqueResult();   
        return response;
    }

    public GDefectLocation getGDefectLocationByModuleName(String defectLocation, EnumTypes.MODULE_NAME moduleName, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "defectLocation", defectLocation));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        switch (moduleName) {
            case CA:
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCa", "T"));
                break;
            default:
                break;
        }
        return querySingle(GDefectLocation.class, conditions);
    }

    public List<GDefectLocation> getGDefectLocationList(List<String> defectLocationList, List<String> businessUnitList, String rStatus) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "defectLocation", defectLocationList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (!StringHelper.isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        return queryList(GDefectLocation.class, conditions);
    }
}
