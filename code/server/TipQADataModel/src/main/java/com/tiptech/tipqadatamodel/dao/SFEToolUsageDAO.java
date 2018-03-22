package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.SFEToolUsageDTO;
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
@Repository(value = "SFEToolUsageDAO")
@Transactional
public class SFEToolUsageDAO extends BaseDAO{
    
        public List<SFEToolUsageDTO> getSFEToolUsage(String businessUnit, Long snsn) throws Exception{
        if (businessUnit == null){
            return null;//Malformed input.
        }
        StringBuilder sql = new StringBuilder(2048);
        
        Session session = sessionFactory.getCurrentSession();
        //session.beginTransaction();
        SQLQuery query;
        List<SFEToolUsageDTO> response = new ArrayList();
        
        sql.append("SELECT SN.TOOL_NUM, GT.TOOL_NUM_DESC \n");
        sql.append("FROM SN_TRANS_HIST_TOOLS SN \n");
        sql.append("LEFT OUTER JOIN GT_MASTER GT \n");
        sql.append("  ON SN.BUSINESS_UNIT = GT.BUSINESS_UNIT \n");  
        sql.append("  AND SN.TOOL_NUM = GT.TOOL_NUM \n");
        sql.append("WHERE SN.SNSN = :snsn \n");
        sql.append("AND SN.BUSINESS_UNIT = :businessUnit \n");
        sql.append("ORDER BY SN.TOOL_NUM" );
           
        query = session.createSQLQuery(sql.toString());
        query.setParameter("snsn", snsn);
        query.setParameter("businessUnit", businessUnit);
                
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        //Convert query response to return type:
        for (Object[] queryResponse : queryResponseList) {
            response.add(new SFEToolUsageDTO(queryResponse));
        }            
        return response;
    } 
    
}
