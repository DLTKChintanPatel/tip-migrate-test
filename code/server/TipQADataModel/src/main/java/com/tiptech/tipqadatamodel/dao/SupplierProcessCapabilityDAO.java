// LINT_TAG 51A8FB9690D9AE347421DA6341A34ABF5A9EC527987286DE926F1A3D04B90929
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostVendorProcess;
import com.tiptech.tipqadatamodel.domain.SrPCodeStatus;
import com.tiptech.tipqadatamodel.domain.SrPCodes;
import com.tiptech.tipqadatamodel.domain.SrPCodesHist;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.SupplierProcessCapabilityResponseDTO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.ProcessCapabilityDTO;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.codehaus.plexus.util.StringUtils;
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

@Repository(value = "SupplierProcessCapabilityDAO")
@Transactional
public class SupplierProcessCapabilityDAO extends BaseDAO{
    
    final static Logger logger = LogManager.getLogger(SupplierProcessCapabilityDAO.class);

    @Autowired
    private SessionFactory sessionFactory;
       
    public List<SupplierProcessCapabilityResponseDTO> getProcessCapabilities(PortalRequestDTO aProcessCapabilityRequest) {    
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT s.SITE_CODE, s.STATUS, s.PROCESS_CODE, s.LOGIN_ID, s.ADD_DATE, s.BUSINESS_UNIT, p.STATUS_DESC ");
        sql.append("FROM SR_P_CODES s, SR_P_CODE_STATUS p ");
        sql.append("WHERE s.STATUS = p.STATUS_CODE AND s.R_STATUS = 'A' ");
        sql.append("AND (S.BUSINESS_UNIT in (:BUSINESS_UNIT, :MBU)) AND SUPPLIER_NUMBER = :SUPPLIER ");
        
        if ((aProcessCapabilityRequest.getActivateSupplierBySiteCode()) && (aProcessCapabilityRequest.getSiteCode() != null)) {
            sql.append("AND (SITE_CODE = :SUPPLIER_SITE) ");
        }
        
        sql.append("ORDER BY PROCESS_CODE ");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        
        if (aProcessCapabilityRequest.getMasterBusinessUnit() != null) {
            query.setParameter("MBU", aProcessCapabilityRequest.getMasterBusinessUnit());
        } else {
            query.setParameter("MBU", "");
        }
        
        if ((aProcessCapabilityRequest.getActivateSupplierBySiteCode()) && (aProcessCapabilityRequest.getSiteCode() != null)) {
            query.setParameter("SUPPLIER_SITE", aProcessCapabilityRequest.getSiteCode());
        }
        
        query.setParameter("SUPPLIER", aProcessCapabilityRequest.getSupplier());
        query.setParameter("BUSINESS_UNIT", aProcessCapabilityRequest.getBusinessUnit());
        
        List<Object[]> resultList = query.list();
        List<SupplierProcessCapabilityResponseDTO> processCapability = new ArrayList(resultList.size());
        for (Object[] process: resultList){
            SupplierProcessCapabilityResponseDTO approvalDTO = new SupplierProcessCapabilityResponseDTO();
            approvalDTO.setSiteCode((String)process[0]);
            approvalDTO.setStatus((String)process[1]);
            approvalDTO.setProcessCode((String)process[2]);
            approvalDTO.setLoginId((String)process[3]);
            approvalDTO.setAddDate((Date)process[4]);
            approvalDTO.setBusinessUnit((String)process[5]);
            approvalDTO.setStatusDescription((String)process[6]);

            processCapability.add(approvalDTO);
        }
        
        return processCapability;
    }

    public List<SrPCodeStatus> getCapabilityCodesList(List<String> businessUnitList, String rStatus){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrPCodeStatus.class);
        if(StringUtils.isNotEmpty(rStatus) && "A".equals(rStatus)){
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<SrPCodeStatus> capabilityCodes = cr.list();
        return capabilityCodes;
    }
    
