/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.dto.FindFormRouteCodeRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import static java.util.Objects.isNull;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author mwi
 */
@Repository(value = "GRouteCodeDAO")
@Transactional
public class GRouteCodeDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<Object> getRouteCodeList (List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GRouteCode.class);
        cr.setProjection(Projections.projectionList().add(Projections.property("routeCode"), "routeCode"));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.asc("routeCode"));
        List<Object> RouteCodeList = cr.list();   
        return RouteCodeList;
    }
    
    public List<GRouteCode> getRouteCodeFindForm (FindFormRouteCodeRequestDTO req, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GRouteCode.class);
        if(!StringHelper.isNullorEmpty(req.getAlternate())){
            if(req.getAlternate().contains("%") || req.getAlternate().contains("_")){
                cr.add(Restrictions.like("alternate", req.getAlternate()));
            }else{
                cr.add(Restrictions.eq("alternate", req.getAlternate()));
            }
        }
        
        
        
        if(!StringHelper.isNullorEmpty(req.getDescription())){
            if(req.getDescription().contains("%") || req.getDescription().contains("_")){
                cr.add(Restrictions.like("routeDesc", req.getDescription()));
            }else{
                cr.add(Restrictions.eq("routeDesc", req.getDescription()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getHostOrganization())){
            if(req.getHostOrganization().contains("%") || req.getHostOrganization().contains("_")){
                cr.add(Restrictions.like("hostOrganization", req.getHostOrganization()));
            }else{
                cr.add(Restrictions.eq("hostOrganization", req.getHostOrganization()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getRouteCode())){
            if(req.getRouteCode().contains("%") || req.getRouteCode().contains("_")){
                cr.add(Restrictions.like("routeCode", req.getRouteCode()));
            }else{
                cr.add(Restrictions.eq("routeCode", req.getRouteCode()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getMrpRevision())){
            if(req.getMrpRevision().contains("%") || req.getMrpRevision().contains("_")){
                cr.add(Restrictions.like("mrpRouteRev", req.getMrpRevision()));
            }else{
                cr.add(Restrictions.eq("mrpRouteRev", req.getMrpRevision()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getOrgRouteCode())){
            if(req.getOrgRouteCode().contains("%") || req.getOrgRouteCode().contains("_")){
                cr.add(Restrictions.like("origRouteCode", req.getOrgRouteCode()));
            }else{
                cr.add(Restrictions.eq("origRouteCode", req.getOrgRouteCode()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getNcNumber())){
            if(req.getNcNumber().contains("%") || req.getNcNumber().contains("_")){
                cr.add(Restrictions.like("ncnumber", req.getNcNumber()));
            }else{
                cr.add(Restrictions.eq("ncnumber", req.getNcNumber()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getRoutingType())){
            if(req.getRoutingType().contains("%") || req.getRoutingType().contains("_")){
                cr.add(Restrictions.like("routeType", req.getRoutingType()));
            }else{
                cr.add(Restrictions.eq("routeType", req.getRoutingType()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getRoutingReleased())){
            if(req.getRoutingReleased().contains("%") || req.getRoutingReleased().contains("_")){
                cr.add(Restrictions.like("routeReleased", req.getRoutingReleased()));
            }else{
                cr.add(Restrictions.eq("routeReleased", req.getRoutingReleased()));
            }
        }
        if(req.getRoutingNumber() != null){
          cr.add(Restrictions.eq("routeNumber", req.getRoutingNumber()));  
        }
        if( !isNull(req.getRouteRev()) && req.getRouteRev() != 0){
          cr.add(Restrictions.eq("routeRev", req.getRouteRev()));  
        }
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<GRouteCode> response = cr.list();
        return response;
    }
    
    public Boolean saveOrUpdateRouteCode(GRouteCode gRouteCode, boolean isNew) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            if(isNew){
                session.save(gRouteCode);
            }
            else{
                session.update(gRouteCode);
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
}