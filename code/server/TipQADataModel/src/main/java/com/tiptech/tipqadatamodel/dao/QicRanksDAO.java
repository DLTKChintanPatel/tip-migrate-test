/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "QicRanksDAO")
@Transactional
public class QicRanksDAO extends BaseDAO{
    
    public Boolean deleteQicOnCategoryUpdate(String srCategory, String qicCode, String businessUnit){
        String sql = "delete from SR_QIC_RANKS \n"
                +" where BUSINESS_UNIT = :businessUnit \n"
                +" and SR_CATEGORY = :srCategory \n"
                +" and QIC_CODE = :qicCode";
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("srCategory", srCategory);
        query.setParameter("qicCode", qicCode);
        query.executeUpdate();
        return true;
    }
    
    public Boolean changeQicOnCategoryUpdate(String srCategory, String qicCode, String businessUnit, long qicWeight){
        String sql = "update SR_QIC_RANKS\n" +
                    " set \n" +
                    " QIC_WEIGHT = :qicWeight\n" +
                    " where\n"+
                    " BUSINESS_UNIT = :businessUnit AND \n"+
                    " QIC_CODE = :qicCode AND \n"+
                    " SR_CATEGORY = :srCategory";
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("srCategory", srCategory);
        query.setParameter("qicCode", qicCode);
        query.setParameter("qicWeight", qicWeight);
        query.executeUpdate();
        return true;
    }
    
    public Boolean addQicOnCategoryUpdate(String supplierNumber, String srCategory, String qicCode, String businessUnit, long qicWeight){
        String sql = "INSERT INTO SR_QIC_RANKS (SUPPLIER_NUMBER, QIC_CODE, QIC_WEIGHT, QIC_RANK, BUSINESS_UNIT, SR_CATEGORY) \n"+
                    "values (:supplierNumber, :qicCode, :qicWeight, :qicRank, :businessUnit, :srCategory \n" +
                    ")";
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql);
        query.setParameter("supplierNumber", supplierNumber);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("srCategory", srCategory);
        query.setParameter("qicCode", qicCode);
        query.setParameter("qicRank", 100);
        query.setParameter("qicWeight", qicWeight);
        query.executeUpdate();
        return true;
    }
}
