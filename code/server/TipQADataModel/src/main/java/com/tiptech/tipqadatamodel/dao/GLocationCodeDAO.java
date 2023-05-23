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
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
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
        List<QueryCondition> conditions = new ArrayList<>();
        if(!StringHelper.isNullorEmpty(req.getLocateCode())){
            if(req.getLocateCode().contains("%") || req.getLocateCode().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "locateCode", req.getLocateCode()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "locateCode", req.getLocateCode()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getLocateCodeDesc())){
            if(req.getLocateCodeDesc().contains("%") || req.getLocateCodeDesc().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "locateCodeDesc", req.getLocateCodeDesc()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "locateCodeDesc", req.getLocateCodeDesc()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getPrimaryLocationContact())){
            if(req.getPrimaryLocationContact().contains("%") || req.getPrimaryLocationContact().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "primaryLocationContact", req.getPrimaryLocationContact()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "primaryLocationContact", req.getPrimaryLocationContact()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getSecondaryLocationContact())){
            if(req.getSecondaryLocationContact().contains("%") || req.getSecondaryLocationContact().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "secondaryLocationContact", req.getSecondaryLocationContact()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "secondaryLocationContact", req.getSecondaryLocationContact()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getAlternateLocationContact())){
            if(req.getAlternateLocationContact().contains("%") || req.getAlternateLocationContact().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "alternateLocationContact", req.getAlternateLocationContact()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "alternateLocationContact", req.getAlternateLocationContact()));
            }
        }
        if(!StringHelper.isNullorEmpty( req.getAppliesToAm())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToAm",  req.getAppliesToAm()));
        }
        if(!StringHelper.isNullorEmpty( req.getAppliesToCa())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCa",  req.getAppliesToCa()));
        }
        if(!StringHelper.isNullorEmpty( req.getAppliesToCh())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCh",  req.getAppliesToCh()));
        }
        if(!StringHelper.isNullorEmpty( req.getAppliesToDm())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToDm",  req.getAppliesToDm()));
        }
        if(!StringHelper.isNullorEmpty( req.getAppliesToGt())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToGt",  req.getAppliesToGt()));
        }
        if(!StringHelper.isNullorEmpty( req.getAppliesToTcm())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToIm",  req.getAppliesToTcm()));
        }
        if(!StringHelper.isNullorEmpty( req.getAppliesToIp())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToIp",  req.getAppliesToIp()));
        }
        if(!StringHelper.isNullorEmpty( req.getAppliesToNc())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToNc",  req.getAppliesToNc()));
        }
        if(!StringHelper.isNullorEmpty( req.getAppliesToRi())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToRi",  req.getAppliesToRi()));
        }
        if(!StringHelper.isNullorEmpty( req.getAppliesToSn())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToSn",  req.getAppliesToSn()));
        }
        if(!StringHelper.isNullorEmpty( req.getAppliesToTm())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToTm",  req.getAppliesToTm()));
        }
        if(!StringHelper.isNullorEmpty( req.getUseLocToBinLocRel())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "useLocToBinLocRel",  req.getUseLocToBinLocRel()));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", req.getrStatus()));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        List<GLocationCodes> response = queryList(GLocationCodes.class, conditions, session);
        return response;
    }
    
     public GLocationCodes getLocationCode(String locateCode, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "locateCode", locateCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        
        GLocationCodes response = querySingle(session, GLocationCodes.class, conditions);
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
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "locateCode", locateCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<OrderCondition> orders = new ArrayList<>();
		orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "locateCode"));
        List<GLocToBinLocRel> response = queryList(GLocToBinLocRel.class, conditions, orders, session);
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