    public List<SrPCodeStatus> getCapabilityCodesList(List<String> businessUnitList, String rStatus, String statusCode, String statusDesc){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrPCodeStatus.class);
        if(StringUtils.isNotEmpty(rStatus) && "I".equals(rStatus)){
            cr.add(Restrictions.eq("RStatus", "I"));
        } else {
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        if(StringUtils.isNotEmpty(statusCode)){
            if(statusCode.contains("%") || statusCode.contains("_")){
                cr.add(Restrictions.like("statusCode", statusCode));
            }else{
                cr.add(Restrictions.eq("statusCode", statusCode));
            }
        }
        if(StringUtils.isNotEmpty(statusDesc)){
            if(statusDesc.contains("%") || statusDesc.contains("_")){
                cr.add(Restrictions.like("statusDesc", statusDesc));
            }else{
                cr.add(Restrictions.eq("statusDesc", statusDesc));
            }
        }
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<SrPCodeStatus> capabilityCodes = cr.list();
        return capabilityCodes;
    }
    
    public List<SrPCodeStatus> isCapabilityCodeExists(String capabilityCode, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrPCodeStatus.class);
        cr.add(Restrictions.eq("statusCode", capabilityCode));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<SrPCodeStatus> capabilityCodes = cr.list();
        return capabilityCodes;
    }
    
    public boolean isCapabilityCodeUsed(String capabilityCode, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrPCodes.class);
        cr.add(Restrictions.eq("status", capabilityCode));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<SrPCodes> capabilityCodes = cr.list();
        return capabilityCodes.size()>0? true : false;
    }
    
    public List<ProcessCapabilityDTO> getCapabilitiesBySupplier(String supplierNumber, String siteCode, String businessUnit, List<String> businessUnitList){
//        Session session = sessionFactory.getCurrentSession();
//        Criteria cr = session.createCriteria(SrPCodes.class);
//        cr.add(Restrictions.eq("siteCode", siteCode));
//        cr.add(Restrictions.eq("RStatus", "A"));
//        cr.add(Restrictions.eq("supplierNumber", supplierNumber));
//        cr.add(Restrictions.eq("businessUnit", businessUnit));
//        List<SrPCodes> capabilityCodes = cr.list();
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT SR_P_CODES.PROCESS_CODE, \n");
        sql.append("SR_P_CODES.ADD_DATE, \n");
        sql.append("SR_P_CODES.ATTACHMENT_GRP, \n");
        sql.append("SR_P_CODES.LOGIN_ID, \n");
        sql.append("SR_P_CODES.SUPPLIER_NUMBER, \n");
        sql.append("SR_P_CODES.BUSINESS_UNIT, \n");
        sql.append("SR_P_CODES.ORIG_BUSINESS_UNIT, \n");
        sql.append("SR_P_CODES.PROCESS_MTSN, \n");
        sql.append("SR_P_CODES.R_STATUS, \n");
        sql.append("SR_P_CODES.SITE_CODE, \n");
        sql.append("SR_P_CODES.SR_P_CODES_PK, \n");
        sql.append("SR_P_CODES.STATUS, \n");
        sql.append("G_PROCESS_CODES.PROCESS_DESC, \n");
        sql.append("SR_P_CODE_STATUS.STATUS_DESC, \n");
        sql.append("G_PROCESS_CODES.PROCESS_SPEC, \n");
        sql.append("G_PROCESS_CODES.PROCESS_S_REV, \n");
        sql.append("G_PROCESS_CODES.PROCESS_CATEGORY, \n");
        sql.append("G_PROCESS_CODES.PROCESS_INT_S, \n");
        sql.append("G_PROCESS_CODES.PROCESS_INT_S_REV, \n");
        sql.append("G_VENDOR.HOST_ORGANIZATION \n");
        sql.append("FROM SR_P_CODES\n" );
        sql.append("LEFT JOIN SR_P_CODE_STATUS ON SR_P_CODES.STATUS = SR_P_CODE_STATUS.STATUS_CODE \n");
        sql.append("    AND SR_P_CODE_STATUS.BUSINESS_UNIT IN (:BUSINESS_UNIT_LIST) \n");
        sql.append("    AND SR_P_CODE_STATUS.R_STATUS = 'A' \n");
        sql.append("LEFT JOIN G_PROCESS_CODES ON SR_P_CODES.PROCESS_CODE = G_PROCESS_CODES.PROCESS_CODE  \n");
        sql.append("    AND G_PROCESS_CODES.BUSINESS_UNIT = SR_P_CODES.ORIG_BUSINESS_UNIT \n");
        sql.append("LEFT JOIN G_VENDOR ON G_VENDOR.V_NUMBER = SR_P_CODES.SUPPLIER_NUMBER  \n");
        sql.append("    AND G_VENDOR.BUSINESS_UNIT IN (:BUSINESS_UNIT_LIST) \n");
        sql.append("WHERE SR_P_CODES.R_STATUS = 'A' \n");
        sql.append("AND SR_P_CODES.BUSINESS_UNIT = :BUSINESS_UNIT \n");
        sql.append("AND SUPPLIER_NUMBER = :SUPPLIER \n");
        sql.append("AND SITE_CODE = :SUPPLIER_SITE \n");
        sql.append("ORDER BY SR_P_CODES.SR_P_CODES_PK DESC");
       
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("SUPPLIER", supplierNumber);
        query.setParameter("SUPPLIER_SITE", siteCode);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameterList("BUSINESS_UNIT_LIST", businessUnitList);
        List<Object[]> resultList = query.list();
        List<ProcessCapabilityDTO> processCapability = new ArrayList();
        for (Object[] process: resultList){
            ProcessCapabilityDTO capability = new ProcessCapabilityDTO();
            capability.setProcessCode((String)process[0]);
            capability.setAddDate((Date)process[1]);
            capability.setAttachmentGrp(((BigDecimal)process[2]).longValueExact());
            capability.setLoginId((String)process[3]);
            capability.setSupplierNumber((String)process[4]);
            capability.setBusinessUnit((String)process[5]);
            capability.setOrigBusinessUnit((String)process[6]);
            capability.setProcessMtsn((process[7] != null )?((BigDecimal)process[7]).longValueExact():0L);
            capability.setRStatus((String)process[8]);
            capability.setSiteCode((String)process[9]);
            capability.setSrPCodesPk(((BigDecimal)process[10]).longValueExact());
            capability.setStatus((String)process[11]);
            capability.setProcessDescription((String)process[12]);
            capability.setStatusDescription((String)process[13]);
            capability.setProcessSpec((String)process[14]);
            capability.setProcessSRev((String)process[15]);
            capability.setProcessCategory((String)process[16]);
            capability.setProcessIntS((String)process[17]);
            capability.setProcessIntSRev((String)process[18]);
            processCapability.add(capability);
        }
        return processCapability;
    }
    
    public SrPCodeStatus getCapabilityCode(String statusCode, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrPCodeStatus.class);
        cr.add(Restrictions.eq("statusCode", statusCode));
        cr.add(Restrictions.eq("businessUnit", businessUnit));        
        SrPCodeStatus capabilityCodes = (SrPCodeStatus) cr.uniqueResult();
        return capabilityCodes;
    }
        
    public Boolean createOrUpdateCapabilityCode(SrPCodeStatus srPCodeStatus){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(srPCodeStatus); 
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

    private SrPCodesHist makeHistoryObjectForSrPCodes(SrPCodes srPCodes, long supplierRevision, boolean delete) {
        SrPCodesHist srPCodesHist = new SrPCodesHist();
        BeanUtils.copyProperties(srPCodes, srPCodesHist);
        srPCodesHist.setSupplierRevision(supplierRevision);
        srPCodesHist.setSrPCodesHistPk(0);
        if(delete) {
            srPCodesHist.setRStatus("I");
        }
        return srPCodesHist;
    }
    
    public Boolean updateSupplierProcessCapability(SrPCodes srPCodes, long supplierRevision){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(srPCodes);
            SrPCodesHist srPCodesHist = makeHistoryObjectForSrPCodes(srPCodes, supplierRevision, false);
            session.save(srPCodesHist);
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
    
     public Boolean deleteProcessCapability(SrPCodes srPCodes, long supplierRevision) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000);
            SrPCodesHist srPCodesHist = makeHistoryObjectForSrPCodes(srPCodes, supplierRevision, true);
            session.save(srPCodesHist);
            session.delete(srPCodes);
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
    
    public List<SrPCodes> getProcessCapabilityCodes(String supplierNumber, String siteCode, String businessUnit) { 
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(SrPCodes.class);
        cr.add(Restrictions.eq("supplierNumber", supplierNumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("siteCode", siteCode));
        cr.add(Restrictions.eq("RStatus", "A"));
        List response = cr.list();
        return response;
    }
    
    public boolean migrateCapabalityCodes(Session session, String vendorNum, String defaultSiteCode, String siteCode, String businessUnit, List<SrPCodes> processCapabilityCodes, List<String> processCodeList,
                                          long latestSupplierRevision) {
        
        boolean response = false;
        try {
            for (SrPCodes pCode : processCapabilityCodes) {
                String processCode = pCode.getProcessCode();
                if (!processCodeList.contains(processCode)) {
                    SrPCodes pCodeWithSite = new SrPCodes();
                    BeanUtils.copyProperties(pCode, pCodeWithSite); 
                    pCodeWithSite.setSiteCode(siteCode);
                    session.save(pCodeWithSite);
                    SrPCodesHist hist = makeHistoryObjectForSrPCodes(pCodeWithSite, latestSupplierRevision, false);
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
    
    /**
     *DELETE FROM SR_P_CODES
     *  BUSINESS_UNIT = 'DEM'
     *   AND SITE_CODE = DEFAULT_SITE_CODE
     *   AND R_STATUS = 'A'
     *   AND SUPPLIER_NUMBER IN (SELECT V_NUMBER FROM G_VENDOR_SITES WHERE (BUSINESS_UNIT = 'DEM') AND (SITE_CODE <> DEFAULT_SITE_CODE));
     */ 
    public void deleteCapabalityCodes(Session session, String defaultSiteCode, String businessUnit) {
        String sql = "delete from SR_P_CODES "
                + " where BUSINESS_UNIT = :businessUnit "
                + " and SITE_CODE = :defaultSiteCode "
                + " and R_STATUS = 'A' "
                + " and SUPPLIER_NUMBER in (select V_NUMBER from G_VENDOR_SITES where (BUSINESS_UNIT = :businessUnit) and (SITE_CODE <> :defaultSiteCode))"; 
        SQLQuery query = session.createSQLQuery(sql);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("defaultSiteCode", defaultSiteCode);
        query.executeUpdate();
    }
    
    public GHostVendorProcess getGHostVendorProcess(String supplierNumber, String processCode, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GHostVendorProcess.class);
        cr.add(Restrictions.eq("VNumber", supplierNumber));
        cr.add(Restrictions.eq("processCode", processCode));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        GHostVendorProcess result = (GHostVendorProcess) cr.uniqueResult();
        return result;
    }
    
    public Boolean updateGHostVendorProcess(GHostVendorProcess gHostVendorProcess){
        Transaction tx = null;
        ZNextId zNextIdGHostVendorProcess = null;
        if(gHostVendorProcess.getTransId()== 0){
            zNextIdGHostVendorProcess = getNext("G_HOST_VENDOR_PROCESS", gHostVendorProcess.getBusinessUnit(), "TRANS_ID");   
            gHostVendorProcess.setTransId(zNextIdGHostVendorProcess.getNextId());
        }
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(gHostVendorProcess); 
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
