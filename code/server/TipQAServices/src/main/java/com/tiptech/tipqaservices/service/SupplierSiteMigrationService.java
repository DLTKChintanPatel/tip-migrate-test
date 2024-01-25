// LINT_TAG FB5B941AB311DACE58546F757DDA3E67164B8845CCAA7DAF687C33AD6F61FA22
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GDmVendorRelDAO;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.GVendorReportSetupDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSitesDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSurveyDAO;
import com.tiptech.tipqadatamodel.dao.QicRanksDAO;
import com.tiptech.tipqadatamodel.dao.SrCommodityStatusDAO;
import com.tiptech.tipqadatamodel.dao.SrPartNumberStatusDAO;
import com.tiptech.tipqadatamodel.dao.SupplierMasterDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPartCertificationsDAO;
import com.tiptech.tipqadatamodel.dao.SupplierProcessCapabilityDAO;
import com.tiptech.tipqadatamodel.dao.SupplierRecoveryDAO;
import com.tiptech.tipqadatamodel.dao.SupplierStatusCodesDAO;
import com.tiptech.tipqadatamodel.domain.CaSuprecPopDetail;
import com.tiptech.tipqadatamodel.domain.GDmVendorRel;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.domain.SrCommodityStatus;
import com.tiptech.tipqadatamodel.domain.SrPCodes;
import com.tiptech.tipqadatamodel.domain.SrPartNumberStatus;
import com.tiptech.tipqadatamodel.domain.SrPnCert;
import com.tiptech.tipqadatamodel.domain.SrQicRanks;
import com.tiptech.tipqadatamodel.domain.SrStatChange;
import com.tiptech.tipqadatamodel.dto.SupplierSiteDataMigrationDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

/**
 *
 * @author mob
 */
@Service(value = "SupplierSiteMigrationService")
@Scope("singleton")
public class SupplierSiteMigrationService {

    final static Logger logger = LogManager.getLogger(SupplierSiteMigrationService.class);  

    @Autowired
    SupplierMasterDAO supplierMasterDAO;
    
    @Autowired
    private GVendorSitesDAO gVendorSitesDAO;
    
    @Autowired
    private SupplierPartCertificationsDAO supplierPartCertificationsDAO;

    @Autowired
    private SupplierProcessCapabilityDAO supplierProcessCapabilityDAO;
    
    @Autowired
    private SupplierStatusCodesDAO supplierStatusCodesDAO;
    
    @Autowired
    private GVendorSurveyDAO gVendorSurveyDAO;
        
    @Autowired
    private GVendorReportSetupDAO gVendorReportSetupDAO;
    
    @Autowired
    private SrCommodityStatusDAO srCommodityStatusDAO;
    
    @Autowired
    private SrPartNumberStatusDAO srPartNumberStatusDAO;
    
    @Autowired
    private QicRanksDAO qicRanksDAO;
    
    @Autowired
    private GDmVendorRelDAO gDmVendorRelDAO;
    
    @Autowired
    private SupplierRecoveryDAO supplierRecoveryDAO;

    @Autowired
    private GVendorDAO gVendorDAO;
        
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private UserInfo userInfo;

