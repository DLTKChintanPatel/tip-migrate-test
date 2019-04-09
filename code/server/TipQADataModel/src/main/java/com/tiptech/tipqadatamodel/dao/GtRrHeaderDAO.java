// LINT_TAG 2B7E0EBF92821C2F6D194734C2AE9CC270E871331745AC43FEDC957828C03325
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtRrDetail;
import com.tiptech.tipqadatamodel.domain.GtRrResults;
import com.tiptech.tipqadatamodel.dto.GageRRAnalysisObj;
import com.tiptech.tipqadatamodel.dto.GageRRAnalysisQueryResonseDTO;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import static java.util.Objects.isNull;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "GtRrHeaderDAO")
@Transactional
public class GtRrHeaderDAO extends BaseDAO{
    
    public GageRRAnalysisQueryResonseDTO getGageRRAnalysisQueryResult(String businessUnit, Number sessionNumber, String customer, String partNumber, BigDecimal nominal, BigDecimal tolerancePlus, BigDecimal toleranceMinus, String toolNum, Date dateStartedFrom, Date dateStartedTo, String performedBy, String toolFamily ){
        StringBuilder sql = new StringBuilder(256);
        sql.append("SELECT HEADER.*, GT.TOOL_NUM_DESC, GT.GTYPE FROM GT_RR_HEADER HEADER LEFT JOIN GT_MASTER GT ON HEADER.TOOL_NUM = GT.TOOL_NUM AND HEADER.BUSINESS_UNIT = GT.BUSINESS_UNIT \n");
        sql.append("WHERE HEADER.BUSINESS_UNIT = :businessUnit \n");
        if(!isNull(sessionNumber)){
            sql.append(" AND (HEADER.GTRRSN = :sessionNumber) \n"); 
        }
        
        if(!isNullorEmpty(customer)){
            if(customer.contains("%") || customer.contains("_")){
                sql.append(" AND (HEADER.CUSTOMER_NAME like :customer) \n");
            }
            else{
                sql.append(" AND (HEADER.CUSTOMER_NAME = :customer) \n");
            }
        }
        
        if(!isNullorEmpty(partNumber)){
            if(partNumber.contains("%") || partNumber.contains("_")){
                sql.append(" AND (HEADER.PART_NUMBER like :partNumber) \n");
            }
            else{
                sql.append(" AND (HEADER.PART_NUMBER = :partNumber) \n");
            }
        }
        
        if(!isNull(nominal)){
            sql.append(" AND (HEADER.NOMINAL = :nominal) \n"); 
        }
        
        if(!isNull(tolerancePlus)){
            sql.append(" AND (HEADER.TOLERANCE_PLUS = :tolerancePlus) \n"); 
        }
        
        if(!isNull(toleranceMinus)){
            sql.append(" AND (HEADER.TOLERANCE_MINUS = :toleranceMinus) \n"); 
        }
        
        if(!isNullorEmpty(toolNum)){
            if(toolNum.contains("%") || toolNum.contains("_")){
                sql.append(" AND (HEADER.TOOL_NUM like :toolNum) \n");
            }
            else{
                sql.append(" AND (HEADER.TOOL_NUM = :toolNum) \n");
            }
        }
          
        if(!isNullorEmpty(performedBy)){
            if(performedBy.contains("%") || performedBy.contains("_")){
                sql.append(" AND (HEADER.WHO_MODIFIED like :performedBy) \n");
            }
            else{
                sql.append(" AND (HEADER.WHO_MODIFIED = :performedBy) \n");
            }
        }
        
        if(!isNullorEmpty(toolFamily)){
            if(toolFamily.contains("%") || toolFamily.contains("_")){
                sql.append(" AND (HEADER.TOOL_FAMILY like :toolFamily) \n"); 
            }
            else{
                sql.append(" AND (HEADER.TOOL_FAMILY = :toolFamily) \n"); 
            }
        }
        
        if(!isNull(dateStartedFrom)){
            sql.append(" AND (HEADER.DATE_MODIFIED >= :dateStartedFrom) \n"); 
        }
        if(!isNull(dateStartedTo)){
            sql.append(" AND (HEADER.DATE_MODIFIED <= :dateStartedTo) \n"); 
        }
        
        
        sql.append(" ORDER BY GTRRSN ASC \n"); 

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        if(!isNull(sessionNumber)){
            query.setParameter("sessionNumber", sessionNumber);
        }
        if(!isNullorEmpty(customer)){
            query.setParameter("customer", customer);
        }
        if(!isNullorEmpty(partNumber)){
            query.setParameter("partNumber", partNumber);
        }
        if(!isNull(nominal)){
            query.setParameter("nominal", nominal);
        }
        if(!isNull(tolerancePlus)){
            query.setParameter("tolerancePlus", tolerancePlus);
        }
        if(!isNull(toleranceMinus)){
            query.setParameter("toleranceMinus", toleranceMinus);
        }
        if(!isNullorEmpty(toolNum)){
            query.setParameter("toolNum", toolNum);
        }
        if(!isNullorEmpty(performedBy)){
            query.setParameter("performedBy", performedBy);
        }
        if(!isNullorEmpty(toolFamily)){
            query.setParameter("toolFamily", toolFamily);
        }
        if(!isNull(dateStartedFrom)){
            query.setParameter("dateStartedFrom", dateStartedFrom);
        }
        if(!isNull(dateStartedTo)){
            query.setParameter("dateStartedTo", dateStartedTo);
        }
        GageRRAnalysisQueryResonseDTO response = new GageRRAnalysisQueryResonseDTO();
        List<Object[]> queryResponse = query.list();
        List<GageRRAnalysisObj> recList = new ArrayList();
        for(Object[] element: queryResponse){
            GageRRAnalysisObj record =  new GageRRAnalysisObj(element);
            recList.add(record);
        }
        response.setGageRRAnalysisList(recList);
        return response;
    }
    
    public List<GtRrDetail> getRRDetail(Session session, long gtrrsn, String businessUnit) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GtRrDetail> criteria = builder.createQuery(GtRrDetail.class);
        Root<GtRrDetail> root = criteria.from(GtRrDetail.class);

        final List<Predicate> predicates = new ArrayList<>(6);

        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("gtrrsn"), gtrrsn));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        criteria.orderBy(builder.asc(root.get("sessionSn")));
        
        List<GtRrDetail> response = session.createQuery(criteria).getResultList();
        
        return response;
    }
    
    public List<GtRrResults> getRRResults(Session session, long gtrrsn, String businessUnit) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GtRrResults> criteria = builder.createQuery(GtRrResults.class);
        Root<GtRrResults> root = criteria.from(GtRrResults.class);

        final List<Predicate> predicates = new ArrayList<>(6);

        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("gtrrsn"), gtrrsn));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        criteria.select(root).orderBy(
            builder.asc(root.get("sessionSn")),
            builder.asc(root.get("trialNumber"))
        );
        
        List<GtRrResults> response = session.createQuery(criteria).getResultList();
        
        return response;
    }
}
