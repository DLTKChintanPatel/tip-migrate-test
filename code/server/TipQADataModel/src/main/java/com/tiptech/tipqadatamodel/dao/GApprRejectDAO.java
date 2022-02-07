// LINT_TAG 7BC38498B688B43B9CD1B29D2ED80CF9053468F0CEF60AB39A876924312576A0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GApprReject;
import com.tiptech.tipqadatamodel.domain.ZNextId;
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

import java.util.List;

/**
 *
 * @author Anand
 */
@Repository(value = "GApprRejectDAO")
@Transactional
public class GApprRejectDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;

    @Transactional
    public List<GApprReject> getApprReject(String apprRejectReason, String rStatus, List<String> businessUnitList) {
        return getApprReject(sessionFactory.getCurrentSession(), apprRejectReason, rStatus, businessUnitList);
    }

    public List<GApprReject> getApprReject(Session session, String apprRejectReason, String rStatus, List<String> businessUnitList) {
        Criteria cr = session.createCriteria(GApprReject.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("apprRejectReason", apprRejectReason));
        if(!StringHelper.isNullorEmpty(rStatus)){
            cr.add(Restrictions.eq("rStatus", rStatus));
        }
        cr.addOrder(Order.asc("gApprRejectPk"));
        cr.setMaxResults(1);
        List<GApprReject> apprRejectList = cr.list();
        return apprRejectList;
    }

    @Transactional
    public List<GApprReject> getApprRejectList(List<String> businessUnitList, String apprRejectReason, String apprRejectDesc, String moduleType) {
        return getApprRejectList(sessionFactory.getCurrentSession(), businessUnitList, apprRejectReason, apprRejectDesc, moduleType);
    }

    public List<GApprReject> getApprRejectList(Session session, List<String> businessUnitList, String apprRejectReason, String apprRejectDesc, String moduleType){
        Criteria cr = session.createCriteria(GApprReject.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("rStatus", "A"));
        if(!StringHelper.isNullorEmpty(moduleType)){
           switch (moduleType){
               case "CA":
                   cr.add(Restrictions.eq("appliesToCa", "T"));
                   break;
               case "CH":
                   cr.add(Restrictions.eq("appliesToCh", "T"));
                   break;
               case "DM":
                   cr.add(Restrictions.eq("appliesToDm", "T"));
                   break;
               case "NC":
                   cr.add(Restrictions.eq("appliesToNc", "T"));
                   break;
               default: break;
           }
        }
        if(!StringHelper.isNullorEmpty(apprRejectReason)){
           if(apprRejectReason.contains("%") || apprRejectReason.contains("_")){
               cr.add(Restrictions.like("apprRejectReason", apprRejectReason));
           }else{
               cr.add(Restrictions.eq("apprRejectReason", apprRejectReason));
           }
        }
        if(!StringHelper.isNullorEmpty(apprRejectDesc)){
           if(apprRejectDesc.contains("%") || apprRejectDesc.contains("_")){
               cr.add(Restrictions.like("apprRejectDesc", apprRejectDesc));
           }else{
               cr.add(Restrictions.eq("apprRejectDesc", apprRejectDesc));
           }
        }
        cr.addOrder(Order.asc("apprRejectReason"));
        List<GApprReject> apprRejectList = cr.list();
        return apprRejectList;
    }

    @Transactional
    public List<GApprReject> getApprRejectList(GApprReject apprReject, String rStatus, List<String> businessUnitList) {
        return getApprRejectList(sessionFactory.getCurrentSession(), apprReject, rStatus, businessUnitList);
    }

    public List<GApprReject> getApprRejectList(Session session, GApprReject apprReject, String rStatus, List<String> businessUnitList) {
        Criteria cr = session.createCriteria(GApprReject.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        if(!StringHelper.isNullorEmpty(rStatus)){
            cr.add(Restrictions.eq("rStatus", rStatus));
        }else{
            cr.add(Restrictions.eq("rStatus", "A"));
        }
 
        if(!StringHelper.isNullorEmpty(apprReject.getApprRejectReason())){
           if(apprReject.getApprRejectReason().contains("%") || apprReject.getApprRejectReason().contains("_")){
               cr.add(Restrictions.like("apprRejectReason", apprReject.getApprRejectReason()));
           }else{
               cr.add(Restrictions.eq("apprRejectReason", apprReject.getApprRejectReason()));
           }
        }
        if(!StringHelper.isNullorEmpty(apprReject.getApprRejectDesc())){
           if(apprReject.getApprRejectDesc().contains("%") || apprReject.getApprRejectDesc().contains("_")){
               cr.add(Restrictions.like("apprRejectDesc", apprReject.getApprRejectDesc()));
           }else{
               cr.add(Restrictions.eq("apprRejectDesc", apprReject.getApprRejectDesc()));
           }
        }
        if(!StringHelper.isNullorEmpty(apprReject.getAppliesToCa())){
            cr.add(Restrictions.eq("appliesToCa", apprReject.getAppliesToCa()));
        }
        if(!StringHelper.isNullorEmpty(apprReject.getAppliesToCh())){
            cr.add(Restrictions.eq("appliesToCh", apprReject.getAppliesToCh()));
        }
        if(!StringHelper.isNullorEmpty(apprReject.getAppliesToDm())){
            cr.add(Restrictions.eq("appliesToDm", apprReject.getAppliesToDm()));
        }
        if(!StringHelper.isNullorEmpty(apprReject.getAppliesToNc())){
            cr.add(Restrictions.eq("appliesToNc", apprReject.getAppliesToNc()));
        }
        cr.addOrder(Order.asc("apprRejectReason"));
        List<GApprReject> apprRejectsList = cr.list();
        return apprRejectsList;
     }
    
    public void updateSaveApprReject(GApprReject apprReject, boolean isNew) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        ZNextId zNextIdGApprReject = null;
        if(isNew){
            zNextIdGApprReject = getNext("G_APPR_REJECT", apprReject.getBusinessUnit(), "G_APPR_REJECT_PK");
            apprReject.setgApprRejectPk(zNextIdGApprReject.getNextId());
        }
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNew){
                apprReject.setrStatus("A");
                session.save(apprReject);
            }
            else{
                session.update(apprReject);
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
}
