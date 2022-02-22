// LINT_TAG 672A28A4427482B07E61E49DF8B4F2AD422669B604FC0AA4BB84303D9A7468D8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GClauseCode;
import com.tiptech.tipqadatamodel.dto.ClauseCodeListRequestDTO;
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
 * @author lgh
 */

@Repository(value = "GClauseDAO")
@Transactional
public class GClauseCodeDAO {
    @Autowired
    private SessionFactory sessionFactory;    
    
    public List<GClauseCode> listClauseCodes(List<String> businessUnits, ClauseCodeListRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GClauseCode.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        if(!StringHelper.isNullorEmpty(req.getRStatus())) {
            cr.add(Restrictions.eq("RStatus", req.getRStatus()));
        }
        
        if(!StringHelper.isNullorEmpty(req.getClauseDesc())){
            if(req.getClauseDesc().contains("%") || req.getClauseDesc().contains("_")){
                cr.add(Restrictions.like("clauseDesc", req.getClauseDesc()));
            }else{
                cr.add(Restrictions.eq("clauseDesc", req.getClauseDesc()));
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getClauseCode())){
            if(req.getClauseCode().contains("%") || req.getClauseCode().contains("_")){
                cr.add(Restrictions.like("clauseCode", req.getClauseCode()));
            }else{
                cr.add(Restrictions.eq("clauseCode", req.getClauseCode()));
            }
        }
        cr.addOrder(Order.asc("clauseCode"));
    
        List<GClauseCode> clauseCodes = cr.list();
        return clauseCodes;    
    }

    public List<GClauseCode> getClauseCodes(List<String> businessUnits, String clauseCode) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GClauseCode.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("clauseCode", clauseCode));

        cr.addOrder(Order.desc("GClauseCodePk"));

        List<GClauseCode> clauseCodes = cr.list();
        return clauseCodes;
    }
    public void updateSaveClauseCode(GClauseCode clauseCode, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        if(isNew) {
            clauseCode.setRStatus("A");
            session.save(clauseCode);
        } else {
            session.update(clauseCode);
        }
    }
    public void saveOrUpdateClauseCode(GClauseCode clauseCode, boolean isNew) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try{
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if(isNew) {
                clauseCode.setRStatus("A");
                session.save(clauseCode);
            }
            else {
                session.update(clauseCode);
            }
            tx.commit();
        } catch (Exception e){
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
    }
    
}
