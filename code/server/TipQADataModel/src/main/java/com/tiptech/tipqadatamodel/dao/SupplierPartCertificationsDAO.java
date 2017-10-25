/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostVendorPncert;
import com.tiptech.tipqadatamodel.domain.SrPnCert;
import com.tiptech.tipqadatamodel.domain.SrPnCertAudit;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.SupplierPartCertificationDTO;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author lgh
 */

@Repository(value = "SupplierPartCertificationsDAO")
@Transactional
public class SupplierPartCertificationsDAO extends BaseDAO{

    @Autowired
    private SessionFactory sessionFactory;
    
    public List<SrPnCert> getPartCertifications(String supplierNumber, String siteCode, String businessUnit, boolean manageSupplierBySiteCode) { 
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(SrPnCert.class);
        cr.add(Restrictions.eq("supplierNumber", supplierNumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        
        if(manageSupplierBySiteCode){
            cr.add(Restrictions.eq("siteCode", siteCode));
        }
        List pnCerts = cr.list();
        return pnCerts;
    }
    
    public List<SupplierPartCertificationDTO> getSupplierPartCertifications(String supplierNumber, String siteCode, String businessUnit, List<String> businessUnitList, boolean manageSupplierBySiteCode) { 
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT PNC.SUPPLIER_NUMBER,\n" +
                    "  PNC.PART_NUMBER,\n" +
                    "  IM.PART_DESC,\n" +
                    "  PNC.CERTIFICATION_FLAG,\n" +
                    "  PNC.LOGIN_ID,\n" +
                    "  PNC.CHANGE_DATE,\n" +
                    "  PNC.BUSINESS_UNIT,\n" +
                    "  PNC.SITE_CODE,\n" +
                    "  PNC.PN_CERT_MTSN,\n" +
                    "  PNC.PN_CERT_ATTACHMENT_GRP,\n" +
                    "  PNC.PN_CERT_REV_CODE,\n" +
                    "  PNC.SKIP_LOT_APPROVED,\n" +
                    "  PNC.MFG_PART_NUMBER,\n" +
                    "  PNC.HOST_ORGANIZATION,\n" +
                    "  PNC.SR_PN_CERT_PK\n" +
                    "FROM SR_PN_CERT PNC\n" +
                    "LEFT JOIN G_ITEM_MASTER IM\n" +
                    "ON IM.PART_NUMBER = PNC.PART_NUMBER\n" +
                    "AND IM.BUSINESS_UNIT IN (:BUSINESS_UNIT_LIST)\n" +
                    "WHERE PNC.SUPPLIER_NUMBER = :SUPPLIER\n" +
                    "AND PNC.BUSINESS_UNIT = :BUSINESS_UNIT\n");
        if(manageSupplierBySiteCode){
            sql.append(" AND PNC.SITE_CODE = :SITE_CODE \n");
        }
                
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameterList("BUSINESS_UNIT_LIST", businessUnitList);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        if (manageSupplierBySiteCode) {
            query.setParameter("SITE_CODE", siteCode);
        }
        query.setParameter("SUPPLIER", supplierNumber);
        
        List<Object[]> resultList = query.list();
        List<SupplierPartCertificationDTO> partCertification = new ArrayList();
        for (Object[] qyeryResp: resultList){
            SupplierPartCertificationDTO pnCert = new SupplierPartCertificationDTO();
            pnCert.setSupplierNumber((String)qyeryResp[0]);
            pnCert.setPartNumber((String)qyeryResp[1]);
            pnCert.setPartDescription((String)qyeryResp[2]);
            pnCert.setCertificationFlag((String)qyeryResp[3]);
            pnCert.setLoginId((String)qyeryResp[4]);
            pnCert.setChangeDate((Date)qyeryResp[5]);
            pnCert.setBusinessUnit((String)qyeryResp[6]);
            pnCert.setSiteCode((String)qyeryResp[7]);
            pnCert.setPnCertMtsn((qyeryResp[8] != null)? ((BigDecimal)qyeryResp[8]).longValue() : null);
            pnCert.setPnCertAttachmentGrp((qyeryResp[9] != null)? ((BigDecimal)qyeryResp[9]).longValue() : 0);
            pnCert.setPnCertRevCode((String)qyeryResp[10]);
            pnCert.setSkipLotApproved((String)qyeryResp[11]);
            pnCert.setMfgPartNumber((String)qyeryResp[12]);
            pnCert.setHostOrganization((String)qyeryResp[13]);
            pnCert.setSrPnCertPk(((BigDecimal)qyeryResp[14]).longValue());
            partCertification.add(pnCert);
        }
        
        return partCertification;
    }
    
    public Boolean deletePnCert(SrPnCert srPnCert) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            //Insert record in SR_PN_CENRT_AUDIT
            SrPnCertAudit srPnCertAudit = new SrPnCertAudit();
            BeanUtils.copyProperties(srPnCert, srPnCertAudit); 
            srPnCertAudit.setRecordStatus("REMOVED");
            session.delete(srPnCert);
            session.save(srPnCertAudit);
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
    
    public Boolean updatePartCertification(SrPnCert srPnCert){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        String recordStatus = (srPnCert.getSrPnCertPk() == 0)? "ADDED" : "UPDATED";
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            //Insert record in SR_PN_CENRT_AUDIT
            SrPnCertAudit srPnCertAudit = new SrPnCertAudit();
            BeanUtils.copyProperties(srPnCert, srPnCertAudit); 
            srPnCertAudit.setRecordStatus(recordStatus);
            
            session.saveOrUpdate(srPnCert); 
            session.save(srPnCertAudit);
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
    
    public GHostVendorPncert getGHostVendorPnCert(String supplierNumber, String partNumber, String businessUnit, String siteCode, String hostOrganization){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GHostVendorPncert.class);
        cr.add(Restrictions.eq("VNumber", supplierNumber));
        cr.add(Restrictions.eq("partNumber", partNumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("siteCode", siteCode));
        if(hostOrganization != null){
            cr.add(Restrictions.eq("hostOrganization", hostOrganization));
        }
        GHostVendorPncert result = (GHostVendorPncert) cr.uniqueResult();
        return result;
    }
    
    public Boolean updateGHostVendorPnCert(GHostVendorPncert gHostVendorPnCert){
        Transaction tx = null;
        ZNextId zNextIdGHostVendorPncert = null;
        if(gHostVendorPnCert.getTransId()== 0){
            zNextIdGHostVendorPncert = getNext("G_HOST_VENDOR_PNCERT", gHostVendorPnCert.getBusinessUnit(), "TRANS_ID");   
            gHostVendorPnCert.setTransId(zNextIdGHostVendorPncert.getNextId());
        }
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(gHostVendorPnCert); 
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
