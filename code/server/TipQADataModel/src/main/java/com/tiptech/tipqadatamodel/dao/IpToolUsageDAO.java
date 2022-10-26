// LINT_TAG 16E6E4CD97048790913E2656292CC1BA4A27586330165550727C8E7B4ADA8C6F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.IpResultToolUsage;
import com.tiptech.tipqadatamodel.domain.IpResultToolUsageHist;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.IpToolUsageDTO;
import java.util.ArrayList;
import java.util.List;
import org.apache.commons.beanutils.BeanUtils;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

//mwi 4/14/16 ID#31946 IP Tool Usage.
@Repository(value = "IpToolUsageDAO")
@Transactional
public class IpToolUsageDAO extends BaseDAO {

    public List<IpToolUsageDTO> getIpToolUsage(String businessUnit, Long ipsn) throws Exception{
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
        sql.append("IP.IP_RESULT_TOOL_USAGE_PK, GT.TOOL_NUM_DESC, ");
        sql.append("GT.TOOL_FAMILY ");
        sql.append("FROM IP_RESULT_TOOL_USAGE IP ");
        sql.append("LEFT OUTER JOIN GT_MASTER GT ");
        sql.append("  ON IP.BUSINESS_UNIT = GT.BUSINESS_UNIT ");  
        sql.append("  AND IP.TOOL_NUM = GT.TOOL_NUM ");
        sql.append("WHERE IP.IPSN = :ipsn ");
        sql.append("AND IP.BUSINESS_UNIT = :businessUnit ");
        sql.append("ORDER BY IP.TOOL_NUM");
           
        query = session.createSQLQuery(sql.toString());
        query.setParameter("ipsn", ipsn);
        query.setParameter("businessUnit", businessUnit);
                
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        //Convert query response to return type:
        for (Object[] queryResponse : queryResponseList) {
            response.add(new IpToolUsageDTO(queryResponse));
        }            
        return response;
    } 
    
    public void deleteIpResultUsageTools( Session session, String businessUnit, long ipsn  ) throws Exception {
        StringBuilder sb = new StringBuilder( 256 );
        sb.append( "DELETE FROM IP_RESULT_TOOL_USAGE WHERE BUSINESS_UNIT = :businessUnit AND IPSN = :ipsn  " );
        NativeQuery query = session.createNativeQuery( sb.toString() );

        query.setParameter( "businessUnit", businessUnit );
        query.setParameter( "ipsn", ipsn );
        query.executeUpdate();
    }
    
    public void deleteIpComponentUsageHist( Session session, String businessUnit, long ipsn  ) throws Exception {
        StringBuilder sb = new StringBuilder( 256 );
        sb.append( "DELETE FROM IP_COMPONENT_USAGE_HIST WHERE BUSINESS_UNIT = :businessUnit AND IPSN = :ipsn  " );
        NativeQuery query = session.createNativeQuery( sb.toString() );

        query.setParameter( "businessUnit", businessUnit );
        query.setParameter( "ipsn", ipsn );
        query.executeUpdate();
    }
    
    public IpResultToolUsage getIpResultToolUsage(long usageSn, String BusinessUnit) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IpResultToolUsage.class);
        cr.add(Restrictions.eq("usageSn", usageSn));
        cr.add(Restrictions.eq("businessUnit", BusinessUnit));
        return (IpResultToolUsage) cr.uniqueResult();          
    }

    public IpResultToolUsage saveTool(IpResultToolUsage ipResultToolUsage) throws Exception {
        Session session = sessionFactory.openSession();
        IpResultToolUsage response = null;
        try {
            response = saveTool(session, ipResultToolUsage);
        } catch (Exception iae) {
            Exception exception = new Exception(iae);
            throw exception;
        } finally {
            session.close();
        }
        return response;
    }
    
    public IpResultToolUsage saveTool(Session session, IpResultToolUsage ipResultToolUsage) throws Exception {
        ZNextId nextId = null;
        IpResultToolUsageHist ipResultToolUsageHist = new IpResultToolUsageHist();
        BeanUtils.copyProperties(ipResultToolUsageHist, ipResultToolUsage);
        
        if (ipResultToolUsage.getUsageSn()== 0) {
            nextId = getNext("IP_RESULT_TOOL_USAGE", ipResultToolUsage.getBusinessUnit(), "USAGE_SN");
            ipResultToolUsage.setUsageSn(nextId.getNextId());
        }
        nextId = getNext("IP_RESULT_TOOL_USAGE_HIST", ipResultToolUsage.getBusinessUnit(), "USAGE_SN");
        ipResultToolUsageHist.setUsageSn(nextId.getNextId());

        Transaction tx = session.beginTransaction();
        try {
            tx.setTimeout(1000);          
            session.saveOrUpdate(ipResultToolUsage);            
            session.save(ipResultToolUsageHist);
            
            tx.commit();
            
            ipResultToolUsage = getIpResultToolUsage(ipResultToolUsage.getUsageSn(), ipResultToolUsage.getBusinessUnit());  //return back record with PK.
            
        } catch (Exception iae) {
            tx.rollback();
            Exception exception = new Exception(iae);
            throw exception;
        }
        return ipResultToolUsage;
    }

    public void deleteTool(IpResultToolUsage ipResultToolUsage, IpResultToolUsageHist ipResultToolUsageHist) throws Exception {
        if (ipResultToolUsage != null) {
            ZNextId nextId = getNext("IP_RESULT_TOOL_USAGE_HIST", ipResultToolUsage.getBusinessUnit(), "USAGE_SN");
            ipResultToolUsageHist.setUsageSn(nextId.getNextId());            
            Session session = sessionFactory.openSession();
            Transaction tx = session.beginTransaction();
            try {
                tx.setTimeout(1000);
                session.delete(ipResultToolUsage);
                session.save(ipResultToolUsageHist);
                tx.commit();
                session.close();
            } catch (IllegalArgumentException iae) {
                tx.rollback();
                session.close();
                Exception exception = new Exception(iae);
                throw exception;
            }
        }        
    }

    @Transactional
    public List<IpResultToolUsageHist> getIpAssteRecordedHistList(Long ipsn, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ipsn", ipsn));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(IpResultToolUsageHist.class, conditions);
    }
}
