// LINT_TAG 82ADE12F333121B00DFDFDBBA53F2D715EAF800BC07EE5083537E5B847E7D53
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.GBusinessUnitExt;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.sql.Blob;
import java.sql.SQLException;
import java.util.Date;

/**
 *
 * @author lgh
 */
public class BusinessUnitDTO{
     private long GBusinessUnitPk;
     private String businessUnit;
     private long businessUnitRev;
     private String businessUnitDesc;
     private String administrator;
     private String revisedBy;
     @JsonSerialize(using= UTCDateSerializer.class)
     @JsonDeserialize(using= UTCDateDeserializer.class)
     private Date dateRevised;
     private String businessName;
     private String businessAdd1;
     private String businessAdd2;
     private String businessAdd3;
     private String interfaceType;
     private String interfaceDateFmt;
     private String mrpVersion;
     private String modSupStatChng;
     private String useEmailForNc;
     private String useEmailForCa;
     private String attachmentInsert;
     private String attachmentLink;
     private String attachmentRemove;
     private String attachmentWeb;
     private String printCsvLblFile;
     private String activateProjAccs;
     private Long sigNumOfPrjCh;
     private String inclNullProjects;
     private String webHelpRootDir;
     private String businessHelpFile;
     private String RStatus;
     private String secInterfaceType;
     private String forceFromHost;
     private String useSkillLevelReq;
     private String insertTagStart;
     private String insertTagEnd;
     private String updateTagStart;
     private String updateTagEnd;
     private String useEmailForCh;
     private String activateCaAudit;
     private String activateAmAudit;
     private String activateChAudit;
     private String activateNcAudit;
     private String complaintHandlingType;
     private String autoProcessRiDispOut;
     private String updatePartgrpViaSkiplot;
     private String poFrom;
     private String activateTmPm;
     private String buIsMasterBu;
     private String controlInspectionsAtMbu;
     private String allowWoDeactivate;
     private String useEmailForDm;
     private String srCategoryDefault;
     private String issuingAgencyCode;
     private String enterpriseIdentifier;
     private String attachmentDoc;
     private String activateSupplierBySiteCode;
     private String defaultSiteCode;
     private String oraVendorSupplierOnly;
     private String oraPurchaseSupplierOnly;
     private String oraDeleteSupplier;
     private String attachmentScan;
     private String proprietaryAttachments;
     private String autoProcessRiCertClose;
     private String autoProcessRiSkipClose;
     private String autoProcessRiSrcClose;
     private String securityGroupDefault;
     private String activateSprAudit;
     private String useEmailForSpr;
     private String autoProcessRiWarehouse;
     private String reasonCdScrap;
     private String reasonCdReject;
     private String reasonCdDestroy;
     private String activateOutboundPoRouting;
     private String activateClassKLevelQa;
     private long dfltItemMasterDefectLimit;
     private String attachmentObtainTemplate;
     private String allowAttachLinkTemplate;
     private byte[] reportHeaderImage;
     private String reportImageFilename;
     private String printReportImage;
     private String generateUidSnAssign;
     private String uidDelimiter;
     private String ipTypeCodeDefault;
     private String prvntWoCloseOpenIp;
     private String prvntWoCloseOpenNc;
     private String prvntWoCloseMissingConfig;
     private String prvntWoCloseIncompConfig;
     private String prvntWoCloseDeviceConfig;
     private String prvntWoCloseRoutedQty;
     private String activateExcessiveRework;
     private String activateExcessiveDelidding;
     private long dfltItemMasterReworkLimit;
     private long dfltItemMasterDelidLimit;
     private String allowAdhocMeasurements;
     private String includeChildSuppliers;
     private String autoProcessRiCertNotPnF;
     private String loadBuyerCodeFromReceiver;
     private String allowEditRouteFromHost;
     private String allowSearchComments;
     private String allowSearchAttachments;
     private String activateOutSnAssignments;
     private String usePrvntWoDfltInInt;
     private String parentBu;
     private String allowReleasedFlag;
     private String activateOutboundTestInsp;
     private Long startingAssetNumber;
     private Long endingAssetNumber;
     private String activateSkillLevelWoClose;
     private String skillLevelWoClose;
     private String genUidOnlyUidTraceParts;
     private String allowMslLevel;
     private String autoLoadWorkOrderRoutings;
     private String activateOutboundNc;
     private String adminEmailLoginid;
     private String autoProcessSkipTraceable;
     private String useOrgForCriteria;
     private String autoProcessCheckItemTrace;
     private String clearDatesOnChkinoutModify;
     private String chkoutLoginPrmpt;
     private String forceDefectCodeBySecgroup;
     private String showSfeClocks;
     private String autoProcessSupplierApproved;
     private String activateArchiveData;
     private String useCode39Extended;
     private String uidOutputDirectory;
     private String contractTypeValidate;
     private String serialLotAssignmentAt;
     private String activateOutboundIpInspect;
     private String activateOutboundMfg;
     private String autoCreateConfiguration;
     private String activateTimeCharging;
     private String costpointDisposition;
     private String activateSnSpecialChars;
     private String specialCharacters;
     private String includeHomescreenImage;
     private long homescreenCommentsMtsn;
     private long attachGrpComments;
     private String activateOutboundWoComp;
     private String ipTransType;
     private String ncTransType;
     private String oraMaterialLotTransaction;
     private String receiverAsLotCode;
     private String referentialTraceability;//Added for issue 31427.    
     private String ipCreateOutboundOnInsert;  //34241/34161
     private String ipCreateOutboundOnComplete;  //34241/34161
     private String ipCreateOutboundOnUpdate;  //34241/34161     
     private String usePickListCreateConfig;
     private String allowMassUpdateItemMaster;
     private String enableWarehouseItemRel;
     private String approvalGroup;
     private String costpointDitPaymentDisp;
     private String activatePurgeData;
     private String oraRiSerialTrans;
     private String sendOnlyCompletedReceiver;
     private String autoCreateLotConfiguration;
     private String workOrderAsLotCode;
     private String useCauseCodePaymentDisp;
     private String materialTransaction;
     private String allowMultiTime;
    private String hostOrganizationAslDefault;
    private String hostOrganizationAslEnabled;
    private String hostOrganizationAslList;
    private String activateWoGroupProcessing;
    private String activateOpWitness;

    private Long escLevelLimit;
    private String escLimitExcContact;

    private String mrpDispositionCode;
    private Long purgeDbRecordsOlderThan;
    private String allowClockMultipleOp;
    private GBusinessUnitExt gBusinessUnitExt;

    // Ext fields - TWJ-2367
    private String timeZoneId;
    private String sendLaborChargingDataExt;
    private String sftUsername;
    private String sftPassword;
    private String sftApiBaseUrl;
    private String sftApiKey;
    private String hostMatConsumption;
    private String sfeActionItemEmailTemplate;
    private String activateAcByProgCode;
    private String enableExternalLink;
    private String agentServer;
    private String sfeClockOnAutoPrompt;
    private String prvntNonHostStepLaborChrg;
    private String enableEmailAgent;
    private String suppHostOrderForWip;
    private String suppHostOrderForCompleted;
    private String createOutboundHostRoutingRecords;
     
     // Non db field for tree list AC
     private String parentId;

