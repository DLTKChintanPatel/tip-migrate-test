// LINT_TAG A81844DA6F020A05B97D1B4E7C29A0DD85A238EFA5D2F28450029AB58869522A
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
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "causeCode", causeCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        
        GCauseCodes result = querySingle(session, GCauseCodes.class, conditions);
        return result;
    }

    public GCauseCodes getCauseCodeByModuleName(String causeCode, List<String> businessUnitList, String moduleType){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "causeCode", causeCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        if(!StringHelper.isNullorEmpty(moduleType)) {
            switch (moduleType) {
                case "CA":
                    conditions.add(new QueryCondition(ConditionType.EQ, "caTrace", "T"));
                    break;
                case "CH":
                    conditions.add(new QueryCondition(ConditionType.EQ, "chTrace", "T"));
                    break;
                default:
                    break;
            }
        }
        return querySingle(GCauseCodes.class, conditions);
    }
     
     public List<GCauseCodes> getCauseCodeList(List<String> businessUnitList, String causeCode, String causeLongDesc, String moduleType){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        if(!StringHelper.isNullorEmpty(moduleType)){
           switch (moduleType){
               case "NC":
                   conditions.add(new QueryCondition(ConditionType.EQ, "ncTrace", "T"));
                   break;
               case "NC_Cause":
                   conditions.add(new QueryCondition(ConditionType.EQ, "ncTraceCauseScr", "T"));
                   break;
               case "CA":
                   conditions.add(new QueryCondition(ConditionType.EQ, "caTrace", "T"));
                   break;
               case "CH":
                   conditions.add(new QueryCondition(ConditionType.EQ, "chTrace", "T"));
                   break;
               case "SPR":
                   conditions.add(new QueryCondition(ConditionType.EQ, "appliesToSpr", "T"));
                   break;
               default: break;
           }
        }
        if(!StringHelper.isNullorEmpty(causeCode)){
           if(causeCode.contains("%") || causeCode.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "causeCode", causeCode));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "causeCode", causeCode));
           }
        }
        if(!StringHelper.isNullorEmpty(causeLongDesc)){
           if(causeLongDesc.contains("%") || causeLongDesc.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "causeLongDesc", causeLongDesc));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "causeLongDesc", causeLongDesc));
           }
        }
        List<OrderCondition> orders = new ArrayList<>();
		orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "causeCode"));
        List<GCauseCodes> causeCodesList = queryList(GCauseCodes.class, conditions, orders, session);
        return causeCodesList;
     }
     
    public List<GCauseCodes> getCmCauseCodeList(GCauseCodes causeCode, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!StringHelper.isNullorEmpty(RStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        }else{
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }
 
        if(!StringHelper.isNullorEmpty(causeCode.getCauseCode())){
           if(causeCode.getCauseCode().contains("%") || causeCode.getCauseCode().contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "causeCode", causeCode.getCauseCode()));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "causeCode", causeCode.getCauseCode()));
           }
        }
        if(!StringHelper.isNullorEmpty(causeCode.getCauseLongDesc())){
           if(causeCode.getCauseLongDesc().contains("%") || causeCode.getCauseLongDesc().contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "causeLongDesc", causeCode.getCauseLongDesc()));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "causeLongDesc", causeCode.getCauseLongDesc()));
           }
        }
        if(!StringHelper.isNullorEmpty(causeCode.getChargeV())){
            conditions.add(new QueryCondition(ConditionType.LIKE, "chargeV", causeCode.getChargeV()));
        }
        if(!StringHelper.isNullorEmpty(causeCode.getPreventClosureIfUsed())){
            conditions.add(new QueryCondition(ConditionType.LIKE, "preventClosureIfUsed", causeCode.getPreventClosureIfUsed()));
        }
        if(!StringHelper.isNullorEmpty(causeCode.getAllowPortalView())){
            conditions.add(new QueryCondition(ConditionType.LIKE, "allowPortalView", causeCode.getAllowPortalView()));
        }
        if(!StringHelper.isNullorEmpty(causeCode.getNcTrace())){
            conditions.add(new QueryCondition(ConditionType.LIKE, "ncTrace", causeCode.getNcTrace()));
        }
        if(!StringHelper.isNullorEmpty(causeCode.getNcTraceCauseScr())){
            conditions.add(new QueryCondition(ConditionType.LIKE, "ncTraceCauseScr", causeCode.getNcTraceCauseScr()));
        }
        if(!StringHelper.isNullorEmpty(causeCode.getCaTrace())){
            conditions.add(new QueryCondition(ConditionType.LIKE, "caTrace", causeCode.getCaTrace()));
        }
        if(!StringHelper.isNullorEmpty(causeCode.getChTrace())){
            conditions.add(new QueryCondition(ConditionType.LIKE, "chTrace", causeCode.getChTrace()));
        }
        if(!StringHelper.isNullorEmpty(causeCode.getAppliesToFracas())){
            conditions.add(new QueryCondition(ConditionType.LIKE, "appliesToFracas", causeCode.getAppliesToFracas()));
        }
        if(!StringHelper.isNullorEmpty(causeCode.getAppliesToSpr())){
            conditions.add(new QueryCondition(ConditionType.LIKE, "appliesToSpr", causeCode.getAppliesToSpr()));
        }
        if(!StringHelper.isNullorEmpty(causeCode.getResetSkipLot())){
            conditions.add(new QueryCondition(ConditionType.LIKE, "resetSkipLot", causeCode.getResetSkipLot()));
        }
        if(!StringHelper.isNullorEmpty(causeCode.getAppliesToSampling())){
            conditions.add(new QueryCondition(ConditionType.LIKE, "appliesToSampling", causeCode.getAppliesToSampling()));
        }
        if(!StringHelper.isNullorEmpty(causeCode.getUpdateSkipLotWca())){
            conditions.add(new QueryCondition(ConditionType.LIKE, "updateSkipLotWca", causeCode.getUpdateSkipLotWca()));
        }
        if(!StringHelper.isNullorEmpty(causeCode.getUpdateSkipLotWcl())){
            conditions.add(new QueryCondition(ConditionType.LIKE, "updateSkipLotWcl", causeCode.getUpdateSkipLotWcl()));
        }
        if(!StringHelper.isNullorEmpty(causeCode.getUpdateSkipLotCls())){
            conditions.add(new QueryCondition(ConditionType.LIKE, "updateSkipLotCls", causeCode.getUpdateSkipLotCls()));
        }
        if(!StringHelper.isNullorEmpty(causeCode.getCostpointDisposition())){
            conditions.add(new QueryCondition(ConditionType.LIKE, "costpointDisposition", causeCode.getCostpointDisposition()));
        }
        List<OrderCondition> orders = new ArrayList<>();
		orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "causeCode"));
        List<GCauseCodes> causeCodesList = queryList(GCauseCodes.class, conditions, orders, session);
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
