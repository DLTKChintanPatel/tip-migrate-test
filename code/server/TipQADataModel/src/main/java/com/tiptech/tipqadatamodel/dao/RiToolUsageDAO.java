package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.RiToolUsageDTO;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Anand
 */
@Repository(value = "RiToolUsageDAO")
@Transactional
public class RiToolUsageDAO extends BaseDAO{
    
    public List<RiToolUsageDTO> getRiToolUsage(String businessUnit, Long risn) throws Exception{
        if (businessUnit == null){
            return null;//Malformed input.
        }
        StringBuilder sql = new StringBuilder(2048);
        
        Session session = sessionFactory.getCurrentSession();
        //session.beginTransaction();
        SQLQuery query;
        List<RiToolUsageDTO> response = new ArrayList();
        
        sql.append("SELECT RI.USAGE_SN, RI.RISN, RI.TOOL_NUM, RI.CRIT_CODE, ");
        sql.append("RI.CRIT_TYPE, RI.CRIT_SN, RI.LOGINID, RI.DATE_USED, ");
        sql.append("RI.BUSINESS_UNIT, RI.REVISION, RI.REASON_MODIFIED, ");
        sql.append("RI.RI_RESULT_TOOL_USAGE_PK, GT.TOOL_NUM_DESC ");
        sql.append("FROM RI_RESULT_TOOL_USAGE RI ");
        sql.append("LEFT OUTER JOIN GT_MASTER GT ");
        sql.append("  ON RI.BUSINESS_UNIT = GT.BUSINESS_UNIT ");  
        sql.append("  AND RI.TOOL_NUM = GT.TOOL_NUM ");
        sql.append("WHERE RI.RISN = :risn ");
        sql.append("AND RI.BUSINESS_UNIT = :businessUnit ");
        sql.append("ORDER BY RI.TOOL_NUM");
           
        query = session.createSQLQuery(sql.toString());
        query.setParameter("risn", risn);
        query.setParameter("businessUnit", businessUnit);
                
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        //Convert query response to return type:
        for (Object[] queryResponse : queryResponseList) {
            response.add(new RiToolUsageDTO(queryResponse));
        }            
        return response;
    }
    
}
