/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.hibernate.sql.JoinType;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author lgh
 */

@Repository(value = "DefectCodesDAO")
@Transactional
public class DefectCodesDAO {
    @Autowired
    private SessionFactory sessionFactory;

    public List<GDefectCodes> getDefectCodes(String moduleType, String aBusinessUnit, String aParentBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        
        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(aBusinessUnit);
        businessUnitList.add(aParentBusinessUnit);
        Criteria cr = session.createCriteria(GDefectCodes.class);
        
        if ("NC".equals(moduleType)) {
            cr.add(Restrictions.eq("appliesToNc", "T"));
        }
        
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        return (List<GDefectCodes>) cr.list();
    }
   
    public GDefectCodes getDefectCode(String moduleType, String defectCode, String businessUnit, String masterBusinessUnit) { 
        Session session = sessionFactory.getCurrentSession();

        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(businessUnit);
        businessUnitList.add(masterBusinessUnit);

        Criteria cr = session.createCriteria(GDefectCodes.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("defectCode", defectCode));
        cr.add(Restrictions.eq("RStatus", "A"));
        if ("NC".equals(moduleType)) {
            cr.add(Restrictions.eq("appliesToNc", "T"));
        }
        if ("SN".equals(moduleType)) {
            cr.add(Restrictions.eq("appliesToSn", "T"));
        }
        
        return (GDefectCodes) cr.uniqueResult();
    }
    
    public List<GDefectCodes> getDefectCodesSN(SnSetup snSetup, String operationCode){
        StringBuilder sql = new StringBuilder(256);
        sql.append("SELECT * FROM G_DEFECT_CODES \n");
        sql.append("WHERE BUSINESS_UNIT = :businessUnit and APPLIES_TO_SN = 'T'\n");
        if("T".equals(snSetup.getUseOperationToDefectRel())){
                sql.append(" AND DEFECT_CODE IN (  \n");
                sql.append("     SELECT DEFECTCODE   \n");
                sql.append("     FROM G_OPERATION_TO_SN_DEFECT   \n");
                sql.append("     WHERE OPERATION_CODE = :operationCode\n");
                sql.append("       AND BUSINESS_UNIT = :businessUnit)  \n");            
        }

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", snSetup.getBusinessUnit());
        if("T".equals(snSetup.getUseOperationToDefectRel())){
            query.setParameter("operationCode", operationCode);
        } 
        List<Object[]> queryResponse = query.list();
        List<GDefectCodes> response = new ArrayList();
        for (Object[] row : queryResponse){
            response.add(new GDefectCodes(row));
        }
        
        return response;
    }


}
