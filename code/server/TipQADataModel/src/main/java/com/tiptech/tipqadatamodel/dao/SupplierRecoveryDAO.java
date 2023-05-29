// LINT_TAG AF77C40A5F5C83B284B3DDB03D3E4E696EE9D062A1CB1E45436BEA48BE860A0A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CaSuprecPopDetail;
import com.tiptech.tipqadatamodel.dto.SupplierRecoveryDetails;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;


@Repository(value = "SupplierRecoveryDAO")
@Transactional
public class SupplierRecoveryDAO extends BaseDAO{
    
    final static Logger logger = LogManager.getLogger(SupplierRecoveryDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;

    public List<SupplierRecoveryDetails> getSupplierRecoveryList(List<String> supplierNumberList, List<String> caNumberList, List<String> refDocList, 
            List<String> docTypeList, List<String> businessUnits, int limit) {
        
        List<SupplierRecoveryDetails> response = new ArrayList<>();
        
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT CASN, \n");
        sql.append("       CANUMBER, \n");
        sql.append("       BUSINESS_UNIT, \n");
        sql.append("       SUPPLIER, \n");
        sql.append("       SITE_CODE, \n");
        sql.append("       REFERENCE_DOCUMENT, \n");
        sql.append("       DATE_ADDED, \n");
        sql.append("       DOCUMENT_TYPE, \n");
        sql.append("       DESCRIPTION, \n");
        sql.append("       ENTERED_BY, \n");
        sql.append("       LABOR_HOURS, \n");
        sql.append("       LABOR_RATE, \n");
        sql.append("       LABOR_COST, \n");
        sql.append("       OTHER_COST, \n");
        sql.append("       MATERIAL_COST, \n");
        sql.append("       TOTAL_COST, \n");
        sql.append("       RECOVERY_STATUS, \n");
        sql.append("       PROCESSED_BY, \n");
        sql.append("       DATE_PROCESSED, \n");
        sql.append("       ITEM_MTSN, \n");
        sql.append("       ITEM_ATTACHMENT_GRP, \n");
        sql.append("       RECOVERED_AMOUNT, \n");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("       (SELECT FIRSTNAME || ' ' || LASTNAME ");
        } else {
            sql.append("       (SELECT FIRSTNAME + ' ' + LASTNAME ");
        }
        sql.append("FROM AC_IDS WHERE (CA_SUPREC_POP_DETAIL.ENTERED_BY = AC_IDS.LOGINID)) AS ENTERED_BY_FULLNAME \n");
        sql.append("FROM CA_SUPREC_POP_DETAIL \n");
 
        sql.append("WHERE (BUSINESS_UNIT in :businessUnits) \n");

        sql.append("AND CA_SUPREC_POP_DETAIL.CASN IN \n");
        sql.append("     (SELECT CASN FROM CORRECT WHERE CA_SUPREC_POP_DETAIL.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT \n");
        sql.append("      AND CA_STATUS = 'CLS') \n"); 

        if(supplierNumberList != null && supplierNumberList.size() > 0){
            if (supplierNumberList.size() > 1) {
                sql.append("AND (CA_SUPREC_POP_DETAIL.SUPPLIER IN (:supplierNumber)) \n");
            } else {
                if (supplierNumberList.get(0).contains("%") || supplierNumberList.get(0).contains("_")){
                    sql.append("AND (CA_SUPREC_POP_DETAIL.SUPPLIER LIKE :supplierNumber) \n");
                } else {
                    sql.append("AND (CA_SUPREC_POP_DETAIL.SUPPLIER = :supplierNumber) \n");
                }    
            }
        }
        if(caNumberList != null && caNumberList.size() > 0){
            if (caNumberList.size() > 1) {
                sql.append("AND (CA_SUPREC_POP_DETAIL.CANUMBER IN (:caNumber)) \n");
            } else {
                if (caNumberList.get(0).contains("%") || caNumberList.get(0).contains("_")){
                    sql.append("AND (CA_SUPREC_POP_DETAIL.CANUMBER LIKE :caNumber) \n");
                } else {
                    sql.append("AND (CA_SUPREC_POP_DETAIL.CANUMBER = :caNumber) \n");
                }    
            }
        }
        if(refDocList != null && refDocList.size() > 0){
            if (refDocList.size() > 1) {
                sql.append("AND (CA_SUPREC_POP_DETAIL.REFERENCE_DOCUMENT IN (:referenceDocument))\n");
            } else {
                if (refDocList.get(0).contains("%") || refDocList.get(0).contains("_")){
                    sql.append("AND (CA_SUPREC_POP_DETAIL.REFERENCE_DOCUMENT LIKE :referenceDocument)\n");
                } else {
                    sql.append("AND (CA_SUPREC_POP_DETAIL.REFERENCE_DOCUMENT = :referenceDocument)\n");
                }    
            }    
        }
        if(docTypeList != null && docTypeList.size() > 0){
            if (docTypeList.size() > 1) {
                sql.append("AND (CA_SUPREC_POP_DETAIL.DOCUMENT_TYPE IN (:documentType))\n");
            } else {
                if (docTypeList.get(0).contains("%") || docTypeList.get(0).contains("_")){
                    sql.append("AND (CA_SUPREC_POP_DETAIL.DOCUMENT_TYPE LIKE :documentType)\n");
                } else {
                    sql.append("AND (CA_SUPREC_POP_DETAIL.DOCUMENT_TYPE = :documentType)\n");
                }    
            }  
        }
        
        logger.debug("getSupplierRecoveryList: " + sql.toString());
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createSQLQuery(sql.toString());
        
        query.setParameterList("businessUnits", businessUnits);

        if(supplierNumberList != null && supplierNumberList.size() > 0) {
            if ( supplierNumberList.size() > 1 ) {
                query.setParameterList("supplierNumber", supplierNumberList);
            } else {
                query.setParameter("supplierNumber", supplierNumberList.get(0));
            }
        }
        if(caNumberList != null && caNumberList.size() > 0){
            if ( caNumberList.size() > 1 ) {
                query.setParameterList("caNumber", caNumberList);
            } else {
                query.setParameter("caNumber", caNumberList.get(0));
            }
        }
        if(refDocList != null && refDocList.size() > 0){
            if ( refDocList.size() > 1 ) {
                query.setParameterList("referenceDocument", refDocList);
            } else {
                query.setParameter("referenceDocument", refDocList.get(0));
            }
        }
        if(docTypeList != null && docTypeList.size() > 0){
            if ( docTypeList.size() > 1 ) {
                query.setParameterList("documentType", docTypeList);
            } else {
                query.setParameter("documentType", docTypeList.get(0));
            }
        }
        if (limit > 0) {
            query.setMaxResults(limit);
        }
        
        List<Object[]> queryResponse = query.list();
        
        for(Object item[] : queryResponse){
            SupplierRecoveryDetails supRecovery = new SupplierRecoveryDetails();
            supRecovery.setCanumber((String)item[1]);
            supRecovery.setBusinessUnit((String)item[2]);
            supRecovery.setSupplier((String)item[3]);
            supRecovery.setSiteCode((String)item[4]);
            supRecovery.setReferenceDocument((String)item[5]);
            supRecovery.setDateAdded((Date)item[6]);
            supRecovery.setDocumentType((String)item[7]);
            supRecovery.setDescription((String)item[8]);
            supRecovery.setEnteredBy((String)item[9]);
            supRecovery.setLaborHours((BigDecimal)item[10]);
            supRecovery.setLaborRate((BigDecimal)item[11]);
            supRecovery.setLaborCost((BigDecimal)item[12]);
            supRecovery.setOtherCost((BigDecimal)item[13]);
            supRecovery.setMaterialCost((BigDecimal)item[14]);
            supRecovery.setTotalCost((BigDecimal)item[15]);
            supRecovery.setRecoveryStatus((String)item[16]);
            supRecovery.setProcessedBy((String)item[17]);
            supRecovery.setDateProcessed((Date)item[18]);
            supRecovery.setItemMtsn(item[19]!=null? ((BigDecimal)item[19]).longValue():0);
            supRecovery.setItemAttachmentGrp(item[20]!=null? ((BigDecimal)item[20]).longValue() : 0L);
            supRecovery.setRecoveredAmount((BigDecimal)item[21]);
            supRecovery.setEnteredByName((String)item[22]);
            response.add(supRecovery);
        }
        return response;
    }

    public List<CaSuprecPopDetail> getCaSuprecPopDetails(String supplier, String siteCode, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "supplier", supplier));
        conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", siteCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List response = queryList(CaSuprecPopDetail.class, conditions, session);
        return response;
    }

    public boolean migrateSupplierRecovery(Session session, String supplierNumber, String defaultSiteCode, String siteCode, String businessUnit, List<CaSuprecPopDetail> caSuprecPopDetails, List<Long> popupIdList) {
        
        boolean response = false;
        try {
            for (CaSuprecPopDetail popDetail : caSuprecPopDetails) {
                Long popupId = popDetail.getPopupId();
                if (!popupIdList.contains(popupId)) {
                    CaSuprecPopDetail popDetailWithSite = new CaSuprecPopDetail();
                    BeanUtils.copyProperties(popDetail, popDetailWithSite);
                    popDetailWithSite.setSiteCode(siteCode);
                    session.save(popDetailWithSite);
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
    
}
