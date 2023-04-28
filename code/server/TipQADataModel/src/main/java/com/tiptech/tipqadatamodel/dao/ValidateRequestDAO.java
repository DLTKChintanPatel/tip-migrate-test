// LINT_TAG 3E5EE50A8382A3B79BC894B75FBB2CDB45E947DD677C71C7545D7D6804923AEB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIdsBum;

import java.util.ArrayList;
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
 * @author Dhaivat
 */

@Repository(value = "ValidateRequestDAO")
@Transactional
public class ValidateRequestDAO extends BaseDAO {
    
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public boolean ValidateRequest(String businessUnit, String loginId){
        boolean isValid = false;
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "allowBuAccess", "T"));
        List<AcIdsBum> temp =  queryList(AcIdsBum.class, conditions);
        isValid = (!temp.isEmpty());
        return isValid;
    }
            
        
}
