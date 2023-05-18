// LINT_TAG 2F1D235CFF00051FA36134496B06C7CAE91B418877AA8154592C283C4B2AD3A5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CaCategory;

import com.tiptech.tipqadatamodel.domain.CaTypeCategoryCdRel;
import com.tiptech.tipqadatamodel.dto.CaCategoryListRequestDTO;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;

import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;

import org.hibernate.criterion.Subqueries;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;


/**
 *
 * @author Anand
 */

@Repository(value = "CaCategoryDAO")
@Transactional
public class CaCategoryDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
     
    public List<CaCategory> getCaCategoriesByQuery (CaCategoryListRequestDTO req, List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnitList ));
        if(!isNullorEmpty(req.getCaCategory())){
            conditions.add(new QueryCondition(ConditionType.LIKE, "caCategory", req.getCaCategory()));
        }
        if(!isNullorEmpty(req.getCaCategoryDesc())){
            conditions.add(new QueryCondition(ConditionType.LIKE, "caCategoryDesc", req.getCaCategoryDesc()));
        }
        if("I".equals(req.getRStatus())){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "I"));
        }else{
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }
        return queryList(CaCategory.class, conditions);
      }
    
    public CaCategory getcaCategory(String caCategory, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "caCategory", caCategory));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        querySingle(CaCategory.class, conditions);
        CaCategory caCategoryRecord = querySingle(CaCategory.class, conditions);
        if (isNull(caCategoryRecord)) {
            return null;
        }
        return caCategoryRecord;
    }
    
    public Boolean updateCategoryRecord(CaCategory caCategory) throws Exception{
        Transaction tx = null;

        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(caCategory);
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

    public List<CaCategory> getCaCategories (List<String> businessUnitList, String caType, String useCaToCategory){
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        if(useCaToCategory.equalsIgnoreCase("T")){
            /* todo: need R&D add DetachedCriteria to conditions.
            DetachedCriteria detachedCr = DetachedCriteria.forClass(CaTypeCategoryCdRel.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnitList));
            detachedCr.add(Restrictions.eq("caType", caType));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("caCategory")));
            cr.add(Subqueries.propertyIn("caCategory", detachedCr));
            */
        }
        conditions.add(new QueryCondition(ConditionType.LIKE, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.LIKE, "RStatus", "A"));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "caCategory"));
        return queryList(CaCategory.class, conditions, orders);
    }


}
