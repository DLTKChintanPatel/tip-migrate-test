// LINT_TAG F1C3A926A51670D62F1EB2C38E3B32FF141E8E229AB3ED8913051F278B9D632A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CaTypeCcCdRel;
import com.tiptech.tipqadatamodel.domain.ChTypeToCause;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.domain.NcTypeCcCdRel;
import com.tiptech.tipqadatamodel.util.StringHelper;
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

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author Anand
 */
@Repository(value = "GCauseCodesDAO")
@Transactional
public class GCauseCodesDAO extends BaseDAO {
    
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
        if ("T".equalsIgnoreCase(useNcToCc)){
            DetachedCriteria detachedCr = DetachedCriteria.forClass(NcTypeCcCdRel.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnitList));
            detachedCr.add(Restrictions.eq("ncType", ncType));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("causeCode")));
            cr.add(Subqueries.propertyIn("causeCode", detachedCr));
        }
        cr.add(Restrictions.in("businessUnit", businessUnitList));
//        cr.add(Restrictions.eq("ncTrace","T")); Issue # 37119
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.asc("causeCode"));
        List<GCauseCodes> causeCodesForNc = cr.list();   
        return causeCodesForNc;
    }
     
    public List<GCauseCodes> getCuaseCodeForCh(List<String> businessUnits, String chType, String useChTypeRel){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCauseCodes.class);
        if ("T".equalsIgnoreCase(useChTypeRel)){
            DetachedCriteria detachedCr = DetachedCriteria.forClass(ChTypeToCause.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnits));
            detachedCr.add(Restrictions.eq("chType", chType));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("causeCode")));
            cr.add(Subqueries.propertyIn("causeCode", detachedCr));
        }
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("chTrace","T"));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.asc("causeCode"));
        List<GCauseCodes> causeCodesBasedOnChType = cr.list();   
        return causeCodesBasedOnChType;
    }
     
    public GCauseCodes getCauseCode(String causeCode, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCauseCodes.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("causeCode", causeCode));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GCauseCodes> response = cr.list();
        GCauseCodes result = !response.isEmpty() ? response.get(0) : new GCauseCodes();
        return result;
    }

    public GCauseCodes getCauseCodeByModuleName(String causeCode, List<String> businessUnitList, String moduleType){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCauseCodes.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("causeCode", causeCode));
        cr.add(Restrictions.eq("RStatus", "A"));
        if(!StringHelper.isNullorEmpty(moduleType)) {
            switch (moduleType) {
                case "CA":
                    cr.add(Restrictions.eq("caTrace", "T"));
                    break;
                case "CH":
                    cr.add(Restrictions.eq("chTrace", "T"));
                    break;
                default:
                    break;
            }
        }
        GCauseCodes response = (GCauseCodes) cr.uniqueResult();
        return response;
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
        cr.addOrder(Order.asc("causeCode"));
        List<GCauseCodes> causeCodesList = cr.list();  
        return causeCodesList;
     }
     
    public List<GCauseCodes> getCmCauseCodeList(GCauseCodes causeCode, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCauseCodes.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        if(!StringHelper.isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
 
        if(!StringHelper.isNullorEmpty(causeCode.getCauseCode())){
           if(causeCode.getCauseCode().contains("%") || causeCode.getCauseCode().contains("_")){
               cr.add(Restrictions.like("causeCode", causeCode.getCauseCode()));
           }else{
               cr.add(Restrictions.eq("causeCode", causeCode.getCauseCode()));
           }
        }
        if(!StringHelper.isNullorEmpty(causeCode.getCauseLongDesc())){
           if(causeCode.getCauseLongDesc().contains("%") || causeCode.getCauseLongDesc().contains("_")){
               cr.add(Restrictions.like("causeLongDesc", causeCode.getCauseLongDesc()));
           }else{
               cr.add(Restrictions.eq("causeLongDesc", causeCode.getCauseLongDesc()));
           }
        }
        if(!StringHelper.isNullorEmpty(causeCode.getChargeV())){
            cr.add(Restrictions.like("chargeV", causeCode.getChargeV()));
        }
        if(!StringHelper.isNullorEmpty(causeCode.getPreventClosureIfUsed())){
            cr.add(Restrictions.like("preventClosureIfUsed", causeCode.getPreventClosureIfUsed()));
        }
        if(!StringHelper.isNullorEmpty(causeCode.getAllowPortalView())){
            cr.add(Restrictions.like("allowPortalView", causeCode.getAllowPortalView()));
        }
        if(!StringHelper.isNullorEmpty(causeCode.getNcTrace())){
            cr.add(Restrictions.like("ncTrace", causeCode.getNcTrace()));
        }
        if(!StringHelper.isNullorEmpty(causeCode.getNcTraceCauseScr())){
            cr.add(Restrictions.like("ncTraceCauseScr", causeCode.getNcTraceCauseScr()));
        }
        if(!StringHelper.isNullorEmpty(causeCode.getCaTrace())){
            cr.add(Restrictions.like("caTrace", causeCode.getCaTrace()));
        }
        if(!StringHelper.isNullorEmpty(causeCode.getChTrace())){
            cr.add(Restrictions.like("chTrace", causeCode.getChTrace()));
        }
        if(!StringHelper.isNullorEmpty(causeCode.getAppliesToFracas())){
            cr.add(Restrictions.like("appliesToFracas", causeCode.getAppliesToFracas()));
        }
        if(!StringHelper.isNullorEmpty(causeCode.getAppliesToSpr())){
            cr.add(Restrictions.like("appliesToSpr", causeCode.getAppliesToSpr()));
        }
        if(!StringHelper.isNullorEmpty(causeCode.getResetSkipLot())){
            cr.add(Restrictions.like("resetSkipLot", causeCode.getResetSkipLot()));
        }
        if(!StringHelper.isNullorEmpty(causeCode.getAppliesToSampling())){
            cr.add(Restrictions.like("appliesToSampling", causeCode.getAppliesToSampling()));
        }
        if(!StringHelper.isNullorEmpty(causeCode.getUpdateSkipLotWca())){
            cr.add(Restrictions.like("updateSkipLotWca", causeCode.getUpdateSkipLotWca()));
        }
        if(!StringHelper.isNullorEmpty(causeCode.getUpdateSkipLotWcl())){
            cr.add(Restrictions.like("updateSkipLotWcl", causeCode.getUpdateSkipLotWcl()));
        }
        if(!StringHelper.isNullorEmpty(causeCode.getUpdateSkipLotCls())){
            cr.add(Restrictions.like("updateSkipLotCls", causeCode.getUpdateSkipLotCls()));
        }
        if(!StringHelper.isNullorEmpty(causeCode.getCostpointDisposition())){
            cr.add(Restrictions.like("costpointDisposition", causeCode.getCostpointDisposition()));
        }
        cr.addOrder(Order.asc("causeCode"));
        List<GCauseCodes> causeCodesList = cr.list();  
        return causeCodesList;
     }
    
    public void updateSaveCauseCode(GCauseCodes causeCode, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                causeCode.setRStatus("A");
                session.save(causeCode);
            }
            else{
                session.update(causeCode);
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

    public List<GCauseCodes> getGCauseCodesList(List<String> causeCodesList, List<String> businessUnitList, String rStatus) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "causeCode", causeCodesList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (!StringHelper.isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        return queryList(GCauseCodes.class, conditions);
    }
}
