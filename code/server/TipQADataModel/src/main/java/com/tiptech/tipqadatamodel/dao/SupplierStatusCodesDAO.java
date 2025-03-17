// LINT_TAG EC53320857735BB1D23F26FA51891B7017302E0C8846FFD0EC2345934761480D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostVendorStatus;
import com.tiptech.tipqadatamodel.domain.SrStatChange;
import com.tiptech.tipqadatamodel.domain.SrStatChangeHist;
import com.tiptech.tipqadatamodel.domain.SrValidStatus;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.SupplierStatusDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;

@Repository(value = "SupplierStatusCodesDAO")
@Transactional
public class SupplierStatusCodesDAO extends BaseDAO{

    final static Logger logger = LogManager.getLogger(SupplierStatusCodesDAO.class);

    public List<SrValidStatus> getSupplierStatusCodesList(List<String> businessUnitList, EnumTypes.STATUS_CODE_TYPE appliesTo, String rStatus){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        if(rStatus != null && rStatus.equals("A")){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        String targetField;
        switch(appliesTo) {
            case SUPPLIER:
                targetField = "appliesToSupplier";
                break;
            case PART:
                targetField = "appliesToPart";
                break;
            case COMMODITY:
                targetField = "appliesToCommodity";
                break;
            default :
                targetField = null;
                break;
        }
        if(targetField != null){
            conditions.add(new QueryCondition(ConditionType.EQ, targetField, "T"));
        }
        List<SrValidStatus> supplierStatusCodes = queryList(SrValidStatus.class, conditions, session);
        return supplierStatusCodes;
    }

    public List<SrValidStatus> getSupplierStatusCodesList(List<String> businessUnitList, String rStatus, String mrp, String code, String codeDesc, String appliesToSupplier, String appliesToPart, String appliesToCommodity){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        if(rStatus != null && "A".equals(rStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }
        if(rStatus != null && "I".equals(rStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "I"));
        }
        if(!StringHelper.isNullorEmpty(mrp)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "statusCode", mrp));
        }
        if(!StringHelper.isNullorEmpty(code)) {
            if(code.contains("%") || code.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "supplierStatus", code));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "supplierStatus", code));
            }
        }
        if(!StringHelper.isNullorEmpty(codeDesc)) {
            if(codeDesc.contains("%") || codeDesc.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "statusDesc", codeDesc));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "statusDesc", codeDesc));
            }
        }
        if(!StringHelper.isNullorEmpty(appliesToSupplier)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToSupplier", appliesToSupplier));
        }
        if(!StringHelper.isNullorEmpty(appliesToPart)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPart", appliesToPart));
        }
        if(!StringHelper.isNullorEmpty(appliesToCommodity)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCommodity", appliesToCommodity));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        List<SrValidStatus> supplierStatusCodes = queryList(SrValidStatus.class, conditions, session);
        return supplierStatusCodes;
    }

    public List<SrValidStatus> isSupplierStatusCodeExists(String supplierStatusCode, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
//SrValidStatus.class
        List<QueryCondition> conditions = new ArrayList<>();
        /*In past, we allowed codes to be saved in lowercase.
        So ignore the case while checking for existing record.
        These applies only to supplier status code.*/
        conditions.add(new QueryCondition(ConditionType.IEQ, "supplierStatus", supplierStatusCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        List<SrValidStatus> supplierStatusCodes = queryList(SrValidStatus.class, conditions, session);
        return supplierStatusCodes;
    }

    public SrValidStatus getSupplierStatusCode(String supplierStatus, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "supplierStatus", supplierStatus));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        SrValidStatus supplierStatusCode = querySingle(session, SrValidStatus.class, conditions);
        return supplierStatusCode;
    }
    
    public Boolean createOrUpdateSupplierStatusCode(SrValidStatus statusCode){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(statusCode); 
            tx.commit(); 
            session.close(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            } 
            session.close(); 
            isSuccess = false;
            throw e; 
        } 
        return isSuccess;
    }
    
    public List<SupplierStatusDTO> getStatusBySupplier(String supplier, String siteCode, String businessUnit, List<String> businessUnits){
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT SC.V_NUMBER, ");
        sql.append(" SC.C_DATETIME, ");
        sql.append(" SC.LOGINID, ");
        sql.append(" SC.NEW_STATUS, ");
        sql.append(" SC.C_REASON, ");
        sql.append(" SC.BUSINESS_UNIT, ");
        sql.append(" SC.SUPPLIER_STATUS, ");
        sql.append(" SC.SITE_CODE, ");
        sql.append(" VS.STATUS_DESC ");
        sql.append(" FROM SR_STAT_CHANGE SC ");
        sql.append(" LEFT JOIN SR_VALID_STATUS VS ON ");
        sql.append("   VS.SUPPLIER_STATUS = SC.SUPPLIER_STATUS AND ");
        sql.append("   VS.BUSINESS_UNIT = :BUSINESS_UNIT WHERE ");
        sql.append(" SC.BUSINESS_UNIT IN (:BUSINESS_UNIT_LIST) AND ");
        sql.append(" SC.V_NUMBER = :SUPPLIER ");
        if ( !StringUtils.isEmpty(siteCode) ) {
            sql.append("AND SC.SITE_CODE = :SITE_CODE ");
        }
        sql.append(" ORDER BY SC.C_DATETIME DESC");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameterList("BUSINESS_UNIT_LIST", businessUnits);
        query.setParameter("SUPPLIER", supplier);
        if ( !StringUtils.isEmpty(siteCode) ) {
            query.setParameter("SITE_CODE", siteCode);
        }  
        List<Object[]> queryList = query.list();
        
        List<SupplierStatusDTO> response = new ArrayList<>();
        
        for(Object[] queryResult : queryList){
            if(queryResult != null){
                SupplierStatusDTO supplierStatus = new SupplierStatusDTO();
                supplierStatus.setVNumber((String)queryResult[0]);
                supplierStatus.setCDatetime((Date)queryResult[1]);
                supplierStatus.setLoginid((String)queryResult[2]);
                supplierStatus.setNewStatus((String)queryResult[3]);
                supplierStatus.setCReason((String)queryResult[4]);
                supplierStatus.setBusinessUnit((String)queryResult[5]);
                supplierStatus.setSupplierStatus((String)queryResult[6]);
                supplierStatus.setSiteCode((String)queryResult[7]);
                supplierStatus.setStatusDescription((String)queryResult[8]);
                response.add(supplierStatus);
            }
        }
        return response;
    }
    
    public Boolean createOrUpdateSupplierStatus(SrStatChange srStatChange, long latestSupplierRevision) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(srStatChange);
            SrStatChangeHist hist = makeHistoryObjectForSrStatChange(srStatChange, latestSupplierRevision);
            session.save(hist);
            tx.commit();
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return isSuccess;
    }

    public List<SrStatChange> getStatusChanges(String vendorNum, String siteCode, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "VNumber", vendorNum));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", siteCode));
        List response = queryList(SrStatChange.class, conditions, session);
        return response;
    }
    
    public boolean migrateStatusChange(Session session, String vendorNum, String defaultSiteCode, String siteCode, String businessUnit,
                                       List<SrStatChange> statsChange, List<Date> cDateList, long latestSupplierRevision) {

        boolean response = false;
        try {
            for (SrStatChange statChange : statsChange) {
                Date cDatetime = statChange.getCDatetime();
                if (!cDateList.contains(cDatetime)) {
                    SrStatChange statChangeWithSite = new SrStatChange();
                    BeanUtils.copyProperties(statChange, statChangeWithSite); 
                    statChangeWithSite.setSiteCode(siteCode);
                    session.save(statChangeWithSite);
                    SrStatChangeHist hist = makeHistoryObjectForSrStatChange(statChangeWithSite, latestSupplierRevision);
                    session.save(hist);
                }
            }
            response = true;
        } catch (Throwable e) {
            response = false;
            logger.error(e.getMessage(), e);
            throw e;
        }
        return response;
    }
    
    public Boolean updateGHostVendorStatus(GHostVendorStatus gHostVendorStatus){
        Transaction tx = null;
        ZNextId zNextIdGHostVendorStatus = null;
        if(gHostVendorStatus.getTransId()== 0){
            zNextIdGHostVendorStatus = getNext("G_HOST_VENDOR_STATUS", gHostVendorStatus.getBusinessUnit(), "TRANS_ID");   
            gHostVendorStatus.setTransId(zNextIdGHostVendorStatus.getNextId());
        }
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(gHostVendorStatus); 
            tx.commit();
            session.close(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) {
                tx.rollback();
            }
            session.close(); 
            isSuccess = false;
            throw e; 
        } 
        return isSuccess;
    }

    public List<GHostVendorStatus> getVendorApprovalRecords(String businessUnit) {
        return getVendorApprovalRecords(businessUnit, null);
    }
    
    public List<GHostVendorStatus> getVendorApprovalRecords(String businessUnit, String hostOrganization) {
        List<String> hostOrganizationList = new ArrayList<>();
        if(hostOrganization != null) {
            hostOrganizationList = Arrays.asList(hostOrganization.split(";"));
        }
        StringBuilder sb = new StringBuilder();
        sb.append(" SELECT s.* \n")
            .append(" FROM G_HOST_VENDOR_STATUS s, G_VENDOR g\n")
            .append(" WHERE S.V_NUMBER = g.V_NUMBER AND s.BUSINESS_UNIT = g.BUSINESS_UNIT\n")
            .append("  AND g.FROM_HOST = 'T' AND s.BUSINESS_UNIT = :businessUnit AND s.TRANSTAT = 'R' \n");
        if(hostOrganization != null) {
            sb.append(" AND s.HOST_ORGANIZATION in :hostOrganization \n");
        }
        sb.append(" ORDER BY s.TRANS_ID");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString(), GHostVendorStatus.class);
        query.setParameter("businessUnit", businessUnit);
        if(hostOrganization != null) {
            query.setParameterList("hostOrganization", hostOrganizationList);
        }
        List<GHostVendorStatus> response = query.list();
        for(GHostVendorStatus status: response) {
            session.detach(status);
        }
        return response;
    }


    private SrStatChangeHist makeHistoryObjectForSrStatChange(SrStatChange srStatChange, long supplierRevision) {
        SrStatChangeHist hist = new SrStatChangeHist();
        BeanUtils.copyProperties(srStatChange, hist);
        hist.setSupplierRevision(supplierRevision);
        hist.setSrStatChangeHistPk(0);
        hist.setRStatus("A");
        return hist;
    }

    public List<SrValidStatus> getSupplierStatusList(List<String> supplierStatusList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "supplierStatus", supplierStatusList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(SrValidStatus.class, conditions);
    }
}
