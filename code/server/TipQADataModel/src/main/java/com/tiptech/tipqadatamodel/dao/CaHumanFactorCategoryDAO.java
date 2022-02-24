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

public class CaHumanFactorCategoryDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public List<CaHumanFactorCategory> getCaHumanFactorCategories(List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(CaHumanFactorCategory.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<CaHumanFactorCategory> list = cr.list();
        return list;
    }
    
    public List<CaHumanFactorCategory> getCaHumanFactoryCategoriesByQuery(CaHumanFactoryCategoryListRequestDTO req, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(CaHumanFactorCategory.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        if (!isNullorEmpty(req.getHumanFactorCategory())) {
            cr.add(Restrictions.like("humanFactorCategory", req.getHumanFactorCategory()));
        }
        if (!isNullorEmpty(req.getHumanFactorCategoryDesc())) {
            cr.add(Restrictions.like("humanFactorCategoryDesc", req.getHumanFactorCategoryDesc()));
        }
        if ("I".equals(req.getRStatus())) {
            cr.add(Restrictions.eq("RStatus", "I"));
        } else {
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        List<CaHumanFactorCategory> CaHumanFactoryCategories = cr.list();
        return CaHumanFactoryCategories;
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
