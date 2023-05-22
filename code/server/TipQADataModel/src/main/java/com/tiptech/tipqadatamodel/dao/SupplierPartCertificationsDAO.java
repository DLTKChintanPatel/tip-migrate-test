// LINT_TAG 426C511E145F2651321C9896D9B770F81587539FC882595B893261E676930058
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostVendorPncert;
import com.tiptech.tipqadatamodel.domain.SrPnCert;
import com.tiptech.tipqadatamodel.domain.SrPnCertAudit;
import com.tiptech.tipqadatamodel.domain.SrPnCertAuditExt;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.SupplierPartCertificationDTO;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.apache.commons.lang.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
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
    
    final static Logger logger = LogManager.getLogger(SupplierPartCertificationsDAO.class);

    @Autowired
    private SessionFactory sessionFactory;
    
    public List<SrPnCert> getPartCertifications(String supplierNumber, String siteCode, String businessUnit, boolean manageSupplierBySiteCode) { 
        Session session = sessionFactory.getCurrentSession();

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "supplierNumber", supplierNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        if(manageSupplierBySiteCode){
            conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", siteCode));
        }
        List pnCerts = queryList(SrPnCert.class, conditions, session);
        return pnCerts;
    }

    public List<SrPnCert> getPartCertification(String supplierNumber, String siteCode, String businessUnit, String partNumber, String hostOrg, boolean manageSupplierBySiteCode, boolean useHostOrg) {
        Session session = sessionFactory.getCurrentSession();

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "supplierNumber", supplierNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        if(manageSupplierBySiteCode){
            conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", siteCode));
        }
        if(useHostOrg) {
            conditions.add(new QueryCondition(ConditionType.EQ, "hostOrganization", hostOrg));
        }
        List pnCerts = queryList(SrPnCert.class, conditions, session);
        return pnCerts;
    }
    
    public List<SupplierPartCertificationDTO> getSupplierPartCertifications(String supplierNumber, String siteCode, String businessUnit, List<String> businessUnitList) { 
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT PNC.SUPPLIER_NUMBER,\n" );
        sql.append("       PNC.PART_NUMBER,\n" );
        sql.append("       IM.PART_DESC,\n" );
        sql.append("       PNC.CERTIFICATION_FLAG,\n" );
        sql.append("       PNC.LOGIN_ID,\n" );
        sql.append("       PNC.CHANGE_DATE,\n" );
        sql.append("       PNC.BUSINESS_UNIT,\n" );
        sql.append("       PNC.SITE_CODE,\n" );
        sql.append("       PNC.PN_CERT_MTSN,\n" );
        sql.append("       PNC.PN_CERT_ATTACHMENT_GRP,\n" );
        sql.append("       PNC.PN_CERT_REV_CODE,\n" );
        sql.append("       PNC.SKIP_LOT_APPROVED,\n" );
        sql.append("       PNC.MFG_PART_NUMBER,\n" );
        sql.append("       PNC.HOST_ORGANIZATION,\n" );
        sql.append("       PNC.SR_PN_CERT_PK\n" );
        sql.append("FROM SR_PN_CERT PNC \n" );
        sql.append("LEFT JOIN G_ITEM_MASTER IM ON IM.PART_NUMBER = PNC.PART_NUMBER \n");
        sql.append("    AND IM.BUSINESS_UNIT IN (:BUSINESS_UNIT_LIST) \n");
        sql.append("    AND IM.R_STATUS = 'A' \n");
        sql.append("WHERE PNC.SUPPLIER_NUMBER = :SUPPLIER \n");
        sql.append("AND PNC.BUSINESS_UNIT = :BUSINESS_UNIT \n");
        if( !StringUtils.isEmpty(siteCode) ) {
            sql.append("AND PNC.SITE_CODE = :SITE_CODE \n");
        }
                
        logger.debug("partCert: " + sql.toString());
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createSQLQuery(sql.toString());
        query.setParameterList("BUSINESS_UNIT_LIST", businessUnitList);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        if( !StringUtils.isEmpty(siteCode) ) {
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

    private void setPnCertAuditExt(SrPnCert srPnCert, SrPnCertAudit audit, long supplierRevision) {
        SrPnCertAuditExt ext = new SrPnCertAuditExt();
        ext.setSrPnCertAuditPk(audit.getSrPnCertAuditPk());
        ext.setSrPnCertPk(srPnCert.getSrPnCertPk());
        ext.setSupplierRevision(supplierRevision);
        audit.setSrPnCertAuditExt(ext);
        ext.setSrPnCertAudit(audit);
    }
    
    public Boolean deletePnCert(SrPnCert srPnCert, long supplierRevision, String revisedBy, Date dateRevised) throws Exception{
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
            srPnCertAudit.setLoginId(revisedBy);
            srPnCertAudit.setChangeDate(dateRevised);
            setPnCertAuditExt(srPnCert, srPnCertAudit, supplierRevision);
            session.save(srPnCertAudit);
            session.delete(srPnCert);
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
    
    public Boolean updatePartCertification(SrPnCert srPnCert, long supplierRevision){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        String recordStatus = (srPnCert.getSrPnCertPk() == 0)? "ADDED" : "UPDATED";
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            //Insert record in SR_PN_CENRT_AUDIT
            session.saveOrUpdate(srPnCert);
            SrPnCertAudit srPnCertAudit = new SrPnCertAudit();
            BeanUtils.copyProperties(srPnCert, srPnCertAudit);
            srPnCertAudit.setRecordStatus(recordStatus);
            setPnCertAuditExt(srPnCert, srPnCertAudit, supplierRevision);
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
    
    public boolean migratePnCerts(Session session, String vendorNum, String defaultSiteCode, String siteCode, String businessUnit, List<SrPnCert> pnCerts, List<String> pnListForCerts, long supplierRevision) {
        
        boolean response = false;
        try {
            for (SrPnCert pnCert : pnCerts) {
                String partNumber = pnCert.getPartNumber();
                if (!pnListForCerts.contains(partNumber)) {
                    SrPnCert pnCertWithSite = new SrPnCert();
                    BeanUtils.copyProperties(pnCert, pnCertWithSite); 
                    pnCertWithSite.setSiteCode(siteCode);
                    session.save(pnCertWithSite);
                    SrPnCertAudit srPnCertAudit = new SrPnCertAudit();
                    BeanUtils.copyProperties(pnCertWithSite, srPnCertAudit);
                    srPnCertAudit.setRecordStatus("ADDED");
                    setPnCertAuditExt(pnCertWithSite, srPnCertAudit, supplierRevision);
                    session.save(srPnCertAudit);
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
    
    public GHostVendorPncert getGHostVendorPnCert(String supplierNumber, String partNumber, String businessUnit, String siteCode, String hostOrganization){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "VNumber", supplierNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", siteCode));
        if(hostOrganization != null){
            conditions.add(new QueryCondition(ConditionType.EQ, "hostOrganization", hostOrganization));
        }
        GHostVendorPncert result = querySingle(session, GHostVendorPncert.class, conditions);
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
