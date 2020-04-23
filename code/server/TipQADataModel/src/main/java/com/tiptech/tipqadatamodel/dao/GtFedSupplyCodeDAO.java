// LINT_TAG 177C70F87C79165F6FBDEFDF4ED81E4C80A4541A54AF79EA2CCFB84D974C37C5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.GtFedSupplyCode;
import com.tiptech.tipqadatamodel.domain.GtFedSupplyCodeExt;


import com.tiptech.tipqadatamodel.dto.GtFedSupplyCodeRequestDTO;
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
 * @author SriHarsha
 */
@Repository(value = "GtFedSupplyCodeDAO")
@Transactional
public class GtFedSupplyCodeDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;

    public List<GtFedSupplyCode> getFederalSupplyCode(List<String> businessUnits, GtFedSupplyCodeRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtFedSupplyCode.class);

        if (!StringHelper.isNullorEmpty(req.getFedSupplyCode())) {
            if (req.getFedSupplyCode().contains("%") || req.getFedSupplyCode().contains("_")) {
                cr.add(Restrictions.like("fedSupplyCode", req.getFedSupplyCode()));
            } else {
                cr.add(Restrictions.eq("fedSupplyCode", req.getFedSupplyCode()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getFedSupplyCodeDesc())) {
            if (req.getFedSupplyCodeDesc().contains("%") || req.getFedSupplyCodeDesc().contains("_")) {
                cr.add(Restrictions.like("fedSupplyCodeDesc", req.getFedSupplyCodeDesc()));
            } else {
                cr.add(Restrictions.eq("fedSupplyCodeDesc", req.getFedSupplyCodeDesc()));
            }
        }
        
        
        cr.add(Restrictions.in("businessUnit", businessUnits));
        
        if (!StringHelper.isNullorEmpty(req.getStatus())) {
            cr.add(Restrictions.eq("RStatus", req.getStatus()));
        }
// RStaus & priority   
        //  cr.add(Restrictions.eq("RStatus", req.getRStatus()));       
        cr.addOrder(Order.asc("fedSupplyCode"));
        List<GtFedSupplyCode> list = cr.list();
        return list;

    }

    public GtFedSupplyCode getFederalSupplyCode(String fedSupplyCode,String rstatus, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtFedSupplyCode.class);
        cr.add(Restrictions.eq("fedSupplyCode", fedSupplyCode));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", rstatus));
        GtFedSupplyCode response = (GtFedSupplyCode) cr.uniqueResult();
        return response;
    }
    public GtFedSupplyCode duplicateFederalSupplyCode(String fedSupplyCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtFedSupplyCode.class);
        cr.add(Restrictions.eq("fedSupplyCode", fedSupplyCode));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GtFedSupplyCode response = (GtFedSupplyCode) cr.uniqueResult();
        return response;
    }
    
    public GtFedSupplyCodeExt getFederalSupplyCodeExt(String fedSupplyCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtFedSupplyCodeExt.class);
        cr.add(Restrictions.eq("fedSupplyCode", fedSupplyCode));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GtFedSupplyCodeExt response = (GtFedSupplyCodeExt) cr.uniqueResult();
        return response;
    }

    public void saveOrUpdateFederalSupplyCode(GtFedSupplyCode gtFedSupplyCode, Boolean isIsNew) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isIsNew) {
                session.save(gtFedSupplyCode);
            } else {
                session.update(gtFedSupplyCode);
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

    public void deleteFederalSupplyCode(GtFedSupplyCode fedsupplycode) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.delete(fedsupplycode);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

}
