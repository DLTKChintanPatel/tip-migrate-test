// LINT_TAG 5CE72E969BBFD0B5672CB82CD340EA585F69BD8666DA5C05600BD0140D3471DD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;
import com.tiptech.tipqadatamodel.domain.GLocToBinLocRel;
import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author rs
 */

@Repository(value = "GLocationCodeDAO")
@Transactional
public class GLocationCodeDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;

    public List<GLocationCodes> getLocationList(String locateCode, String locateCodeDesc, String primaryLocationContact, String secondaryLocationContact, String alternateLocationContact, String RStatus, List<String> businessUnits, String appliesToIm){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GLocationCodes.class);
        if(!StringHelper.isNullorEmpty(locateCode)){
            if(locateCode.contains("%") || locateCode.contains("_")){
                cr.add(Restrictions.like("locateCode", locateCode));
            }else{
                cr.add(Restrictions.eq("locateCode", locateCode));
            }
        }
        if(!StringHelper.isNullorEmpty(locateCodeDesc)){
            if(locateCodeDesc.contains("%") || locateCodeDesc.contains("_")){
                cr.add(Restrictions.like("locateCodeDesc", locateCodeDesc));
            }else{
                cr.add(Restrictions.eq("locateCodeDesc", locateCodeDesc));
            }
        }
        if(!StringHelper.isNullorEmpty(primaryLocationContact)){
            if(primaryLocationContact.contains("%") || primaryLocationContact.contains("_")){
                cr.add(Restrictions.like("primaryLocationContact", primaryLocationContact));
            }else{
                cr.add(Restrictions.eq("primaryLocationContact", primaryLocationContact));
            }
        }
        if(!StringHelper.isNullorEmpty(secondaryLocationContact)){
            if(secondaryLocationContact.contains("%") || secondaryLocationContact.contains("_")){
                cr.add(Restrictions.like("secondaryLocationContact", secondaryLocationContact));
            }else{
                cr.add(Restrictions.eq("secondaryLocationContact", secondaryLocationContact));
            }
        }
        if(!StringHelper.isNullorEmpty(alternateLocationContact)){
            if(alternateLocationContact.contains("%") || alternateLocationContact.contains("_")){
                cr.add(Restrictions.like("alternateLocationContact", alternateLocationContact));
            }else{
                cr.add(Restrictions.eq("alternateLocationContact", alternateLocationContact));
            }
        }
        if(!StringHelper.isNullorEmpty(appliesToIm)) {
            cr.add(Restrictions.eq("appliesToIm", appliesToIm));
        }
        cr.add(Restrictions.eq("RStatus", RStatus));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        List<GLocationCodes> response = cr.list();
        return response;
    }
    
     public GLocationCodes getLocationCode(String locateCode, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GLocationCodes.class);
        cr.add(Restrictions.eq("locateCode", locateCode));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GLocationCodes response = (GLocationCodes) cr.uniqueResult();
        return response;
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
}
