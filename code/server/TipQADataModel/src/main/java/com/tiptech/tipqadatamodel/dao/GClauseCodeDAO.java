// LINT_TAG 6B5AFC2A3ABD9AA682A5FFF616188B14776B5B7FF25641D6731C40FA20A24F2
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
}
