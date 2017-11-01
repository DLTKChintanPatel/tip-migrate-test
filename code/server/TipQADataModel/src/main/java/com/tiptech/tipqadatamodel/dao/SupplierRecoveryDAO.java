/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.SupplierRecoveryDetails;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;


@Repository(value = "SupplierRecoveryDAO")
@Transactional
public class SupplierRecoveryDAO {
    
    @Autowired
    private SessionFactory sessionFactory;

    public List<SupplierRecoveryDetails> getSupplierRecoveryList(List<String> supplierNumberList, List<String> caNumberList, List<String> referenceDocumentList, 
            List<String> documentTypeList, String businessUnit, String masterBusinessUnit){
        List<SupplierRecoveryDetails> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT CASN, CANUMBER, BUSINESS_UNIT, SUPPLIER, SITE_CODE, REFERENCE_DOCUMENT, DATE_ADDED, DOCUMENT_TYPE, DESCRIPTION, ENTERED_BY, LABOR_HOURS, LABOR_RATE, LABOR_COST, OTHER_COST, MATERIAL_COST, TOTAL_COST, RECOVERY_STATUS, PROCESSED_BY, DATE_PROCESSED, ITEM_MTSN, ITEM_ATTACHMENT_GRP, RECOVERED_AMOUNT, \n");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("       (SELECT FIRSTNAME || ' ' || LASTNAME\n");
        } else {
            sql.append("       (SELECT FIRSTNAME + ' ' + LASTNAME\n");
        }
        sql.append("          FROM AC_IDS\n"
                + "         WHERE (CA_SUPREC_POP_DETAIL.ENTERED_BY = AC_IDS.LOGINID))\n"
                + "           AS ENTERED_BY_FULLNAME\n"
                + "  FROM CA_SUPREC_POP_DETAIL\n"
                + " WHERE (BUSINESS_UNIT in (:businessUnit, :masterBusinessUnit))\n");

        if(supplierNumberList != null && supplierNumberList.size() > 0){
            if (supplierNumberList.size() > 1) {
                sql.append("       AND (CA_SUPREC_POP_DETAIL.SUPPLIER IN (:supplierNumber))\n");
            } else {
                if (supplierNumberList.get(0).contains("%") || supplierNumberList.get(0).contains("_")){
                    sql.append("       AND (CA_SUPREC_POP_DETAIL.SUPPLIER LIKE :supplierNumber)\n");
                } else {
                    sql.append("       AND (CA_SUPREC_POP_DETAIL.SUPPLIER = :supplierNumber)\n");
                }    
            }
        }
        if(caNumberList != null && caNumberList.size() > 0){
            if (caNumberList.size() > 1) {
                sql.append("       AND (CA_SUPREC_POP_DETAIL.CANUMBER IN (:caNumber))\n");
            } else {
                if (caNumberList.get(0).contains("%") || caNumberList.get(0).contains("_")){
                    sql.append("       AND (CA_SUPREC_POP_DETAIL.CANUMBER LIKE :caNumber)\n");
                } else {
                    sql.append("       AND (CA_SUPREC_POP_DETAIL.CANUMBER = :caNumber)\n");
                }    
            }
        }
        if(referenceDocumentList != null && referenceDocumentList.size() > 0){
            if (referenceDocumentList.size() > 1) {
                sql.append("       AND (CA_SUPREC_POP_DETAIL.REFERENCE_DOCUMENT IN (:referenceDocument))\n");
            } else {
                if (referenceDocumentList.get(0).contains("%") || referenceDocumentList.get(0).contains("_")){
                    sql.append("       AND (CA_SUPREC_POP_DETAIL.REFERENCE_DOCUMENT LIKE :referenceDocument)\n");
                } else {
                    sql.append("       AND (CA_SUPREC_POP_DETAIL.REFERENCE_DOCUMENT = :referenceDocument)\n");
                }    
            }    
        }
        if(documentTypeList != null && documentTypeList.size() > 0){
            if (documentTypeList.size() > 1) {
                sql.append("       AND (CA_SUPREC_POP_DETAIL.DOCUMENT_TYPE IN (:documentType))\n");
            } else {
                if (documentTypeList.get(0).contains("%") || documentTypeList.get(0).contains("_")){
                    sql.append("       AND (CA_SUPREC_POP_DETAIL.DOCUMENT_TYPE LIKE :documentType)\n");
                } else {
                    sql.append("       AND (CA_SUPREC_POP_DETAIL.DOCUMENT_TYPE = :documentType)\n");
                }    
            }  
        }
        sql.append("       AND CA_SUPREC_POP_DETAIL.CASN IN\n" +
                   "               (SELECT CASN\n" +
                   "                  FROM CORRECT\n" +
                   "                 WHERE CA_SUPREC_POP_DETAIL.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT \n" +
                   "                          AND CA_STATUS = 'CLS')"); 
                       
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("masterBusinessUnit", masterBusinessUnit);
        if(supplierNumberList != null && supplierNumberList.size() > 0){
            query.setParameterList("supplierNumber", supplierNumberList);
        }
        if(caNumberList != null && caNumberList.size() > 0){
            query.setParameterList("caNumber", caNumberList);
        }
        if(referenceDocumentList != null && referenceDocumentList.size() > 0){
            query.setParameterList("referenceDocument", referenceDocumentList);
        }
        if(documentTypeList != null && documentTypeList.size() > 0){
            query.setParameterList("documentType", documentTypeList);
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
}
