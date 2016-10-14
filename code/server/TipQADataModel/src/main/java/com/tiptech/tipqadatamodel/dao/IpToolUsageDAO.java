/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.IpToolUsageDTO;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

//mwi 4/14/16 ID#31946 IP Tool Usage.
@Repository(value = "IpToolUsageDAO")
@Transactional
public class IpToolUsageDAO extends BaseDAO {

    public List<IpToolUsageDTO> getIpToolUsage(String businessUnit, String critCode, Long ipsn) throws Exception{
        if (businessUnit == null){
            return null;//Malformed input.
        }
        StringBuilder sql = new StringBuilder(2048);
        
        Session session = sessionFactory.getCurrentSession();
        //session.beginTransaction();
        SQLQuery query;
        List<IpToolUsageDTO> response = new ArrayList();
        
        sql.append("SELECT IP.USAGE_SN, IP.IPSN, IP.TOOL_NUM, IP.CRIT_CODE, ");
        sql.append("IP.CRIT_TYPE, IP.CRIT_SN, IP.LOGINID, IP.DATE_USED, ");
        sql.append("IP.BUSINESS_UNIT, IP.REVISION, IP.REASON_MODIFIED, ");
        sql.append("IP.IP_RESULT_TOOL_USAGE_PK, GT.TOOL_NUM_DESC ");
        sql.append("FROM IP_RESULT_TOOL_USAGE IP, GT_MASTER GT ");
        sql.append("WHERE IP.IPSN = :ipsn AND IP.CRIT_CODE = :critCode ");
        sql.append("AND IP.BUSINESS_UNIT = :businessUnit ");
        sql.append("AND IP.BUSINESS_UNIT = GT.BUSINESS_UNIT ");  
        sql.append("AND IP.TOOL_NUM = GT.TOOL_NUM ");
        sql.append("ORDER BY IP.TOOL_NUM");
           
        query = session.createSQLQuery(sql.toString());
        query.setParameter("ipsn", ipsn);
        query.setParameter("critCode", critCode);
        query.setParameter("businessUnit", businessUnit);
                
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        //Convert query response to return type:
        for (Object[] queryResponse : queryResponseList) {
            response.add(new IpToolUsageDTO(queryResponse));
        }            
        return response;
    } 
    
}
