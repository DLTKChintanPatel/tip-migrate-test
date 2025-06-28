// LINT_TAG A14109CD0B3C3D9E7AC6D404AF7A552D0C6EFF394CD681619A4328617525209D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtRrDetail;
import com.tiptech.tipqadatamodel.domain.GtRrHeader;
import com.tiptech.tipqadatamodel.domain.GtRrResults;
import com.tiptech.tipqadatamodel.dto.GageRRAnalysisObj;
import com.tiptech.tipqadatamodel.dto.GageRRAnalysisQueryResonseDTO;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

import java.lang.annotation.Native;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import static java.util.Objects.isNull;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "GtRrHeaderDAO")
@Transactional
public class GtRrHeaderDAO extends BaseDAO{
    
    public List<GageRRAnalysisObj> getGageRRAnalysisObjBySessionNumber(long gtrrsn, String businessUnit) {
        GageRRAnalysisQueryResonseDTO response = getGageRRAnalysisQueryResult(businessUnit, gtrrsn,
                null, null, null, null, null, null, null, null, null, null, 0);
        if(response != null) {
            List<GageRRAnalysisObj> gageRRAnalysisObjList = response.getGageRRAnalysisList();
            if(gageRRAnalysisObjList != null && !gageRRAnalysisObjList.isEmpty()) {
                return gageRRAnalysisObjList;
            }
        }
        return null;
    }
    
    public GageRRAnalysisQueryResonseDTO getGageRRAnalysisQueryResult(String businessUnit, Number sessionNumber, String customer, String partNumber, BigDecimal nominal, BigDecimal tolerancePlus, BigDecimal toleranceMinus, String toolNum, Date dateStartedFrom, Date dateStartedTo, String performedBy, String toolFamily, int limit){
        StringBuilder sql = new StringBuilder(256);
        sql.append("SELECT HEADER.GTRRSN, HEADER.BUSINESS_UNIT, HEADER.CUSTOMER_NAME, HEADER.PART_NUMBER, ");
        sql.append("HEADER.TOOL_NUM, HEADER.CHARACTERISTIC, HEADER.NOMINAL, HEADER.TOLERANCE_PLUS, ");
        sql.append("HEADER.TOLERANCE_MINUS, HEADER.DATE_MODIFIED, HEADER.WHO_MODIFIED, HEADER.REP_EV, ");
        sql.append("HEADER.REP_AV, HEADER.RR, HEADER.PART_PV, HEADER.TOTAL_TV, HEADER.EQPVAR, HEADER.APPRVARI, ");
        sql.append("HEADER.RRPERCENT, HEADER.PARTVARI, HEADER.EQPTOL, HEADER.APPRTOL, HEADER.RRPERCENTTOL, ");
        sql.append("HEADER.PARTVARTOL, HEADER.XBARBAR, HEADER.RBARBAR, HEADER.XUCL, HEADER.XLCL, HEADER.RUCL, ");
        sql.append("HEADER.RLCL, HEADER.RP, HEADER.XDIFF, HEADER.TOOL_FAMILY, HEADER.GT_RR_HEADER_PK, ");
        sql.append("GT.TOOL_NUM_DESC, GT.GTYPE FROM GT_RR_HEADER HEADER LEFT JOIN GT_MASTER GT ON HEADER.TOOL_NUM = GT.TOOL_NUM AND HEADER.BUSINESS_UNIT = GT.BUSINESS_UNIT \n");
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
        NativeQuery query = session.createNativeQuery(sql.toString());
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
        if (limit > 0) {
            query.setMaxResults(limit);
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
    
    public List<GtRrDetail> getRRDetail(long gtrrsn, String businessUnit) {
        return getRRDetail(sessionFactory.getCurrentSession(), gtrrsn, businessUnit);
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
    
    public List<GtRrResults> getRRResults(long gtrrsn, String businessUnit) {
        return getRRResults(sessionFactory.getCurrentSession(), gtrrsn, businessUnit);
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
    
    public GtRrHeader getGtRrHeader(Session session, long pk) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GtRrHeader> criteria = builder.createQuery(GtRrHeader.class);
        Root<GtRrHeader> root = criteria.from(GtRrHeader.class);

        final List<Predicate> predicates = new ArrayList<>(1);

        predicates.add(builder.equal(root.get("gtRrHeaderPk"), pk));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<GtRrHeader> response = session.createQuery(criteria).getResultList();
        
        if(response.isEmpty()) {
            return null;
        }
        
        return response.get(0);
    }
    
    private boolean deleteGtRrHeader(Session session, long gtrrsn, String businessUnit) {
        String sql = "DELETE FROM GT_RR_HEADER WHERE GTRRSN = :gtrrsn AND BUSINESS_UNIT = :busUnit ";
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("busUnit", businessUnit);
        query.setParameter("gtrrsn", gtrrsn);
        
        int cnt = query.executeUpdate();
        
        if (cnt > 0) {
            return true;
        }
        return false;
    }
    
    private boolean deleteGtRrDetail(Session session, long gtrrsn, String businessUnit) {
        String sql = "DELETE FROM GT_RR_DETAIL WHERE GTRRSN = :gtrrsn AND BUSINESS_UNIT = :busUnit ";
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("busUnit", businessUnit);
        query.setParameter("gtrrsn", gtrrsn);
        
        int cnt = query.executeUpdate();
        
        if (cnt > 0) {
            return true;
        }
        return false;
    }
    
    private boolean deleteGtRrResults(Session session, long gtrrsn, String businessUnit) {
        String sql = "DELETE FROM GT_RR_RESULTS WHERE GTRRSN = :gtrrsn AND BUSINESS_UNIT = :busUnit ";
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("busUnit", businessUnit);
        query.setParameter("gtrrsn", gtrrsn);
        
        int cnt = query.executeUpdate();
        
        if (cnt > 0) {
            return true;
        }
        return false;
    }
    
    public boolean deleteGtRrRecord(long gtrrsn, String businessUnit) throws Exception {

        Session session = sessionFactory.getCurrentSession();

        boolean hres = deleteGtRrHeader(session, gtrrsn, businessUnit);
        boolean dres = deleteGtRrDetail(session, gtrrsn, businessUnit);
        boolean rres = deleteGtRrResults(session, gtrrsn, businessUnit);

        if(!hres || !dres || !rres) {
            throw new Exception("Not all deletes succeeded. Rolled back");
        }

        return true;
    }
}
