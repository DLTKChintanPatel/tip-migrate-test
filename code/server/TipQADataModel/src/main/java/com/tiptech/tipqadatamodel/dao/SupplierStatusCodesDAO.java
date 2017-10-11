/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostVendorStatus;
import com.tiptech.tipqadatamodel.domain.SrStatChange;
import com.tiptech.tipqadatamodel.domain.SrValidStatus;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.SupplierStatusDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "SupplierStatusCodesDAO")
@Transactional
public class SupplierStatusCodesDAO extends BaseDAO{
    public List<SrValidStatus> getSupplierStatusCodesList(List<String> businessUnitList, EnumTypes.STATUS_CODE_TYPE appliesTo){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrValidStatus.class);
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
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
            cr.add(Restrictions.eq(targetField, "T"));
        }
        List<SrValidStatus> supplierStatusCodes = cr.list();
        return supplierStatusCodes;
    }
    
    public boolean isSupplierStatusCodeExists(String supplierStatusCode, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrValidStatus.class);
        /*In past, we allowed codes to be saved in lowercase. 
        So ignore the case while checking for existing record. 
        These applies only to supplier status code.*/
        cr.add(Restrictions.eq("supplierStatus", supplierStatusCode).ignoreCase());
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<SrValidStatus> supplierStatusCodes = cr.list();
        return supplierStatusCodes.size()>0? true : false;
    }
    
    public SrValidStatus getSupplierStatusCode(String statusCode, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrValidStatus.class);
        cr.add(Restrictions.eq("supplierStatus", statusCode));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        SrValidStatus supplierStatusCodes = (SrValidStatus) cr.uniqueResult();
        return supplierStatusCodes;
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
    
    public List<SupplierStatusDTO> getStatusBySupplier(String supplier, String siteCode, String businessUnit, List<String> businessUnits, boolean manageSupplierBySiteCode){
//        Session session = sessionFactory.getCurrentSession();
//        Criteria cr = session.createCriteria(SrStatChange.class);
//        cr.add(Restrictions.eq("businessUnit", businessUnit));
//        cr.add(Restrictions.eq("supplier", supplier));
//        if(manageSupplierBySiteCode && siteCode != null){
//            cr.add(Restrictions.eq("siteCode", siteCode));
//        }
        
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
        sql.append(" VS.SUPPLIER_STATUS = SC.SUPPLIER_STATUS AND ");
        sql.append(" VS.BUSINESS_UNIT IN :BUSINESS_UNIT_LIST WHERE ");
        sql.append(" SC.BUSINESS_UNIT = :BUSINESS_UNIT AND ");
        sql.append(" SC.V_NUMBER = :SUPPLIER ");
        if(manageSupplierBySiteCode && siteCode != null){
            sql.append("AND SC.SITE_CODE = :SITE_CODE ");
        }
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());

        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameterList("BUSINESS_UNIT_LIST", businessUnits);
        query.setParameter("SUPPLIER", supplier);
        if (manageSupplierBySiteCode && siteCode != null) {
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
    
    public Boolean createOrUpdateSupplierStatus(SrStatChange srStatChange){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(srStatChange); 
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
}
