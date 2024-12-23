// LINT_TAG 70C848CB32995F08D318117C0CA58B3752001C8B07226CB1415796E1AA16D183
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrQICCodes;
import com.tiptech.tipqadatamodel.domain.SrQicRanks;
import com.tiptech.tipqadatamodel.domain.SrQicWeights;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import org.apache.commons.lang3.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "SrQICCodesDAO")
@Transactional
public class SrQICCodesDAO extends BaseDAO{
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<SrQICCodes> getSrQICCodesList(List<String> businessUnitList, String RStatus) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        if(StringUtils.isNotEmpty(RStatus) && "A".equals(RStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));

        return queryList(SrQICCodes.class, conditions, session);
    }
     
    public List<SrQICCodes> getSrQICCodesList(List<String> businessUnitList, String RStatus, String code, String desc) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        if(StringUtils.isNotEmpty(RStatus) && "I".equals(RStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "I"));
        } else {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }

        if(!StringHelper.isNullorEmpty(code)){
            if(code.contains("%") || code.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "qicCode", code));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "qicCode", code));
            }
        }

        if(!StringHelper.isNullorEmpty(desc)){
            if(desc.contains("%") || desc.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "qicDesc", desc));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "qicDesc", desc));
            }
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));

        return queryList(SrQICCodes.class, conditions, session);
    }
    
    public SrQICCodes getSrQICCode(String qicCode, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "qicCode", qicCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        SrQICCodes srQICCode = querySingle(session, SrQICCodes.class, conditions);
        return srQICCode;
    }
    
    public Boolean createOrUpdateSrQICCode(SrQICCodes srQICCode) throws SQLException{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        srQICCode.setDateRevised(dateUtils.getCurrentUTCDate());
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(srQICCode); 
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
    
    public boolean isQICCodeUsedBySupplier(String qicCode, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "qicCode", qicCode, "srQicRanksId"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList, "srQicRanksId"));
        List<SrQicRanks> srQICRanks = queryList(SrQicRanks.class, conditions, session);
        return srQICRanks.size() > 0;
    }
    
    public boolean isQICCodeUsedBySrCategory(String qicCode, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "qicCode", qicCode, "srQicWeightsId"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList, "srQicWeightsId"));
        List<SrQicWeights> srQICWeights = queryList(SrQicWeights.class, conditions, session);
        return srQICWeights.size() > 0;
    }

    public List<SrQICCodes> getSrQicCodeList(List<String> srQicCodeList, List<String> businessUnitList) {
        List<SrQICCodes> srQicCodeResponseList = new ArrayList<>();
        List<BaseDAO.QueryCondition> conditions = new ArrayList<>();
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.IN, "qicCode", srQicCodeList));
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.IN, "businessUnit", businessUnitList));
        srQicCodeResponseList = queryList(SrQICCodes.class, conditions);

        return srQicCodeResponseList;
    }
}