    /**
     *
     * for each vendor (BU, R_STATUS=A) {
     *   for each vendor non-default site (VENDOR, SC != default, BU, R_STATUS = A) {
     *      sc = get site code
     *      migratePnCerts*
     *      migrateProcessCodes*
     *      migrateStatChange
     *      migrateSurvey
     *      migrateReportSetup
     *      migrateCommodityStatus?
     *      migratePnStatus?
     *      migrateQicRanks?
     *      migrateDmVendorRels
     *      migrateSupplierRecovery
     *  }
     * }
     *  
     *  e.g.for migratePnCerts*
     *     for each default site pn-cert (VENDOR, SC = default, BU),
     *         get pn = PART_NUMBER
     *         if non-default site pn-cert not already exists (PART_NUMBER = pn, VENDOR, SC = sc, BU),
     *             insert pn-cert with VENDOR, sc, .....
     * 
     * e.g. for migrateProcessCodes*
     *     for each default site pCode (VENDOR, SC = default, BU, R_STATUS = A),
     *         get pc = PROCESS_CODE
     *         if non-default site pCode not already exists (PROCESS_CODE = pc, VENDOR, SC = sc, BU, R_STATUS = A),
     *             insert pCode with VENDOR, sc, .....
     * 
     * finally remove records with default site code for each child tables
     * 
     */
    public boolean migrateSupplierSiteData(Session session, String businessUnit) {
        
        boolean response = false; 
        String defaultSiteCode = userInfo.getDefaultSiteCode();
        List<GVendor> vendors = supplierMasterDAO.getSuppliers(session, businessUnit);

        for (GVendor vendor : vendors) {
            String vendorNum = vendor.getVNumber();
            String srCategory = vendor.getSrCategory();
            long latestSupplierRevision = gVendorDAO.getMaxSupplierRevision(vendor.getVNumber(), vendor.getBusinessUnit());
            //this will give the list of all non-default sites
            List<GVendorSites> vendorSites = gVendorSitesDAO.getVendorSiteList(vendorNum, businessUnit, "A", "T", defaultSiteCode);
            for (GVendorSites vendorSite : vendorSites) {
                String siteCode = vendorSite.getSiteCode();

                SupplierSiteDataMigrationDTO ssdmDTO = new SupplierSiteDataMigrationDTO();
                
                //pnCerts
                ssdmDTO.setPnCerts(supplierPartCertificationsDAO.getPartCertifications(vendorNum, userInfo.getDefaultSiteCode(), businessUnit, true));
                List<SrPnCert> pnCertsWithSite = supplierPartCertificationsDAO.getPartCertifications(vendorNum, siteCode, businessUnit, true);
                List<String> pnListForCerts = new ArrayList<>();
                pnCertsWithSite.forEach( p -> {
                    pnListForCerts.add(p.getPartNumber());
                });
                ssdmDTO.setPnListForCerts(pnListForCerts);
                
                //processCapabilityCodes
                ssdmDTO.setProcessCapabilityCodes(supplierProcessCapabilityDAO.getProcessCapabilityCodes(vendorNum, defaultSiteCode, businessUnit));
                List<SrPCodes> processCapabilityCodesWithSite = supplierProcessCapabilityDAO.getProcessCapabilityCodes(vendorNum, siteCode, businessUnit);
                List<String> processCodeList = new ArrayList<>();
                processCapabilityCodesWithSite.forEach( p -> {
                    processCodeList.add(p.getProcessCode());
                });
                ssdmDTO.setProcessCodeList(processCodeList);
                
                //statsChange
                ssdmDTO.setStatsChange(supplierStatusCodesDAO.getStatusChanges(vendorNum, defaultSiteCode, businessUnit));
                List<SrStatChange> statsChangeWithSite = supplierStatusCodesDAO.getStatusChanges(vendorNum, siteCode, businessUnit);
                List<Date> cDateList = new ArrayList<>();
                statsChangeWithSite.forEach( p -> {
                    cDateList.add(p.getCDatetime());
                });
                ssdmDTO.setcDateList(cDateList);
                
                //survey
                ssdmDTO.setSurvey(gVendorSurveyDAO.getGVendorSurvey(vendorNum, defaultSiteCode, businessUnit, true, defaultSiteCode));
                ssdmDTO.setSurveyWithSite(gVendorSurveyDAO.getGVendorSurvey(vendorNum, siteCode, businessUnit, true, defaultSiteCode));
                
                //reportSetup
                ssdmDTO.setReportSetup(gVendorReportSetupDAO.getReportSetupRecord(businessUnit, vendorNum, defaultSiteCode, "A", true));
                ssdmDTO.setReportSetupWithSite(gVendorReportSetupDAO.getReportSetupRecord(businessUnit, vendorNum, siteCode, "A", true));
                
                //commodityStatus
                ssdmDTO.setCommodityStatuses(srCommodityStatusDAO.getCommodityStatuses(vendorNum, defaultSiteCode, businessUnit));
                List<SrCommodityStatus> commodityStatusesWithSite = srCommodityStatusDAO.getCommodityStatuses(vendorNum, siteCode, businessUnit);
                List<String> commRefList = new ArrayList<>();
                commodityStatusesWithSite.forEach( p -> {
                    commRefList.add(p.getCommRefNum());
                });
                ssdmDTO.setCommRefList(commRefList);
                
                //pnStatus
                ssdmDTO.setPnStatuses(srPartNumberStatusDAO.getPNStatuses(vendorNum, defaultSiteCode, businessUnit));
                List<SrPartNumberStatus> pnStatusesWithSite = srPartNumberStatusDAO.getPNStatuses(vendorNum, siteCode, businessUnit);
                List<String> pnListForStatuses = new ArrayList<>();
                pnStatusesWithSite.forEach( p -> {
                    pnListForStatuses.add(p.getPartNumber());
                });    
                ssdmDTO.setPnListForStatuses(pnListForStatuses);
                
                //qicRanks
                ssdmDTO.setQicRanks(qicRanksDAO.getSrQICRankList(srCategory, businessUnit, defaultSiteCode, vendorNum));
                List<SrQicRanks> qicRanksWithSite = qicRanksDAO.getSrQICRankList(srCategory, businessUnit, siteCode, vendorNum);
                List<String> qicList = new ArrayList<>();
                qicRanksWithSite.forEach( p -> {
                    qicList.add(p.getQicCode());
                });    
                ssdmDTO.setQicList(qicList);
                
                //dmVendorRel
                ssdmDTO.setDmVendorRels(gDmVendorRelDAO.getGDmVendorRels(vendorNum, defaultSiteCode, businessUnit));
                List<GDmVendorRel> dmVendorRelWithSite = gDmVendorRelDAO.getGDmVendorRels(vendorNum, siteCode, businessUnit);
                List<Long> dmsnList = new ArrayList<>();
                dmVendorRelWithSite.forEach( p -> {
                    dmsnList.add(p.getDmsn());
                });
                ssdmDTO.setDmsnList(dmsnList);
                
                //supplierRecovery
                ssdmDTO.setCaSuprecPopDetails(supplierRecoveryDAO.getCaSuprecPopDetails(vendorNum, defaultSiteCode, businessUnit));
                List<CaSuprecPopDetail> caSuprecPopDetailWithSite = supplierRecoveryDAO.getCaSuprecPopDetails(vendorNum, siteCode, businessUnit);
                List<Long> popIdList = new ArrayList<>();
                caSuprecPopDetailWithSite.forEach( p -> {
                    popIdList.add(p.getPopupId());
                });
                ssdmDTO.setPopupIdList(popIdList);
                
                response = supplierMasterDAO.migrateSupplierSiteData(businessUnit, srCategory, defaultSiteCode, vendorNum, siteCode, ssdmDTO, latestSupplierRevision);
            }
        }

        if (response) {
            response = supplierMasterDAO.deleteDefaultRecords(defaultSiteCode, businessUnit);
        }

        return response;
    }   
    
   public boolean testMigrateSupplierSiteData(String businessUnit) {
       Session session = sessionFactory.openSession();
       boolean response = false; 
       try {
            response = migrateSupplierSiteData(session, businessUnit);
       }
       finally {
           session.close();
       }
       
       return response;
   }
   
}