    public long getGBusinessUnitPk() {
        return GBusinessUnitPk;
    }

    public void setGBusinessUnitPk(long GBusinessUnitPk) {
        this.GBusinessUnitPk = GBusinessUnitPk;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getBusinessUnitRev() {
        return businessUnitRev;
    }

    public void setBusinessUnitRev(long businessUnitRev) {
        this.businessUnitRev = businessUnitRev;
    }

    public String getBusinessUnitDesc() {
        return businessUnitDesc;
    }

    public void setBusinessUnitDesc(String businessUnitDesc) {
        this.businessUnitDesc = businessUnitDesc;
    }

    public String getAdministrator() {
        return administrator;
    }

    public void setAdministrator(String administrator) {
        this.administrator = administrator;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getBusinessName() {
        return businessName;
    }

    public void setBusinessName(String businessName) {
        this.businessName = businessName;
    }

    public String getBusinessAdd1() {
        return businessAdd1;
    }

    public void setBusinessAdd1(String businessAdd1) {
        this.businessAdd1 = businessAdd1;
    }

    public String getBusinessAdd2() {
        return businessAdd2;
    }

    public void setBusinessAdd2(String businessAdd2) {
        this.businessAdd2 = businessAdd2;
    }

    public String getBusinessAdd3() {
        return businessAdd3;
    }

    public void setBusinessAdd3(String businessAdd3) {
        this.businessAdd3 = businessAdd3;
    }

    public String getInterfaceType() {
        return interfaceType;
    }

    public void setInterfaceType(String interfaceType) {
        this.interfaceType = interfaceType;
    }

    public String getInterfaceDateFmt() {
        return interfaceDateFmt;
    }

    public void setInterfaceDateFmt(String interfaceDateFmt) {
        this.interfaceDateFmt = interfaceDateFmt;
    }

    public String getMrpVersion() {
        return mrpVersion;
    }

    public void setMrpVersion(String mrpVersion) {
        this.mrpVersion = mrpVersion;
    }

    public String getModSupStatChng() {
        return modSupStatChng;
    }

    public void setModSupStatChng(String modSupStatChng) {
        this.modSupStatChng = modSupStatChng;
    }

    public String getUseEmailForNc() {
        return useEmailForNc;
    }

    public void setUseEmailForNc(String useEmailForNc) {
        this.useEmailForNc = useEmailForNc;
    }

    public String getUseEmailForCa() {
        return useEmailForCa;
    }

    public void setUseEmailForCa(String useEmailForCa) {
        this.useEmailForCa = useEmailForCa;
    }

    public String getAttachmentInsert() {
        return attachmentInsert;
    }

    public void setAttachmentInsert(String attachmentInsert) {
        this.attachmentInsert = attachmentInsert;
    }

    public String getAttachmentLink() {
        return attachmentLink;
    }

    public void setAttachmentLink(String attachmentLink) {
        this.attachmentLink = attachmentLink;
    }

    public String getAttachmentRemove() {
        return attachmentRemove;
    }

    public void setAttachmentRemove(String attachmentRemove) {
        this.attachmentRemove = attachmentRemove;
    }

    public String getAttachmentWeb() {
        return attachmentWeb;
    }

    public void setAttachmentWeb(String attachmentWeb) {
        this.attachmentWeb = attachmentWeb;
    }

    public String getPrintCsvLblFile() {
        return printCsvLblFile;
    }

    public void setPrintCsvLblFile(String printCsvLblFile) {
        this.printCsvLblFile = printCsvLblFile;
    }

    public String getActivateProjAccs() {
        return activateProjAccs;
    }

    public void setActivateProjAccs(String activateProjAccs) {
        this.activateProjAccs = activateProjAccs;
    }

    public Long getSigNumOfPrjCh() {
        return sigNumOfPrjCh;
    }

    public void setSigNumOfPrjCh(Long sigNumOfPrjCh) {
        this.sigNumOfPrjCh = sigNumOfPrjCh;
    }

    public String getInclNullProjects() {
        return inclNullProjects;
    }

    public void setInclNullProjects(String inclNullProjects) {
        this.inclNullProjects = inclNullProjects;
    }

    public String getWebHelpRootDir() {
        return webHelpRootDir;
    }

    public void setWebHelpRootDir(String webHelpRootDir) {
        this.webHelpRootDir = webHelpRootDir;
    }

    public String getBusinessHelpFile() {
        return businessHelpFile;
    }

    public void setBusinessHelpFile(String businessHelpFile) {
        this.businessHelpFile = businessHelpFile;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getSecInterfaceType() {
        return secInterfaceType;
    }

    public void setSecInterfaceType(String secInterfaceType) {
        this.secInterfaceType = secInterfaceType;
    }

    public String getForceFromHost() {
        return forceFromHost;
    }

    public void setForceFromHost(String forceFromHost) {
        this.forceFromHost = forceFromHost;
    }

    public String getUseSkillLevelReq() {
        return useSkillLevelReq;
    }

    public void setUseSkillLevelReq(String useSkillLevelReq) {
        this.useSkillLevelReq = useSkillLevelReq;
    }

    public String getInsertTagStart() {
        return insertTagStart;
    }

    public void setInsertTagStart(String insertTagStart) {
        this.insertTagStart = insertTagStart;
    }

    public String getInsertTagEnd() {
        return insertTagEnd;
    }

    public void setInsertTagEnd(String insertTagEnd) {
        this.insertTagEnd = insertTagEnd;
    }

    public String getUpdateTagStart() {
        return updateTagStart;
    }

    public void setUpdateTagStart(String updateTagStart) {
        this.updateTagStart = updateTagStart;
    }

    public String getUpdateTagEnd() {
        return updateTagEnd;
    }

    public void setUpdateTagEnd(String updateTagEnd) {
        this.updateTagEnd = updateTagEnd;
    }

    public String getUseEmailForCh() {
        return useEmailForCh;
    }

    public void setUseEmailForCh(String useEmailForCh) {
        this.useEmailForCh = useEmailForCh;
    }

    public String getActivateCaAudit() {
        return activateCaAudit;
    }

    public void setActivateCaAudit(String activateCaAudit) {
        this.activateCaAudit = activateCaAudit;
    }

    public String getActivateAmAudit() {
        return activateAmAudit;
    }

    public void setActivateAmAudit(String activateAmAudit) {
        this.activateAmAudit = activateAmAudit;
    }

    public String getActivateChAudit() {
        return activateChAudit;
    }

    public void setActivateChAudit(String activateChAudit) {
        this.activateChAudit = activateChAudit;
    }

    public String getActivateNcAudit() {
        return activateNcAudit;
    }

    public void setActivateNcAudit(String activateNcAudit) {
        this.activateNcAudit = activateNcAudit;
    }

    public String getComplaintHandlingType() {
        return complaintHandlingType;
    }

    public void setComplaintHandlingType(String complaintHandlingType) {
        this.complaintHandlingType = complaintHandlingType;
    }

    public String getAutoProcessRiDispOut() {
        return autoProcessRiDispOut;
    }

    public void setAutoProcessRiDispOut(String autoProcessRiDispOut) {
        this.autoProcessRiDispOut = autoProcessRiDispOut;
    }

    public String getUpdatePartgrpViaSkiplot() {
        return updatePartgrpViaSkiplot;
    }

    public void setUpdatePartgrpViaSkiplot(String updatePartgrpViaSkiplot) {
        this.updatePartgrpViaSkiplot = updatePartgrpViaSkiplot;
    }

    public String getPoFrom() {
        return poFrom;
    }

    public void setPoFrom(String poFrom) {
        this.poFrom = poFrom;
    }

    public String getActivateTmPm() {
        return activateTmPm;
    }

    public void setActivateTmPm(String activateTmPm) {
        this.activateTmPm = activateTmPm;
    }

    public String getBuIsMasterBu() {
        return buIsMasterBu;
    }

    public void setBuIsMasterBu(String buIsMasterBu) {
        this.buIsMasterBu = buIsMasterBu;
    }

    public String getControlInspectionsAtMbu() {
        return controlInspectionsAtMbu;
    }

    public void setControlInspectionsAtMbu(String controlInspectionsAtMbu) {
        this.controlInspectionsAtMbu = controlInspectionsAtMbu;
    }

    public String getAllowWoDeactivate() {
        return allowWoDeactivate;
    }

    public void setAllowWoDeactivate(String allowWoDeactivate) {
        this.allowWoDeactivate = allowWoDeactivate;
    }

    public String getUseEmailForDm() {
        return useEmailForDm;
    }

    public void setUseEmailForDm(String useEmailForDm) {
        this.useEmailForDm = useEmailForDm;
    }

    public String getSrCategoryDefault() {
        return srCategoryDefault;
    }

    public void setSrCategoryDefault(String srCategoryDefault) {
        this.srCategoryDefault = srCategoryDefault;
    }

    public String getIssuingAgencyCode() {
        return issuingAgencyCode;
    }

    public void setIssuingAgencyCode(String issuingAgencyCode) {
        this.issuingAgencyCode = issuingAgencyCode;
    }

    public String getEnterpriseIdentifier() {
        return enterpriseIdentifier;
    }

    public void setEnterpriseIdentifier(String enterpriseIdentifier) {
        this.enterpriseIdentifier = enterpriseIdentifier;
    }

    public String getAttachmentDoc() {
        return attachmentDoc;
    }

    public void setAttachmentDoc(String attachmentDoc) {
        this.attachmentDoc = attachmentDoc;
    }

    public String getActivateSupplierBySiteCode() {
        return activateSupplierBySiteCode;
    }

    public void setActivateSupplierBySiteCode(String activateSupplierBySiteCode) {
        this.activateSupplierBySiteCode = activateSupplierBySiteCode;
    }

    public String getDefaultSiteCode() {
        return defaultSiteCode;
    }

    public void setDefaultSiteCode(String defaultSiteCode) {
        this.defaultSiteCode = defaultSiteCode;
    }

    public String getOraVendorSupplierOnly() {
        return oraVendorSupplierOnly;
    }

    public void setOraVendorSupplierOnly(String oraVendorSupplierOnly) {
        this.oraVendorSupplierOnly = oraVendorSupplierOnly;
    }

    public String getOraPurchaseSupplierOnly() {
        return oraPurchaseSupplierOnly;
    }

    public void setOraPurchaseSupplierOnly(String oraPurchaseSupplierOnly) {
        this.oraPurchaseSupplierOnly = oraPurchaseSupplierOnly;
    }

    public String getOraDeleteSupplier() {
        return oraDeleteSupplier;
    }

    public void setOraDeleteSupplier(String oraDeleteSupplier) {
        this.oraDeleteSupplier = oraDeleteSupplier;
    }

    public String getAttachmentScan() {
        return attachmentScan;
    }

    public void setAttachmentScan(String attachmentScan) {
        this.attachmentScan = attachmentScan;
    }

    public String getProprietaryAttachments() {
        return proprietaryAttachments;
    }

    public void setProprietaryAttachments(String proprietaryAttachments) {
        this.proprietaryAttachments = proprietaryAttachments;
    }

    public String getAutoProcessRiCertClose() {
        return autoProcessRiCertClose;
    }

    public void setAutoProcessRiCertClose(String autoProcessRiCertClose) {
        this.autoProcessRiCertClose = autoProcessRiCertClose;
    }

    public String getAutoProcessRiSkipClose() {
        return autoProcessRiSkipClose;
    }

    public void setAutoProcessRiSkipClose(String autoProcessRiSkipClose) {
        this.autoProcessRiSkipClose = autoProcessRiSkipClose;
    }

    public String getAutoProcessRiSrcClose() {
        return autoProcessRiSrcClose;
    }

    public void setAutoProcessRiSrcClose(String autoProcessRiSrcClose) {
        this.autoProcessRiSrcClose = autoProcessRiSrcClose;
    }

    public String getSecurityGroupDefault() {
        return securityGroupDefault;
    }

    public void setSecurityGroupDefault(String securityGroupDefault) {
        this.securityGroupDefault = securityGroupDefault;
    }

    public String getActivateSprAudit() {
        return activateSprAudit;
    }

    public void setActivateSprAudit(String activateSprAudit) {
        this.activateSprAudit = activateSprAudit;
    }

    public String getUseEmailForSpr() {
        return useEmailForSpr;
    }

    public void setUseEmailForSpr(String useEmailForSpr) {
        this.useEmailForSpr = useEmailForSpr;
    }

    public String getAutoProcessRiWarehouse() {
        return autoProcessRiWarehouse;
    }

    public void setAutoProcessRiWarehouse(String autoProcessRiWarehouse) {
        this.autoProcessRiWarehouse = autoProcessRiWarehouse;
    }

    public String getReasonCdScrap() {
        return reasonCdScrap;
    }

    public void setReasonCdScrap(String reasonCdScrap) {
        this.reasonCdScrap = reasonCdScrap;
    }

    public String getReasonCdReject() {
        return reasonCdReject;
    }

    public void setReasonCdReject(String reasonCdReject) {
        this.reasonCdReject = reasonCdReject;
    }

    public String getReasonCdDestroy() {
        return reasonCdDestroy;
    }

    public void setReasonCdDestroy(String reasonCdDestroy) {
        this.reasonCdDestroy = reasonCdDestroy;
    }

    public String getActivateOutboundPoRouting() {
        return activateOutboundPoRouting;
    }

    public void setActivateOutboundPoRouting(String activateOutboundPoRouting) {
        this.activateOutboundPoRouting = activateOutboundPoRouting;
    }

    public String getActivateClassKLevelQa() {
        return activateClassKLevelQa;
    }

    public void setActivateClassKLevelQa(String activateClassKLevelQa) {
        this.activateClassKLevelQa = activateClassKLevelQa;
    }

    public long getDfltItemMasterDefectLimit() {
        return dfltItemMasterDefectLimit;
    }

    public void setDfltItemMasterDefectLimit(long dfltItemMasterDefectLimit) {
        this.dfltItemMasterDefectLimit = dfltItemMasterDefectLimit;
    }

    public String getAttachmentObtainTemplate() {
        return attachmentObtainTemplate;
    }

    public void setAttachmentObtainTemplate(String attachmentObtainTemplate) {
        this.attachmentObtainTemplate = attachmentObtainTemplate;
    }

    public String getAllowAttachLinkTemplate() {
        return allowAttachLinkTemplate;
    }

    public void setAllowAttachLinkTemplate(String allowAttachLinkTemplate) {
        this.allowAttachLinkTemplate = allowAttachLinkTemplate;
    }

    public byte[] getReportHeaderImage() {
        return reportHeaderImage;
    }

    public void setReportHeaderImage(byte[] reportHeaderImage) {
        this.reportHeaderImage = reportHeaderImage;
    }

    /** TODO!!! Should be moved to GBusinessUnit object */
    public void setReportHeaderImageFromBlob(Blob reportHeaderImage) throws SQLException {
        if (reportHeaderImage != null){            
            if (reportHeaderImage.length() == 0 ) {
                this.reportHeaderImage = null;
            } else  {
                this.reportHeaderImage = reportHeaderImage.getBytes(1, (int)reportHeaderImage.length());
            }
        } else {
            this.reportHeaderImage = null;
        }
    }
	
    public String getReportImageFilename() {
        return reportImageFilename;
    }

    public void setReportImageFilename(String reportImageFilename) {
        this.reportImageFilename = reportImageFilename;
    }

    public String getPrintReportImage() {
        return printReportImage;
    }

    public void setPrintReportImage(String printReportImage) {
        this.printReportImage = printReportImage;
    }

    public String getGenerateUidSnAssign() {
        return generateUidSnAssign;
    }

    public void setGenerateUidSnAssign(String generateUidSnAssign) {
        this.generateUidSnAssign = generateUidSnAssign;
    }

    public String getUidDelimiter() {
        return uidDelimiter;
    }

    public void setUidDelimiter(String uidDelimiter) {
        this.uidDelimiter = uidDelimiter;
    }

    public String getIpTypeCodeDefault() {
        return ipTypeCodeDefault;
    }

    public void setIpTypeCodeDefault(String ipTypeCodeDefault) {
        this.ipTypeCodeDefault = ipTypeCodeDefault;
    }

    public String getPrvntWoCloseOpenIp() {
        return prvntWoCloseOpenIp;
    }

    public void setPrvntWoCloseOpenIp(String prvntWoCloseOpenIp) {
        this.prvntWoCloseOpenIp = prvntWoCloseOpenIp;
    }

    public String getPrvntWoCloseOpenNc() {
        return prvntWoCloseOpenNc;
    }

    public void setPrvntWoCloseOpenNc(String prvntWoCloseOpenNc) {
        this.prvntWoCloseOpenNc = prvntWoCloseOpenNc;
    }

    public String getPrvntWoCloseMissingConfig() {
        return prvntWoCloseMissingConfig;
    }

    public void setPrvntWoCloseMissingConfig(String prvntWoCloseMissingConfig) {
        this.prvntWoCloseMissingConfig = prvntWoCloseMissingConfig;
    }

    public String getPrvntWoCloseIncompConfig() {
        return prvntWoCloseIncompConfig;
    }

    public void setPrvntWoCloseIncompConfig(String prvntWoCloseIncompConfig) {
        this.prvntWoCloseIncompConfig = prvntWoCloseIncompConfig;
    }

    public String getPrvntWoCloseDeviceConfig() {
        return prvntWoCloseDeviceConfig;
    }

    public void setPrvntWoCloseDeviceConfig(String prvntWoCloseDeviceConfig) {
        this.prvntWoCloseDeviceConfig = prvntWoCloseDeviceConfig;
    }

    public String getPrvntWoCloseRoutedQty() {
        return prvntWoCloseRoutedQty;
    }

    public void setPrvntWoCloseRoutedQty(String prvntWoCloseRoutedQty) {
        this.prvntWoCloseRoutedQty = prvntWoCloseRoutedQty;
    }

    public String getActivateExcessiveRework() {
        return activateExcessiveRework;
    }

    public void setActivateExcessiveRework(String activateExcessiveRework) {
        this.activateExcessiveRework = activateExcessiveRework;
    }

    public String getActivateExcessiveDelidding() {
        return activateExcessiveDelidding;
    }

    public void setActivateExcessiveDelidding(String activateExcessiveDelidding) {
        this.activateExcessiveDelidding = activateExcessiveDelidding;
    }

    public long getDfltItemMasterReworkLimit() {
        return dfltItemMasterReworkLimit;
    }

    public void setDfltItemMasterReworkLimit(long dfltItemMasterReworkLimit) {
        this.dfltItemMasterReworkLimit = dfltItemMasterReworkLimit;
    }

    public long getDfltItemMasterDelidLimit() {
        return dfltItemMasterDelidLimit;
    }

    public void setDfltItemMasterDelidLimit(long dfltItemMasterDelidLimit) {
        this.dfltItemMasterDelidLimit = dfltItemMasterDelidLimit;
    }

    public String getAllowAdhocMeasurements() {
        return allowAdhocMeasurements;
    }

    public void setAllowAdhocMeasurements(String allowAdhocMeasurements) {
        this.allowAdhocMeasurements = allowAdhocMeasurements;
    }

    public String getIncludeChildSuppliers() {
        return includeChildSuppliers;
    }

    public void setIncludeChildSuppliers(String includeChildSuppliers) {
        this.includeChildSuppliers = includeChildSuppliers;
    }

    public String getAutoProcessRiCertNotPnF() {
        return autoProcessRiCertNotPnF;
    }

    public void setAutoProcessRiCertNotPnF(String autoProcessRiCertNotPnF) {
        this.autoProcessRiCertNotPnF = autoProcessRiCertNotPnF;
    }

    public String getLoadBuyerCodeFromReceiver() {
        return loadBuyerCodeFromReceiver;
    }

    public void setLoadBuyerCodeFromReceiver(String loadBuyerCodeFromReceiver) {
        this.loadBuyerCodeFromReceiver = loadBuyerCodeFromReceiver;
    }

    public String getAllowEditRouteFromHost() {
        return allowEditRouteFromHost;
    }

    public void setAllowEditRouteFromHost(String allowEditRouteFromHost) {
        this.allowEditRouteFromHost = allowEditRouteFromHost;
    }

    public String getAllowSearchComments() {
        return allowSearchComments;
    }

    public void setAllowSearchComments(String allowSearchComments) {
        this.allowSearchComments = allowSearchComments;
    }

    public String getAllowSearchAttachments() {
        return allowSearchAttachments;
    }

    public void setAllowSearchAttachments(String allowSearchAttachments) {
        this.allowSearchAttachments = allowSearchAttachments;
    }

    public String getActivateOutSnAssignments() {
        return activateOutSnAssignments;
    }

    public void setActivateOutSnAssignments(String activateOutSnAssignments) {
        this.activateOutSnAssignments = activateOutSnAssignments;
    }

    public String getUsePrvntWoDfltInInt() {
        return usePrvntWoDfltInInt;
    }

    public void setUsePrvntWoDfltInInt(String usePrvntWoDfltInInt) {
        this.usePrvntWoDfltInInt = usePrvntWoDfltInInt;
    }

    public String getParentBu() {
        return parentBu;
    }

    public void setParentBu(String parentBu) {
        this.parentBu = parentBu;
    }

    public String getAllowReleasedFlag() {
        return allowReleasedFlag;
    }

    public void setAllowReleasedFlag(String allowReleasedFlag) {
        this.allowReleasedFlag = allowReleasedFlag;
    }

    public String getActivateOutboundTestInsp() {
        return activateOutboundTestInsp;
    }

    public void setActivateOutboundTestInsp(String activateOutboundTestInsp) {
        this.activateOutboundTestInsp = activateOutboundTestInsp;
    }

    public Long getStartingAssetNumber() {
        return startingAssetNumber;
    }

    public void setStartingAssetNumber(Long startingAssetNumber) {
        this.startingAssetNumber = startingAssetNumber;
    }

    public Long getEndingAssetNumber() {
        return endingAssetNumber;
    }

    public void setEndingAssetNumber(Long endingAssetNumber) {
        this.endingAssetNumber = endingAssetNumber;
    }

    public String getActivateSkillLevelWoClose() {
        return activateSkillLevelWoClose;
    }

    public void setActivateSkillLevelWoClose(String activateSkillLevelWoClose) {
        this.activateSkillLevelWoClose = activateSkillLevelWoClose;
    }

    public String getSkillLevelWoClose() {
        return skillLevelWoClose;
    }

    public void setSkillLevelWoClose(String skillLevelWoClose) {
        this.skillLevelWoClose = skillLevelWoClose;
    }

    public String getGenUidOnlyUidTraceParts() {
        return genUidOnlyUidTraceParts;
    }

    public void setGenUidOnlyUidTraceParts(String genUidOnlyUidTraceParts) {
        this.genUidOnlyUidTraceParts = genUidOnlyUidTraceParts;
    }

    public String getAllowMslLevel() {
        return allowMslLevel;
    }

    public void setAllowMslLevel(String allowMslLevel) {
        this.allowMslLevel = allowMslLevel;
    }

    public String getAutoLoadWorkOrderRoutings() {
        return autoLoadWorkOrderRoutings;
    }

    public void setAutoLoadWorkOrderRoutings(String autoLoadWorkOrderRoutings) {
        this.autoLoadWorkOrderRoutings = autoLoadWorkOrderRoutings;
    }

    public String getActivateOutboundNc() {
        return activateOutboundNc;
    }

    public void setActivateOutboundNc(String activateOutboundNc) {
        this.activateOutboundNc = activateOutboundNc;
    }

    public String getAdminEmailLoginid() {
        return adminEmailLoginid;
    }

    public void setAdminEmailLoginid(String adminEmailLoginid) {
        this.adminEmailLoginid = adminEmailLoginid;
    }

    public String getAutoProcessSkipTraceable() {
        return autoProcessSkipTraceable;
    }

    public void setAutoProcessSkipTraceable(String autoProcessSkipTraceable) {
        this.autoProcessSkipTraceable = autoProcessSkipTraceable;
    }

    public String getUseOrgForCriteria() {
        return useOrgForCriteria;
    }

    public void setUseOrgForCriteria(String useOrgForCriteria) {
        this.useOrgForCriteria = useOrgForCriteria;
    }

    public String getAutoProcessCheckItemTrace() {
        return autoProcessCheckItemTrace;
    }

    public void setAutoProcessCheckItemTrace(String autoProcessCheckItemTrace) {
        this.autoProcessCheckItemTrace = autoProcessCheckItemTrace;
    }

    public String getClearDatesOnChkinoutModify() {
        return clearDatesOnChkinoutModify;
    }

    public void setClearDatesOnChkinoutModify(String clearDatesOnChkinoutModify) {
        this.clearDatesOnChkinoutModify = clearDatesOnChkinoutModify;
    }

    public String getChkoutLoginPrmpt() {
        return chkoutLoginPrmpt;
    }

    public void setChkoutLoginPrmpt(String chkoutLoginPrmpt) {
        this.chkoutLoginPrmpt = chkoutLoginPrmpt;
    }

    public String getForceDefectCodeBySecgroup() {
        return forceDefectCodeBySecgroup;
    }

    public void setForceDefectCodeBySecgroup(String forceDefectCodeBySecgroup) {
        this.forceDefectCodeBySecgroup = forceDefectCodeBySecgroup;
    }

    public String getShowSfeClocks() {
        return showSfeClocks;
    }

    public void setShowSfeClocks(String showSfeClocks) {
        this.showSfeClocks = showSfeClocks;
    }

    public String getAutoProcessSupplierApproved() {
        return autoProcessSupplierApproved;
    }

    public void setAutoProcessSupplierApproved(String autoProcessSupplierApproved) {
        this.autoProcessSupplierApproved = autoProcessSupplierApproved;
    }

    public String getActivateArchiveData() {
        return activateArchiveData;
    }

    public void setActivateArchiveData(String activateArchiveData) {
        this.activateArchiveData = activateArchiveData;
    }

    public String getUseCode39Extended() {
        return useCode39Extended;
    }

    public void setUseCode39Extended(String useCode39Extended) {
        this.useCode39Extended = useCode39Extended;
    }

    public String getUidOutputDirectory() {
        return uidOutputDirectory;
    }

    public void setUidOutputDirectory(String uidOutputDirectory) {
        this.uidOutputDirectory = uidOutputDirectory;
    }

    public String getContractTypeValidate() {
        return contractTypeValidate;
    }

    public void setContractTypeValidate(String contractTypeValidate) {
        this.contractTypeValidate = contractTypeValidate;
    }

    public String getSerialLotAssignmentAt() {
        return serialLotAssignmentAt;
    }

    public void setSerialLotAssignmentAt(String serialLotAssignmentAt) {
        this.serialLotAssignmentAt = serialLotAssignmentAt;
    }

    public String getActivateOutboundIpInspect() {
        return activateOutboundIpInspect;
    }

    public void setActivateOutboundIpInspect(String activateOutboundIpInspect) {
        this.activateOutboundIpInspect = activateOutboundIpInspect;
    }

    public String getActivateOutboundMfg() {
        return activateOutboundMfg;
    }

    public void setActivateOutboundMfg(String activateOutboundMfg) {
        this.activateOutboundMfg = activateOutboundMfg;
    }

    public String getAutoCreateConfiguration() {
        return autoCreateConfiguration;
    }

    public void setAutoCreateConfiguration(String autoCreateConfiguration) {
        this.autoCreateConfiguration = autoCreateConfiguration;
    }

    public String getActivateTimeCharging() {
        return activateTimeCharging;
    }

    public void setActivateTimeCharging(String activateTimeCharging) {
        this.activateTimeCharging = activateTimeCharging;
    }

    public String getCostpointDisposition() {
        return costpointDisposition;
    }

    public void setCostpointDisposition(String costpointDisposition) {
        this.costpointDisposition = costpointDisposition;
    }

    public String getActivateSnSpecialChars() {
        return activateSnSpecialChars;
    }

    public void setActivateSnSpecialChars(String activateSnSpecialChars) {
        this.activateSnSpecialChars = activateSnSpecialChars;
    }

    public String getSpecialCharacters() {
        return specialCharacters;
    }

    public void setSpecialCharacters(String specialCharacters) {
        this.specialCharacters = specialCharacters;
    }

    public String getIncludeHomescreenImage() {
        return includeHomescreenImage;
    }

    public void setIncludeHomescreenImage(String includeHomescreenImage) {
        this.includeHomescreenImage = includeHomescreenImage;
    }

    public long getHomescreenCommentsMtsn() {
        return homescreenCommentsMtsn;
    }

    public void setHomescreenCommentsMtsn(long homescreenCommentsMtsn) {
        this.homescreenCommentsMtsn = homescreenCommentsMtsn;
    }

    public long getAttachGrpComments() {
        return attachGrpComments;
    }

    public void setAttachGrpComments(long attachGrpComments) {
        this.attachGrpComments = attachGrpComments;
    }

    public String getActivateOutboundWoComp() {
        return activateOutboundWoComp;
    }

    public void setActivateOutboundWoComp(String activateOutboundWoComp) {
        this.activateOutboundWoComp = activateOutboundWoComp;
    }

    public String getIpTransType() {
        return ipTransType;
    }

    public void setIpTransType(String ipTransType) {
        this.ipTransType = ipTransType;
    }

    public String getNcTransType() {
        return ncTransType;
    }

    public void setNcTransType(String ncTransType) {
        this.ncTransType = ncTransType;
    }

    public String getOraMaterialLotTransaction() {
        return oraMaterialLotTransaction;
    }

    public void setOraMaterialLotTransaction(String oraMaterialLotTransaction) {
        this.oraMaterialLotTransaction = oraMaterialLotTransaction;
    }

    public String getReceiverAsLotCode() {
        return receiverAsLotCode;
    }

    public void setReceiverAsLotCode(String receiverAsLotCode) {
        this.receiverAsLotCode = receiverAsLotCode;
    }

    public String getReferentialTraceability() {
        return referentialTraceability;
    }

    public void setReferentialTraceability(String referentialTraceability) {
        this.referentialTraceability = referentialTraceability;
    }

    public String getIpCreateOutboundOnInsert() {
        return ipCreateOutboundOnInsert;
    }

    public void setIpCreateOutboundOnInsert(String ipCreateOutboundOnInsert) {
        this.ipCreateOutboundOnInsert = ipCreateOutboundOnInsert;
    }

    public String getIpCreateOutboundOnComplete() {
        return ipCreateOutboundOnComplete;
    }

    public void setIpCreateOutboundOnComplete(String ipCreateOutboundOnComplete) {
        this.ipCreateOutboundOnComplete = ipCreateOutboundOnComplete;
    }

    public String getIpCreateOutboundOnUpdate() {
        return ipCreateOutboundOnUpdate;
    }

    public void setIpCreateOutboundOnUpdate(String ipCreateOutboundOnUpdate) {
        this.ipCreateOutboundOnUpdate = ipCreateOutboundOnUpdate;
    }  

    public String getUsePickListCreateConfig() {
        return usePickListCreateConfig;
    }

    public void setUsePickListCreateConfig(String usePickListCreateConfig) {
        this.usePickListCreateConfig = usePickListCreateConfig;
    }

    public String getAllowMassUpdateItemMaster() {
        return allowMassUpdateItemMaster;
    }

    public void setAllowMassUpdateItemMaster(String allowMassUpdateItemMaster) {
        this.allowMassUpdateItemMaster = allowMassUpdateItemMaster;
    }

    public String getEnableWarehouseItemRel() {
        return enableWarehouseItemRel;
    }

    public void setEnableWarehouseItemRel(String enableWarehouseItemRel) {
        this.enableWarehouseItemRel = enableWarehouseItemRel;
    }

    public String getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        this.approvalGroup = approvalGroup;
    }

    public String getCostpointDitPaymentDisp() {
        return costpointDitPaymentDisp;
    }

    public void setCostpointDitPaymentDisp(String costpointDitPaymentDisp) {
        this.costpointDitPaymentDisp = costpointDitPaymentDisp;
    }

    public String getActivatePurgeData() {
        return activatePurgeData;
    }

    public void setActivatePurgeData(String activatePurgeData) {
        this.activatePurgeData = activatePurgeData;
    }

    public String getOraRiSerialTrans() {
        return oraRiSerialTrans;
    }

    public void setOraRiSerialTrans(String oraRiSerialTrans) {
        this.oraRiSerialTrans = oraRiSerialTrans;
    }

    public String getSendOnlyCompletedReceiver() {
        return sendOnlyCompletedReceiver;
    }

    public void setSendOnlyCompletedReceiver(String sendOnlyCompletedReceiver) {
        this.sendOnlyCompletedReceiver = sendOnlyCompletedReceiver;
    }

    public String getAutoCreateLotConfiguration() {
        return autoCreateLotConfiguration;
    }

    public void setAutoCreateLotConfiguration(String autoCreateLotConfiguration) {
        this.autoCreateLotConfiguration = autoCreateLotConfiguration;
    }
    
    public String getParentId() {
        return parentId;
    }

    public void setParentId(String parentId) {
        this.parentId = parentId;
    }

    public String getWorkOrderAsLotCode() {
        return workOrderAsLotCode;
    }

    public void setWorkOrderAsLotCode(String workOrderAsLotCode) {
        this.workOrderAsLotCode = workOrderAsLotCode;
    }

    public String getUseCauseCodePaymentDisp() {
        return useCauseCodePaymentDisp;
    }

    public void setUseCauseCodePaymentDisp(String useCauseCodePaymentDisp) {
        this.useCauseCodePaymentDisp = useCauseCodePaymentDisp;
    }

    public String getMaterialTransaction() {
        return materialTransaction;
    }

    public void setMaterialTransaction(String materialTransaction) {
        this.materialTransaction = materialTransaction;
    }

    public String getAllowMultiTime() {
        return allowMultiTime;
    }

    public void setAllowMultiTime(String allowMultiTime) {
        this.allowMultiTime = allowMultiTime;
    }

    public String getHostOrganizationAslDefault() {
        return hostOrganizationAslDefault;
    }

    public void setHostOrganizationAslDefault(String hostOrganizationAslDefault) {
        this.hostOrganizationAslDefault = hostOrganizationAslDefault;
    }

    public String getHostOrganizationAslEnabled() {
        return hostOrganizationAslEnabled;
    }

    public void setHostOrganizationAslEnabled(String hostOrganizationAslEnabled) {
        this.hostOrganizationAslEnabled = hostOrganizationAslEnabled;
    }

    public String getHostOrganizationAslList() {
        return hostOrganizationAslList;
    }

    public void setHostOrganizationAslList(String hostOrganizationAslList) {
        this.hostOrganizationAslList = hostOrganizationAslList;
    }



    public String getActivateWoGroupProcessing() {
        return activateWoGroupProcessing;
    }

    public void setActivateWoGroupProcessing(String activateWoGroupProcessing) {
        this.activateWoGroupProcessing = activateWoGroupProcessing;
    }

    public String getActivateOpWitness() {
        return activateOpWitness;
    }

    public void setActivateOpWitness(String activateOpWitness) {
        this.activateOpWitness = activateOpWitness;
    }

    public Long getEscLevelLimit() {
        return escLevelLimit;
    }

    public void setEscLevelLimit(Long escLevelLimit) {
        this.escLevelLimit = escLevelLimit;
    }

    public String getEscLimitExcContact() {
        return escLimitExcContact;
    }

    public void setEscLimitExcContact(String escLimitExcContact) {
        this.escLimitExcContact = escLimitExcContact;
    }

    public String getMrpDispositionCode() {
        return mrpDispositionCode;
    }

    public void setMrpDispositionCode(String mrpDispositionCode) {
        this.mrpDispositionCode = mrpDispositionCode;
    }

    public Long getPurgeDbRecordsOlderThan() {
        return purgeDbRecordsOlderThan;
    }

    public void setPurgeDbRecordsOlderThan(Long purgeDbRecordsOlderThan) {
        this.purgeDbRecordsOlderThan = purgeDbRecordsOlderThan;
    }

    public String getAllowClockMultipleOp() {
        return allowClockMultipleOp;
    }

    public void setAllowClockMultipleOp(String allowClockMultipleOp) {
        this.allowClockMultipleOp = allowClockMultipleOp;
    }

    public GBusinessUnitExt getgBusinessUnitExt() {
        return gBusinessUnitExt;
    }

    public void setgBusinessUnitExt(GBusinessUnitExt gBusinessUnitExt) {
        this.gBusinessUnitExt = gBusinessUnitExt;
    }

    public String getTimeZoneId() {
        return timeZoneId;
    }

    public void setTimeZoneId(String timeZoneId) {
        this.timeZoneId = timeZoneId;
    }

    public String getSendLaborChargingDataExt() {
        return sendLaborChargingDataExt;
    }

    public void setSendLaborChargingDataExt(String sendLaborChargingDataExt) {
        this.sendLaborChargingDataExt = sendLaborChargingDataExt;
    }

    public String getSftUsername() {
        return sftUsername;
    }

    public void setSftUsername(String sftUsername) {
        this.sftUsername = sftUsername;
    }

    public String getSftPassword() {
        return sftPassword;
    }

    public void setSftPassword(String sftPassword) {
        this.sftPassword = sftPassword;
    }

    public String getSftApiBaseUrl() {
        return sftApiBaseUrl;
    }

    public void setSftApiBaseUrl(String sftApiBaseUrl) {
        this.sftApiBaseUrl = sftApiBaseUrl;
    }

    public String getSftApiKey() {
        return sftApiKey;
    }

    public void setSftApiKey(String sftApiKey) {
        this.sftApiKey = sftApiKey;
    }

    public String getHostMatConsumption() {
        return hostMatConsumption;
    }

    public void setHostMatConsumption(String hostMatConsumption) {
        this.hostMatConsumption = hostMatConsumption;
    }

    public String getSfeActionItemEmailTemplate() {
        return sfeActionItemEmailTemplate;
    }

    public void setSfeActionItemEmailTemplate(String sfeActionItemEmailTemplate) {
        this.sfeActionItemEmailTemplate = sfeActionItemEmailTemplate;
    }

    public String getActivateAcByProgCode() {
        return activateAcByProgCode;
    }

    public void setActivateAcByProgCode(String activateAcByProgCode) {
        this.activateAcByProgCode = activateAcByProgCode;
    }

    public String getEnableExternalLink() {
        return enableExternalLink;
    }

    public void setEnableExternalLink(String enableExternalLink) {
        this.enableExternalLink = enableExternalLink;
    }

    public String getAgentServer() {
        return agentServer;
    }

    public void setAgentServer(String agentServer) {
        this.agentServer = agentServer;
    }

    public String getSfeClockOnAutoPrompt() {
        return sfeClockOnAutoPrompt;
    }

    public void setSfeClockOnAutoPrompt(String sfeClockOnAutoPrompt) {
        this.sfeClockOnAutoPrompt = sfeClockOnAutoPrompt;
    }

    public String getPrvntNonHostStepLaborChrg() {
        return prvntNonHostStepLaborChrg;
    }

    public void setPrvntNonHostStepLaborChrg(String prvntNonHostStepLaborChrg) {
        this.prvntNonHostStepLaborChrg = prvntNonHostStepLaborChrg;
    }

    public String getEnableEmailAgent() {
        return enableEmailAgent;
    }

    public void setEnableEmailAgent(String enableEmailAgent) {
        this.enableEmailAgent = enableEmailAgent;
    }

    public String getSuppHostOrderForWip() {
        return suppHostOrderForWip;
    }

    public void setSuppHostOrderForWip(String suppHostOrderForWip) {
        this.suppHostOrderForWip = suppHostOrderForWip;
    }

    public String getSuppHostOrderForCompleted() {
        return suppHostOrderForCompleted;
    }

    public void setSuppHostOrderForCompleted(String suppHostOrderForCompleted) {
        this.suppHostOrderForCompleted = suppHostOrderForCompleted;
    }

    public String getCreateOutboundHostRoutingRecords() {
        return createOutboundHostRoutingRecords;
    }

    public void setCreateOutboundHostRoutingRecords(String createOutboundHostRoutingRecords) {
        this.createOutboundHostRoutingRecords = createOutboundHostRoutingRecords;
    }

    @Override
    public String toString() {
        return "BusinessUnitDTO{" + "GBusinessUnitPk=" + GBusinessUnitPk + ", businessUnit=" + businessUnit + ", businessUnitRev=" + businessUnitRev + ", businessUnitDesc=" + businessUnitDesc + ", administrator=" + administrator + ", revisedBy=" + revisedBy + ", dateRevised=" + dateRevised + ", businessName=" + businessName + ", businessAdd1=" + businessAdd1 + ", businessAdd2=" + businessAdd2 + ", businessAdd3=" + businessAdd3 + ", interfaceType=" + interfaceType + ", interfaceDateFmt=" + interfaceDateFmt + ", mrpVersion=" + mrpVersion + ", modSupStatChng=" + modSupStatChng + ", useEmailForNc=" + useEmailForNc + ", useEmailForCa=" + useEmailForCa + ", attachmentInsert=" + attachmentInsert + ", attachmentLink=" + attachmentLink + ", attachmentRemove=" + attachmentRemove + ", attachmentWeb=" + attachmentWeb + ", printCsvLblFile=" + printCsvLblFile + ", activateProjAccs=" + activateProjAccs + ", sigNumOfPrjCh=" + sigNumOfPrjCh + ", inclNullProjects=" + inclNullProjects + ", webHelpRootDir=" + webHelpRootDir + ", businessHelpFile=" + businessHelpFile + ", RStatus=" + RStatus + ", secInterfaceType=" + secInterfaceType + ", forceFromHost=" + forceFromHost + ", useSkillLevelReq=" + useSkillLevelReq + ", insertTagStart=" + insertTagStart + ", insertTagEnd=" + insertTagEnd + ", updateTagStart=" + updateTagStart + ", updateTagEnd=" + updateTagEnd + ", useEmailForCh=" + useEmailForCh + ", activateCaAudit=" + activateCaAudit + ", activateAmAudit=" + activateAmAudit + ", activateChAudit=" + activateChAudit + ", activateNcAudit=" + activateNcAudit + ", complaintHandlingType=" + complaintHandlingType + ", autoProcessRiDispOut=" + autoProcessRiDispOut + ", updatePartgrpViaSkiplot=" + updatePartgrpViaSkiplot + ", poFrom=" + poFrom + ", activateTmPm=" + activateTmPm + ", buIsMasterBu=" + buIsMasterBu + ", controlInspectionsAtMbu=" + controlInspectionsAtMbu + ", allowWoDeactivate=" + allowWoDeactivate + ", useEmailForDm=" + useEmailForDm + ", srCategoryDefault=" + srCategoryDefault + ", issuingAgencyCode=" + issuingAgencyCode + ", enterpriseIdentifier=" + enterpriseIdentifier + ", attachmentDoc=" + attachmentDoc + ", activateSupplierBySiteCode=" + activateSupplierBySiteCode + ", defaultSiteCode=" + defaultSiteCode + ", oraVendorSupplierOnly=" + oraVendorSupplierOnly + ", oraPurchaseSupplierOnly=" + oraPurchaseSupplierOnly + ", oraDeleteSupplier=" + oraDeleteSupplier + ", attachmentScan=" + attachmentScan + ", proprietaryAttachments=" + proprietaryAttachments + ", autoProcessRiCertClose=" + autoProcessRiCertClose + ", autoProcessRiSkipClose=" + autoProcessRiSkipClose + ", autoProcessRiSrcClose=" + autoProcessRiSrcClose + ", securityGroupDefault=" + securityGroupDefault + ", activateSprAudit=" + activateSprAudit + ", useEmailForSpr=" + useEmailForSpr + ", autoProcessRiWarehouse=" + autoProcessRiWarehouse + ", reasonCdScrap=" + reasonCdScrap + ", reasonCdReject=" + reasonCdReject + ", reasonCdDestroy=" + reasonCdDestroy + ", activateOutboundPoRouting=" + activateOutboundPoRouting + ", activateClassKLevelQa=" + activateClassKLevelQa + ", dfltItemMasterDefectLimit=" + dfltItemMasterDefectLimit + ", attachmentObtainTemplate=" + attachmentObtainTemplate + ", allowAttachLinkTemplate=" + allowAttachLinkTemplate + ", reportHeaderImage=" + reportHeaderImage + ", reportImageFilename=" + reportImageFilename + ", printReportImage=" + printReportImage + ", generateUidSnAssign=" + generateUidSnAssign + ", uidDelimiter=" + uidDelimiter + ", ipTypeCodeDefault=" + ipTypeCodeDefault + ", prvntWoCloseOpenIp=" + prvntWoCloseOpenIp + ", prvntWoCloseOpenNc=" + prvntWoCloseOpenNc + ", prvntWoCloseMissingConfig=" + prvntWoCloseMissingConfig + ", prvntWoCloseIncompConfig=" + prvntWoCloseIncompConfig + ", prvntWoCloseDeviceConfig=" + prvntWoCloseDeviceConfig + ", prvntWoCloseRoutedQty=" + prvntWoCloseRoutedQty + ", activateExcessiveRework=" + activateExcessiveRework + ", activateExcessiveDelidding=" + activateExcessiveDelidding + ", dfltItemMasterReworkLimit=" + dfltItemMasterReworkLimit + ", dfltItemMasterDelidLimit=" + dfltItemMasterDelidLimit + ", allowAdhocMeasurements=" + allowAdhocMeasurements + ", includeChildSuppliers=" + includeChildSuppliers + ", autoProcessRiCertNotPnF=" + autoProcessRiCertNotPnF + ", loadBuyerCodeFromReceiver=" + loadBuyerCodeFromReceiver + ", allowEditRouteFromHost=" + allowEditRouteFromHost + ", allowSearchComments=" + allowSearchComments + ", allowSearchAttachments=" + allowSearchAttachments + ", activateOutSnAssignments=" + activateOutSnAssignments + ", usePrvntWoDfltInInt=" + usePrvntWoDfltInInt + ", parentBu=" + parentBu + ", allowReleasedFlag=" + allowReleasedFlag + ", activateOutboundTestInsp=" + activateOutboundTestInsp + ", startingAssetNumber=" + startingAssetNumber + ", endingAssetNumber=" + endingAssetNumber + ", activateSkillLevelWoClose=" + activateSkillLevelWoClose + ", skillLevelWoClose=" + skillLevelWoClose + ", genUidOnlyUidTraceParts=" + genUidOnlyUidTraceParts + ", allowMslLevel=" + allowMslLevel + ", autoLoadWorkOrderRoutings=" + autoLoadWorkOrderRoutings + ", activateOutboundNc=" + activateOutboundNc + ", adminEmailLoginid=" + adminEmailLoginid + ", autoProcessSkipTraceable=" + autoProcessSkipTraceable + ", useOrgForCriteria=" + useOrgForCriteria + ", autoProcessCheckItemTrace=" + autoProcessCheckItemTrace + ", clearDatesOnChkinoutModify=" + clearDatesOnChkinoutModify + ", chkoutLoginPrmpt=" + chkoutLoginPrmpt + ", forceDefectCodeBySecgroup=" + forceDefectCodeBySecgroup + ", showSfeClocks=" + showSfeClocks + ", autoProcessSupplierApproved=" + autoProcessSupplierApproved + ", activateArchiveData=" + activateArchiveData + ", useCode39Extended=" + useCode39Extended + ", uidOutputDirectory=" + uidOutputDirectory + ", contractTypeValidate=" + contractTypeValidate + ", serialLotAssignmentAt=" + serialLotAssignmentAt + ", activateOutboundIpInspect=" + activateOutboundIpInspect + ", activateOutboundMfg=" + activateOutboundMfg + ", autoCreateConfiguration=" + autoCreateConfiguration + ", activateTimeCharging=" + activateTimeCharging + ", costpointDisposition=" + costpointDisposition + ", activateSnSpecialChars=" + activateSnSpecialChars + ", specialCharacters=" + specialCharacters + ", includeHomescreenImage=" + includeHomescreenImage + ", homescreenCommentsMtsn=" + homescreenCommentsMtsn + ", attachGrpComments=" + attachGrpComments + ", activateOutboundWoComp=" + activateOutboundWoComp + ", ipTransType=" + ipTransType + ", ncTransType=" + ncTransType + ", oraMaterialLotTransaction=" + oraMaterialLotTransaction + ", receiverAsLotCode=" + receiverAsLotCode + ", referentialTraceability=" + referentialTraceability + ", ipCreateOutboundOnInsert=" + ipCreateOutboundOnInsert + ", ipCreateOutboundOnComplete=" + ipCreateOutboundOnComplete + ", ipCreateOutboundOnUpdate=" + ipCreateOutboundOnUpdate + ", usePickListCreateConfig=" + usePickListCreateConfig + ", allowMassUpdateItemMaster=" + allowMassUpdateItemMaster + ", enableWarehouseItemRel=" + enableWarehouseItemRel + ", approvalGroup=" + approvalGroup + ", costpointDitPaymentDisp=" + costpointDitPaymentDisp + ", activatePurgeData=" + activatePurgeData + ", oraRiSerialTrans=" + oraRiSerialTrans + ", sendOnlyCompletedReceiver=" + sendOnlyCompletedReceiver + ", autoCreateLotConfiguration=" + autoCreateLotConfiguration + ", parentId=" + parentId + ", workOrderAsLotCode=" + workOrderAsLotCode + ", purgeDbRecordsOlderThan=" + purgeDbRecordsOlderThan +'}';
    }
}
