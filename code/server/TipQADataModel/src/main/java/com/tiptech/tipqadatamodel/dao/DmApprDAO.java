// LINT_TAG 235A6A2A7122E536AF2A3F12E4D6063C2DD2E7A8F9FA241D8A10B1CC68917F9E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.DmAppr;
import com.tiptech.tipqadatamodel.domain.DmCatToAprovals;
import com.tiptech.tipqadatamodel.domain.DmTypeToAprovals;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author Pankaj
 */
@Repository(value="DmApprDAO")
@Transactional
public class DmApprDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;
    
    
    public List<DmAppr> getDmAppr(List<String> businessUnits, long dmsn){
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "dmsn", dmsn));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));

        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "asmntOrder"));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "dmApprPk"));
        return queryList( DmAppr.class, conditions, orders);
   }
    
    public List<DmAppr> getDmAppr(long dmsn, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "dmsn", dmsn));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));

        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "asmntOrder"));
        return queryList( DmAppr.class, conditions, orders );
    }
    
    public List<DmAppr> getDmAppr(long dmsn, String presp, String docRev, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "dmsn", dmsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "presp", presp));
        conditions.add(new QueryCondition(ConditionType.EQ, "docRev", docRev));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        return queryList( DmAppr.class, conditions);
    }
    
     public Boolean deleteDmAppr(long dmsn,String presp,String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM DM_APPR \n"
                + "WHERE   DMSN =:DMSN AND  PRESP = :PRESP AND BUSINESS_UNIT=:BUSINESSUNIT");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("DMSN", dmsn);
        query.setParameter("PRESP", presp);
        query.setParameter("BUSINESSUNIT", businessUnit);
        query.executeUpdate();
        return true;
    }
     
    public List<DmTypeToAprovals> getDmApprToType(List<String> businessUnits, String dmTypeCode){
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "dmTypeCode", dmTypeCode));
        return queryList( DmTypeToAprovals.class, conditions);
   }
    
    public List<DmCatToAprovals> getDmApprToCat(List<String> businessUnits, List<String> dmCategory){
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.IN, "dmCategory", dmCategory));
        return queryList( DmCatToAprovals.class, conditions);
   }
}
