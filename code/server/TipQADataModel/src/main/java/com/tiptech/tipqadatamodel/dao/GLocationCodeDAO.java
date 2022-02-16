// LINT_TAG B4A333393EB709B8CE809BE6EA8821F53D3C4B25990FC31EF969FFEF9C4C0D0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GLocToBinLocRel;
import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import com.tiptech.tipqadatamodel.dto.LocationCodeListRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author rs
 */

@Repository(value = "GLocationCodeDAO")
@Transactional
public class GLocationCodeDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;

    public List<GLocationCodes> getLocationList(LocationCodeListRequestDTO req, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GLocationCodes.class);
        if(!StringHelper.isNullorEmpty(req.getLocateCode())){
            if(req.getLocateCode().contains("%") || req.getLocateCode().contains("_")){
                cr.add(Restrictions.like("locateCode", req.getLocateCode()));
            }else{
                cr.add(Restrictions.eq("locateCode", req.getLocateCode()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getLocateCodeDesc())){
            if(req.getLocateCodeDesc().contains("%") || req.getLocateCodeDesc().contains("_")){
                cr.add(Restrictions.like("locateCodeDesc", req.getLocateCodeDesc()));
            }else{
                cr.add(Restrictions.eq("locateCodeDesc", req.getLocateCodeDesc()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getPrimaryLocationContact())){
            if(req.getPrimaryLocationContact().contains("%") || req.getPrimaryLocationContact().contains("_")){
                cr.add(Restrictions.like("primaryLocationContact", req.getPrimaryLocationContact()));
            }else{
                cr.add(Restrictions.eq("primaryLocationContact", req.getPrimaryLocationContact()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getSecondaryLocationContact())){
            if(req.getSecondaryLocationContact().contains("%") || req.getSecondaryLocationContact().contains("_")){
                cr.add(Restrictions.like("secondaryLocationContact", req.getSecondaryLocationContact()));
            }else{
                cr.add(Restrictions.eq("secondaryLocationContact", req.getSecondaryLocationContact()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getAlternateLocationContact())){
            if(req.getAlternateLocationContact().contains("%") || req.getAlternateLocationContact().contains("_")){
                cr.add(Restrictions.like("alternateLocationContact", req.getAlternateLocationContact()));
            }else{
                cr.add(Restrictions.eq("alternateLocationContact", req.getAlternateLocationContact()));
            }
        }
        if(!StringHelper.isNullorEmpty( req.getAppliesToAm())) {
            cr.add(Restrictions.eq("appliesToAm",  req.getAppliesToAm()));
        }
        if(!StringHelper.isNullorEmpty( req.getAppliesToCa())) {
            cr.add(Restrictions.eq("appliesToCa",  req.getAppliesToCa()));
        }
        if(!StringHelper.isNullorEmpty( req.getAppliesToCh())) {
            cr.add(Restrictions.eq("appliesToCh",  req.getAppliesToCh()));
        }
        if(!StringHelper.isNullorEmpty( req.getAppliesToDm())) {
            cr.add(Restrictions.eq("appliesToDm",  req.getAppliesToDm()));
        }
        if(!StringHelper.isNullorEmpty( req.getAppliesToGt())) {
            cr.add(Restrictions.eq("appliesToGt",  req.getAppliesToGt()));
        }
        if(!StringHelper.isNullorEmpty( req.getAppliesToTcm())) {
            cr.add(Restrictions.eq("appliesToIm",  req.getAppliesToTcm()));
        }
        if(!StringHelper.isNullorEmpty( req.getAppliesToIp())) {
            cr.add(Restrictions.eq("appliesToIp",  req.getAppliesToIp()));
        }
        if(!StringHelper.isNullorEmpty( req.getAppliesToNc())) {
            cr.add(Restrictions.eq("appliesToNc",  req.getAppliesToNc()));
        }
        if(!StringHelper.isNullorEmpty( req.getAppliesToRi())) {
            cr.add(Restrictions.eq("appliesToRi",  req.getAppliesToRi()));
        }
        if(!StringHelper.isNullorEmpty( req.getAppliesToSn())) {
            cr.add(Restrictions.eq("appliesToSn",  req.getAppliesToSn()));
        }
        if(!StringHelper.isNullorEmpty( req.getAppliesToTm())) {
            cr.add(Restrictions.eq("appliesToTm",  req.getAppliesToTm()));
        }
        if(!StringHelper.isNullorEmpty( req.getUseLocToBinLocRel())) {
            cr.add(Restrictions.eq("useLocToBinLocRel",  req.getUseLocToBinLocRel()));
        }
        cr.add(Restrictions.eq("RStatus", req.getrStatus()));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        List<GLocationCodes> response = cr.list();
        return response;
    }
    
     public GLocationCodes getLocationCode(String locateCode, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GLocationCodes.class);
        cr.add(Restrictions.eq("locateCode", locateCode));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        GLocationCodes response = (GLocationCodes) cr.uniqueResult();
        return response;
     }

    public GLocationCodes getGLocationCode(String code, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "locateCode", code));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(GLocationCodes.class, conditions);
    }
     
    public List<GLocToBinLocRel> getLocationCodeToBinRel(String locateCode, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GLocToBinLocRel.class);
        cr.add(Restrictions.eq("locateCode", locateCode));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.addOrder(Order.asc("locateCode"));
        List<GLocToBinLocRel> response = cr.list();
        return response;
     }
     
    public void updateSaveLocationCode(GLocationCodes locCode, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                locCode.setRStatus("A");
                session.save(locCode);
            }
            else{
                session.update(locCode);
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

    public List<GLocationCodes> getGLocationCodesList(List<String> codes, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "locateCode", codes));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(GLocationCodes.class, conditions);
    }
}
