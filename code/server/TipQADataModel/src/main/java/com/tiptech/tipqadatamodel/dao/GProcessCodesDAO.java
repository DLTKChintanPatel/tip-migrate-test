/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AmAuditToProc;
import com.tiptech.tipqadatamodel.domain.CaTypeCategoryCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeProcessCdRel;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.DetachedCriteria;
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
@Repository(value = "GProcessCodesDAO")
@Transactional
public class GProcessCodesDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
     public List<GProcessCodes>  getCaProcessCodes (List<String> businessUnitList, String caType, String useCaToProcess){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GProcessCodes.class);
        if(useCaToProcess.equalsIgnoreCase("T")){
            DetachedCriteria detachedCr = DetachedCriteria.forClass(CaTypeProcessCdRel.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnitList));
            detachedCr.add(Restrictions.eq("caType", caType));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("processCode")));
            cr.add(Subqueries.propertyIn("processCode", detachedCr));
        }
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("appliesToCa", "T"));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GProcessCodes> CaProcessCodes = cr.list();   
        return CaProcessCodes;
      }
     
      public List<GProcessCodes> getProcessCodesForNc (List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GProcessCodes.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("appliesToNcCreate", "T"));
        List<GProcessCodes> processCodes = cr.list();   
        return processCodes;
      }
      
    public List<GProcessCodes> getProcessCodesForSr (List<String> businessUnitList){
      Session session = sessionFactory.getCurrentSession();
      Criteria cr = session.createCriteria(GProcessCodes.class);
      cr.add(Restrictions.in("businessUnit", businessUnitList));
      cr.add(Restrictions.eq("appliesToSr", "T"));
      List<GProcessCodes> processCodes = cr.list();   
      return processCodes;
    }
    
    public List<GProcessCodes> getProcessCodesForAM (List<String> businessUnitList){
      Session session = sessionFactory.getCurrentSession();
      Criteria cr = session.createCriteria(GProcessCodes.class);
      cr.add(Restrictions.in("businessUnit", businessUnitList));
      cr.add(Restrictions.eq("appliesToAm", "T"));
      List<GProcessCodes> processCodes = cr.list();   
      return processCodes;
    }
    
    public GProcessCodes getProcessCodeForAM (String processCode, List<String> businessUnitList){
      Session session = sessionFactory.getCurrentSession();
      Criteria cr = session.createCriteria(GProcessCodes.class);
      cr.add(Restrictions.in("businessUnit", businessUnitList));
      cr.add(Restrictions.eq("processCode", processCode));
      cr.add(Restrictions.eq("appliesToAm", "T"));
      GProcessCodes gProcessCode = (GProcessCodes) cr.uniqueResult();   
      return gProcessCode;
    }
    
    
    public boolean isProcessCodeInList(String amsn, String processCode, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(AmAuditToProc.class);
        cr.add(Restrictions.eq("amsn", amsn));
        cr.add(Restrictions.eq("processCode", processCode));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<AmAuditToProc> processCodes = cr.list();
        return processCodes.size()>0? true : false;
        
    }
    
    public List<GProcessCodes> getProcessCodesForProcessToCommonInAudit(String processCode, String description, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GProcessCodes.class);
        if(!isNullorEmpty(processCode)){
            cr.add(Restrictions.like("processCode", processCode));

        }
        if(!isNullorEmpty(description)){
            cr.add(Restrictions.like("processDesc", description));
        }

        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("appliesToAm", "T"));
        List<GProcessCodes> processCodes = cr.list();   
        return processCodes;
    }
    
}
