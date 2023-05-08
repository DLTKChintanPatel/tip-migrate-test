// LINT_TAG 4E6883916D8DA83DDD48D0B4758E7C78BA0776E39F3B7B12BAF98BED75E93606
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CaHumanFactorCategory;
import com.tiptech.tipqadatamodel.dto.CaHumanFactoryCategoryListRequestDTO;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author rjw
 */
@Repository(value = "CaHumanFactorCategoryDAO")
@Transactional

public class CaHumanFactorCategoryDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public List<CaHumanFactorCategory> getCaHumanFactorCategories(List<String> businessUnitList) {
        //Session session = sessionFactory.getCurrentSession();
        List<BaseDAO.QueryCondition> conditions = new ArrayList<>();

        //Criteria cr = session.createCriteria(CaHumanFactorCategory.class);
        //cr.add(Restrictions.in("businessUnit", businessUnitList));
        //cr.add(Restrictions.eq("RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        //List<CaHumanFactorCategory> list = cr.list();
        //return list;
        return queryList(CaHumanFactorCategory.class, conditions);
    }
    
    public List<CaHumanFactorCategory> getCaHumanFactoryCategoriesByQuery(CaHumanFactoryCategoryListRequestDTO req, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        //cr.add(Restrictions.in("businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (!isNullorEmpty(req.getHumanFactorCategory())) {
            //cr.add(Restrictions.like("humanFactorCategory", req.getHumanFactorCategory()));
            conditions.add(new QueryCondition(ConditionType.LIKE, "humanFactorCategory", req.getHumanFactorCategory()));
        }
        if (!isNullorEmpty(req.getHumanFactorCategoryDesc())) {
            //cr.add(Restrictions.like("humanFactorCategoryDesc", req.getHumanFactorCategoryDesc()));
            conditions.add(new QueryCondition(ConditionType.LIKE, "humanFactorCategoryDesc", req.getHumanFactorCategoryDesc()));
        }
        if ("I".equals(req.getRStatus())) {
            //cr.add(Restrictions.eq("RStatus", "I"));
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "I"));
        } else {
            //cr.add(Restrictions.eq("RStatus", "A"));
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }
        //List<CaHumanFactorCategory> CaHumanFactoryCategories = cr.list();
        //return CaHumanFactoryCategories;
        return queryList(CaHumanFactorCategory.class, conditions);
    }
    
    public Boolean updateHumanFactoryCategoryRecord(CaHumanFactorCategory caHumanFactorCategory) throws Exception{
        Transaction tx = null;

        Session session = sessionFactory.openSession();
        boolean isSuccess;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(caHumanFactorCategory);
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
