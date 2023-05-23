/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrPnCert;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author Anand
 */
@Repository(value = "SrPnCertDAO")
@Transactional
public class SrPnCertDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;

    public SrPnCert getRecordByPN(String businessUnit,String partNumber,String supplierNumber, String siteCode){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "supplierNumber", supplierNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", siteCode));
        SrPnCert clauseCode = querySingle(session, SrPnCert.class, conditions);
        return clauseCode;
    }
    
}
