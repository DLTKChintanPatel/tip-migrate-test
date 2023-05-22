// LINT_TAG FAEA2EAE78EAEC33626E4D64633415BD309299360F3F5ADF5C1BAF3FB9B62A9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.ZNextIdResultDTO;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author jmc
 */

@Repository(value = "ZNextIdDAO")
@Transactional

public class ZNextIdDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;
    
    public ZNextIdResultDTO getZNextId(String tableName, String fieldName, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "tableName", tableName));
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "fieldName", fieldName));
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "businessUnit", businessUnit));
        ZNextId vendor = (ZNextId) queryList(ZNextId.class, conditions);
        
        ZNextIdResultDTO result = new ZNextIdResultDTO();
        BeanUtils.copyProperties(vendor, result);
        
        if ( vendor.getTableName().length()>0){
            result.setSuccess(Boolean.TRUE);
        } else {
            result.setSuccess(Boolean.FALSE);
        }
        return result;
    }
    
        public Boolean saveDmDocument(ZNextId smRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(smRecord); 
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


