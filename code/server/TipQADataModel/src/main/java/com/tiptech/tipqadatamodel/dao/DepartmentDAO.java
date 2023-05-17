// LINT_TAG 10B9D5AB9166E1DF704DC9CFAFD5F8E52AEF9EB7C4E41321EFBFA476D0F39ECE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GDepartments;
import com.tiptech.tipqadatamodel.dto.CodeMaintenanceDepartmentListRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormDepartmentListRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import java.util.ArrayList;

/**
 *
 * @author Anand
 */

@Repository(value = "DepartmentDAO")
@Transactional
public class DepartmentDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    

    public List<GDepartments> getDepartmentNumber(List<String> businessUnitList, FindFormDepartmentListRequestDTO req){
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        if(!StringHelper.isNullorEmpty(req.getDeptCode())){
            if(req.getDeptCode().contains("%") || req.getDeptCode().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "deptCode", req.getDeptCode()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "deptCode", req.getDeptCode()));
            }
        }

        if(!StringHelper.isNullorEmpty(req.getDeptName())){
            if(req.getDeptName().contains("%") || req.getDeptName().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "deptName", req.getDeptName()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "deptName", req.getDeptName()));
            }
        }

        if(!StringHelper.isNullorEmpty(req.getDeptNumber())){
            if(req.getDeptNumber().contains("%") || req.getDeptNumber().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "deptNumber", req.getDeptNumber()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "deptNumber", req.getDeptNumber()));
            }
        }
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "deptCode"));

        return queryList(GDepartments.class, conditions);
    }
    
    public List<GDepartments> getDepartmentList(List<String> businessUnitList, CodeMaintenanceDepartmentListRequestDTO req){
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", req.getrStatus()));

        if(!StringHelper.isNullorEmpty(req.getDeptCode())){
            if(req.getDeptCode().contains("%") || req.getDeptCode().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "deptCode", req.getDeptCode()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "deptCode", req.getDeptCode()));
            }
        }

        if(!StringHelper.isNullorEmpty(req.getDeptName())){
            if(req.getDeptName().contains("%") || req.getDeptName().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "deptName", req.getDeptName()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "deptName", req.getDeptName()));
            }
        }

        if(!StringHelper.isNullorEmpty(req.getDeptNumber())){
            if(req.getDeptNumber().contains("%") || req.getDeptNumber().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "deptNumber", req.getDeptNumber()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "deptNumber", req.getDeptNumber()));
            }
        }

        return queryList(GDepartments.class, conditions);
    }
    
    public GDepartments saveOrUpdateDepartmentRecord(GDepartments record, boolean isNew) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if(isNew){
                session.save(record);
            } else {
                session.update(record);
            }
            tx.commit();
        } catch (Exception e) {
            if ( tx != null ) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return record;
    }
        
}
