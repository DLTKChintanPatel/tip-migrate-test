/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtTypeHist;
import com.tiptech.tipqadatamodel.dto.GtTypeRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;

import java.util.ArrayList;
import java.util.List;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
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
       List<QueryCondition> conditions = new ArrayList<>();
       if (!StringHelper.isNullorEmpty(req.getGtype())) {
            if (req.getGtype().contains("%") || req.getGtype().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "gtype", req.getGtype()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "gtype", req.getGtype()));
            }
        }
       conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));

        List<GtTypeHist> list= queryList(GtTypeHist.class, conditions, session);

        return list;

    }

     public GtTypeHist getGtTypeHist(String gtype, String typeRev,List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "gtype", gtype));
        conditions.add(new QueryCondition(ConditionType.EQ, "typeRev", typeRev));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        GtTypeHist typehist = querySingle(session, GtTypeHist.class, conditions);
        return typehist;
    }

}
