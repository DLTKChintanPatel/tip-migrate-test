//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.CommonCriteriaLookupDTO;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class CriteriaDAO extends BaseDAO{
    
    public List<CommonCriteriaLookupDTO> lookupCommonCriteria(String businessUnit, String masterBusinessUnit) throws Exception{
        if (businessUnit == null || masterBusinessUnit == null){
            return null;//Malformed input.
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT CRIT_CODE, CRIT_DESC \n");
        sql.append("FROM IP_COMM_CRIT \n");
        sql.append("WHERE CRIT_CODE IS NOT NULL \n");
        sql.append("BUSINESS_UNIT IN (:businessUnit, :masterBusinessUnit) \n");
        sql.append("ORDER BY CRIT_CODE \n");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add parameters in:
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("masterBusinessUnit", masterBusinessUnit);
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        List<CommonCriteriaLookupDTO> response = new ArrayList();
        //Convert query response to return type:
        for (Object[] queryResponse : queryResponseList) {
            response.add(new CommonCriteriaLookupDTO(queryResponse));
        }
        return response;
    }
}
