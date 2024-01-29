//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.CommonCriteriaLookupDTO;
import com.tiptech.tipqadatamodel.dto.SingleCommonCriteriaLookupDTO;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "CriteriaDAO")
@Transactional
public class CriteriaDAO extends BaseDAO{
    
    public List<CommonCriteriaLookupDTO> lookupCommonCriteria(String businessUnit, String masterBusinessUnit) throws Exception{
        List<CommonCriteriaLookupDTO> response = new ArrayList();
        if (businessUnit != null){
            //Build the query string:
            StringBuilder sql = new StringBuilder(2048);
            sql.append("SELECT CRIT_CODE, CRIT_DESC, BUSINESS_UNIT, MAX(CRIT_REV) \n");
            sql.append("FROM IP_COMM_CRIT_HIST \n");
            sql.append("WHERE CRIT_CODE IS NOT NULL \n");
            sql.append("  AND BUSINESS_UNIT IN (:businessUnit, :masterBusinessUnit) \n");
            sql.append("  AND CRIT_STATUS = 'A' \n");
            sql.append("  AND EXISTS (SELECT 1 FROM IP_COMM_CRIT \n"); 
            sql.append("              WHERE IP_COMM_CRIT.CRIT_CODE = IP_COMM_CRIT_HIST.CRIT_CODE \n"); 
            sql.append("                AND IP_COMM_CRIT.BUSINESS_UNIT = IP_COMM_CRIT_HIST.BUSINESS_UNIT) \n");
            sql.append("GROUP BY CRIT_CODE, BUSINESS_UNIT, CRIT_DESC ORDER BY CRIT_CODE \n");
            //Get current session and create query:
            Session session = sessionFactory.getCurrentSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            //Add parameters in:
            query.setParameter("businessUnit", businessUnit);
            query.setParameter("masterBusinessUnit", masterBusinessUnit);
            //Execute query and get response:
            List<Object[]> queryResponseList = query.list();
            //Convert query response to return type:
            for (Object[] queryResponse : queryResponseList) {
                response.add(new CommonCriteriaLookupDTO(queryResponse));
            }
        }
        return response;
    }
    
    public SingleCommonCriteriaLookupDTO lookupSingleCommonCriteria(
            String businessUnit, String critCode, Long critRev){
        SingleCommonCriteriaLookupDTO response = new SingleCommonCriteriaLookupDTO(null);
        if (businessUnit != null && critCode != null){
            //Build the query string:
            StringBuilder sql = new StringBuilder(2048);
            sql.append("SELECT CRIT_CODE, CRIT_REV, CRIT_DESC, BUSINESS_UNIT, MEASUREMENT_REQ, SPEC_MIN, SPEC_MAX, TARGET, PLAN_CODE, PERCENT_QTY, INST_MTSN, SKILL_LEVEL, ATTACHMENT_GRP, MEASUREMENT_TYPE, TOLERANCE_TYPE, PRELOAD_QTY_TYPE, NUMBER_ROWS_PER_PIECE, ATTACHMENT_GRP_VIEWABLE \n");
            sql.append("FROM IP_COMM_CRIT_HIST \n");
            sql.append("WHERE CRIT_CODE = :critCode  \n");
            sql.append("AND BUSINESS_UNIT = :businessUnit \n");
            sql.append("AND CRIT_STATUS = 'A' \n");
            sql.append("AND CRIT_REV = :critRev \n");
            //Get current session and create query:
            Session session = sessionFactory.getCurrentSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            //Add parameters in:
            query.setParameter("businessUnit", businessUnit);
            query.setParameter("critCode", critCode);
            query.setParameter("critRev", critRev);
            //Execute query and get response:
            Object[] queryResponse = (Object[])query.uniqueResult();
            response = new SingleCommonCriteriaLookupDTO(queryResponse);
        }
        return response;
    }
}
