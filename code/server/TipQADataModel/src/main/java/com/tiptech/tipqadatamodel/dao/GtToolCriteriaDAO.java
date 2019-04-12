// LINT_TAG 1307FE59C62325386B1D5F1A82B688D1841F309656E18B6B6D44FF80BF731F94
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.gtToolCriteriaDTO;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author rs
 */

@Repository(value = "GtToolCriteriaDAO")
@Transactional
public class GtToolCriteriaDAO extends BaseDAO{
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<gtToolCriteriaDTO> getGtToolCriteriaList(List<String> businessUnits, Long gtsn) {

        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT cal.*, \n"
                + " num.NUM_RESULT_SN, num.MEASURE, num.R_STATUS, num.PIECE, num.ATTRIBUTE, num.MEASUREMENT_TYPE, \n"
                + " num.WHO_MODIFIED, num.DATE_MODIFIED, num.ACTION_CODE, num.FINDING_CODE, num.GT_NUM_RESULT_PK, num.DISPLAY_NUMBER \n"
                + " FROM GT_CAL_RESULT cal \n"
                + " LEFT JOIN GT_NUM_RESULT num ON ( cal.CRIT_CODE = num.CRIT_CODE and cal.BUSINESS_UNIT = num.BUSINESS_UNIT and cal.GTSN = num.GTSN and cal.CRIT_TYPE = num.CRIT_TYPE) \n"
                + " WHERE cal.GTSN = :gtsn \n"
                + " AND num.R_STATUS = 'A' \n"
                + " AND cal.BUSINESS_UNIT IN (:businessUnits) \n"
                + " ORDER BY cal.CRIT_CODE_ORDER ASC ");
         
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("gtsn", gtsn);
        query.setParameterList("businessUnits", businessUnits);
        List<gtToolCriteriaDTO> result = new ArrayList<>();
        List<Object[]> resultList = query.list();
        for(Object[] element: resultList) {
            gtToolCriteriaDTO record = new gtToolCriteriaDTO(element);
            result.add(record);
        }
        return result;
    }
}
