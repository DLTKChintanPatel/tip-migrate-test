/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CaTypeCcCdRel;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.domain.NcTypeCcCdRel;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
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
 * @author Anand
 */
@Repository(value = "GCauseCodesDAO")
@Transactional
public class GCauseCodesDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
     public List<GCauseCodes> getCaCauseCodesForCa (List<String> businessUnitList, String caType, String useCaToCc){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCauseCodes.class);
        if(useCaToCc.equalsIgnoreCase("T")){
            DetachedCriteria detachedCr = DetachedCriteria.forClass(CaTypeCcCdRel.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnitList));
            detachedCr.add(Restrictions.eq("caType", caType));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("causeCode")));
            cr.add(Subqueries.propertyIn("causeCode", detachedCr));
        }
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("caTrace","T"));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.asc("causeCode"));
        List<GCauseCodes> CaCauseCodes = cr.list();   
        return CaCauseCodes;
      }
     
     public List<GCauseCodes> getCauseCodesForNc(List<String> businessUnitList, String ncType, String useNcToCc){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCauseCodes.class);
        if(useNcToCc.equalsIgnoreCase("T")){
            DetachedCriteria detachedCr = DetachedCriteria.forClass(NcTypeCcCdRel.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnitList));
            detachedCr.add(Restrictions.eq("ncType", ncType));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("causeCode")));
            cr.add(Subqueries.propertyIn("causeCode", detachedCr));
        }
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("ncTrace","T"));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GCauseCodes> causeCodesForNc = cr.list();   
        return causeCodesForNc;
    }
     
     public List<GCauseCodes> getCauseCodeList(List<String> businessUnitList, String causeCode, String causeLongDesc, String moduleType){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCauseCodes.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        if(!StringHelper.isNullorEmpty(moduleType)){
           switch (moduleType){
               case "NC":
                   cr.add(Restrictions.eq("ncTrace", "T"));
                   break;
               case "NC_Cause":
                   cr.add(Restrictions.eq("ncTraceCauseScr", "T"));
                   break;
               case "CA":
                   cr.add(Restrictions.eq("caTrace", "T"));
                   break;
               case "CH":
                   cr.add(Restrictions.eq("chTrace", "T"));
                   break;
               case "SPR":
                   cr.add(Restrictions.eq("appliesToSpr", "T"));
                   break;
               default: break;
           }
        }
        if(!StringHelper.isNullorEmpty(causeCode)){
           if(causeCode.contains("%") || causeCode.contains("_")){
               cr.add(Restrictions.like("causeCode", causeCode));
           }else{
               cr.add(Restrictions.eq("causeCode", causeCode));
           }
        }
        if(!StringHelper.isNullorEmpty(causeLongDesc)){
           if(causeLongDesc.contains("%") || causeLongDesc.contains("_")){
               cr.add(Restrictions.like("causeLongDesc", causeLongDesc));
           }else{
               cr.add(Restrictions.eq("causeLongDesc", causeLongDesc));
           }
        }
        List<GCauseCodes> causeCodesList = cr.list();  
        return causeCodesList;
     }
}
