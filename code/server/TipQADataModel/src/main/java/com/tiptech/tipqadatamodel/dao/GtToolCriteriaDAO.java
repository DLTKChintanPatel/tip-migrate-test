// LINT_TAG 44130C1AF779D7CA6E619E8A47A0C53F3793250D7F3B97609FE470F975315CD1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.gtToolCriteriaDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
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
 * @author rs
 */

@Repository(value = "GtToolCriteriaDAO")
@Transactional
public class GtToolCriteriaDAO extends BaseDAO{
    
    final static Logger logger = LogManager.getLogger(GtToolCriteriaDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<gtToolCriteriaDTO> getGtToolCriteriaList(List<String> businessUnits, Long gtsn) {

        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT cal.GTSN, \n");
        sql.append(" cal.CRIT_SN, \n");
        sql.append(" cal.CRIT_REV, \n");
        sql.append(" cal.PASS_FAIL, \n");
        sql.append(" cal.BEFORE_CAL, \n");
        sql.append(" cal.AFTER_CAL, \n");
        sql.append(" cal.LOGIN_ID, \n");
        sql.append(" cal.SKILL_LEVEL, \n");
        sql.append(" cal.OPERATION_STATUS, \n");
        sql.append(" cal.CAL_RESULT_MTSN, \n");
        sql.append(" cal.REVISION_DATE, \n");
        sql.append(" cal.CRIT_TYPE, \n");
        sql.append(" cal.CRIT_CODE_ORDER, \n");
        sql.append(" cal.CRIT_GROUP_ORDER, \n");
        sql.append(" cal.BUSINESS_UNIT, \n");
        sql.append(" cal.REVISION, \n");
        sql.append(" cal.IS_TEXT_REVISED, \n");
        sql.append(" cal.CRIT_CODE, \n");
        sql.append(" cal.INSERTED_CRITERIA_SN, \n");
        sql.append(" cal.RESULT_ATTACHMENT_GRP, \n");
        sql.append(" cal.GT_CAL_RESULT_PK, \n");
        sql.append(" cal.INST_ATTACHMENT_GRP, \n");
        sql.append(" cal.CRIT_DESC, \n");
        sql.append(" cal.BLANK_INST_MTSN, \n");
        sql.append(" num.NUM_RESULT_SN, num.MEASURE, num.R_STATUS, num.PIECE, num.ATTRIBUTE, num.MEASUREMENT_TYPE, \n");
        sql.append(" COALESCE(num.WHO_MODIFIED, cal.LOGIN_ID), COALESCE(num.DATE_MODIFIED, cal.REVISION_DATE), num.ACTION_CODE, num.FINDING_CODE, num.GT_NUM_RESULT_PK, num.DISPLAY_NUMBER, \n");
        sql.append(" crit.TOLERANCE_TYPE, \n");
        sql.append(" spec.TOLERANCE_TYPE as SPEC_TOL_TYPE, \n");
        sql.append(" cal.TARGET, \n");
        sql.append(" cal.SPEC_MAX, \n");
        sql.append(" cal.SPEC_MIN \n");
        sql.append(" FROM GT_CAL_RESULT cal \n");
        sql.append(" LEFT JOIN GT_NUM_RESULT num ON cal.CRIT_CODE = num.CRIT_CODE AND cal.BUSINESS_UNIT = num.BUSINESS_UNIT \n");
        sql.append("      AND cal.GTSN = num.GTSN and cal.CRIT_TYPE = num.CRIT_TYPE and cal.CRIT_SN = num.CRIT_SN AND num.R_STATUS = 'A' \n");
        sql.append(" LEFT JOIN GT_COMM_CRIT crit ON cal.CRIT_SN = crit.CRIT_SN AND cal.BUSINESS_UNIT = crit.BUSINESS_UNIT \n");
        sql.append(" LEFT JOIN GT_CAL_CRITERIA spec ON cal.CRIT_SN = spec.CRIT_SN AND cal.BUSINESS_UNIT = spec.BUSINESS_UNIT \n");
        sql.append(" WHERE cal.GTSN = :gtsn \n");
        sql.append(" AND cal.BUSINESS_UNIT IN (:businessUnits) \n");
        sql.append(" ORDER BY cal.CRIT_CODE_ORDER ASC ");
         
        logger.debug(sql.toString());
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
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
