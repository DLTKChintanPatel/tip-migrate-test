/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtType;
import com.tiptech.tipqadatamodel.domain.GtTypeHist;
import com.tiptech.tipqadatamodel.dto.GtTypeRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author SriHarsha
 */
@Repository(value = "GtTypeHistDAO")
@Transactional
public class GtTypeHistDAO extends BaseDAO{
     @Autowired
    private SessionFactory sessionFactory;
    
    public List<GtTypeHist> getGtTypeHist(List<String>businessUnits,GtTypeRequestDTO req){
       
       Session session=sessionFactory.getCurrentSession();
       Criteria cr=session.createCriteria(GtTypeHist.class);
       if (!StringHelper.isNullorEmpty(req.getGtype())) {
            if (req.getGtype().contains("%") || req.getGtype().contains("_")) {
                cr.add(Restrictions.like("gtype", req.getGtype()));  
            } else {
                cr.add(Restrictions.eq("gtype", req.getGtype()));
            }
        }
        cr.add(Restrictions.in("businessUnit", businessUnits));
        
        List<GtTypeHist> list=cr.list();
        
        return list;
        
    }
    
     public GtTypeHist getGtTypeHist(String gtype, String typeRev,List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtType.class);
        cr.add(Restrictions.eq("gtype", gtype));
        cr.add(Restrictions.eq("typeRev", typeRev));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GtTypeHist typehist = (GtTypeHist) cr.uniqueResult();
        return typehist;
    }
    
}
