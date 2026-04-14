// LINT_TAG B25A0F5DBE2560D8F77089E7AB0092636D42918AE5E9F30F22E98EA871DEC0AE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;
import jakarta.persistence.Basic;
import jakarta.persistence.FetchType;
import jakarta.persistence.Lob;

import java.math.BigDecimal;
import java.sql.Clob;
import java.util.Date;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.clobToString;
import static com.tiptech.tipqadatamodel.util.StringHelper.stringToClob;

public class GSetupDTO extends BaseDTO {

    private long gsetupSn;
    private String menuHeading;
    private String companyId;
    private String companyName;
    private String companyAdd1;
    private String companyAdd2;
    private String companyAdd3;
    private String location;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date revisionDate;
    private String revisedBy;
    private String dbType;
    private String dbUpdateRev;
    private Long numUsers;
    private String usePasswds;
    private String allwUsrChng;
    private Long frcPasswordChg;
    private String allwSingleLogin;
    private long maxRecordCount;
    private String usePwTimeout;
    private int dfltPwValidTime;
    private long lockLoginCount;
    private String denyOverMaxCnt;
    private String loginCursorLoc;
    private String adminLoginId;
    private String restrictAccess;
    private String restrictAccessId;
    private Long maxAttachmentSize;
    private Long commentsMtsn;
    private String commentsText;
    private long attachmentGrp;
    private Byte passwdMinLength;
    private String passwdAllowAlpha;
    private String passwdDiffAlias;
    private Byte passwdNumToRemember;
    private Byte passwdMinAge;
    private Short passwdInactiveNumDays;
    private String inactiveUserLogout;
    private short inactiveUserTime;
    private String inactiveUserNotify;
    private String organizationName;
    private String activateExportControl;
    private Short maxLoginComputers;
    private String overrideSsoForTi;
    private Long clientEnabledModules;
    private String enableExternalTransLogging;
    private List<GSetupModule> clientModuleList;
    private LicenseResponseDTO licenseInfo;
    private String storeAttachmentsToFile;
    private String fileStoragePath;
    private String allowFreeFormDataset;
    private String nonProdMegaColor;
    private String suppressSsoApproval;

    // AI Agent Configuration Fields
    private String aiAgentEndpoint;
    private String aiAgentApiKey;
    private String aiAgentEmbeddingDeployment;
    private String aiAgentEmbeddingModel;
    private Integer aiAgentEmbeddingRequestDelay;
    private String aiAgentCompletionDeployment;
    private String aiAgentCompletionModel;
    private String aiAgentConnectionStatus;

    // New AI Agent UI Configuration Fields
    private String embeddingApiUrl;
    private String embeddingApiKey;
    private String completionApiUrl;
    private String completionApiKey;
    private BigDecimal aiAgentTemperature;
    private Long aiAgentMaxTokens;
    private Long aiAgentEmbeddingRateLimit;
    private String indexingOption;
    private String indexStartDate;
    private String documentTypes;
    private String enablePinAuthOts;
    private Byte pinMinLength;
    private Short pinFrcChange;
    private Byte pinNumToRemember;
    private String enforcePinComplexity;

    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    private Clob dmViewerGridConfig;
    private String dmViewerGridConfigString;

    //For updateRelation only
    private String loginId;
    private boolean isClientEnabledModuleUpdating;
    private boolean isCommentsUpdating;
    private String dbVersionInfo;

    public long getGsetupSn() {
        return gsetupSn;
    }

    public void setGsetupSn(long gsetupSn) {
        this.gsetupSn = gsetupSn;
    }

    public String getMenuHeading() {
        return menuHeading;
    }

    public void setMenuHeading(String menuHeading) {
        this.menuHeading = menuHeading;
    }

    public String getCompanyId() {
        return companyId;
    }

    public void setCompanyId(String companyId) {
        this.companyId = companyId;
    }

    public String getCompanyName() {
        return companyName;
    }

    public void setCompanyName(String companyName) {
        this.companyName = companyName;
    }

    public String getCompanyAdd1() {
        return companyAdd1;
    }

    public void setCompanyAdd1(String companyAdd1) {
        this.companyAdd1 = companyAdd1;
    }

    public String getCompanyAdd2() {
        return companyAdd2;
    }

    public void setCompanyAdd2(String companyAdd2) {
        this.companyAdd2 = companyAdd2;
    }

    public String getCompanyAdd3() {
        return companyAdd3;
    }

    public void setCompanyAdd3(String companyAdd3) {
        this.companyAdd3 = companyAdd3;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public Date getRevisionDate() {
        return revisionDate;
    }

    public void setRevisionDate(Date revisionDate) {
        this.revisionDate = revisionDate;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public String getDbType() {
        return dbType;
    }

    public void setDbType(String dbType) {
        this.dbType = dbType;
    }

    public String getDbUpdateRev() {
        return dbUpdateRev;
    }

    public void setDbUpdateRev(String dbUpdateRev) {
        this.dbUpdateRev = dbUpdateRev;
    }

    public Long getNumUsers() {
        return numUsers;
    }

    public void setNumUsers(Long numUsers) {
        this.numUsers = numUsers;
    }

    public String getUsePasswds() {
        return usePasswds;
    }

    public void setUsePasswds(String usePasswds) {
        this.usePasswds = usePasswds;
    }

    public String getAllwUsrChng() {
        return allwUsrChng;
    }

    public void setAllwUsrChng(String allwUsrChng) {
        this.allwUsrChng = allwUsrChng;
    }

    public Long getFrcPasswordChg() {
        return frcPasswordChg;
    }

    public void setFrcPasswordChg(Long frcPasswordChg) {
        this.frcPasswordChg = frcPasswordChg;
    }

    public String getAllwSingleLogin() {
        return allwSingleLogin;
    }

    public void setAllwSingleLogin(String allwSingleLogin) {
        this.allwSingleLogin = allwSingleLogin;
    }

    public long getMaxRecordCount() {
        return maxRecordCount;
    }

    public void setMaxRecordCount(long maxRecordCount) {
        this.maxRecordCount = maxRecordCount;
    }

    public String getUsePwTimeout() {
        return usePwTimeout;
    }

    public void setUsePwTimeout(String usePwTimeout) {
        this.usePwTimeout = usePwTimeout;
    }

    public int getDfltPwValidTime() {
        return dfltPwValidTime;
    }

    public void setDfltPwValidTime(int dfltPwValidTime) {
        this.dfltPwValidTime = dfltPwValidTime;
    }

    public long getLockLoginCount() {
        return lockLoginCount;
    }

    public void setLockLoginCount(long lockLoginCount) {
        this.lockLoginCount = lockLoginCount;
    }

    public String getDenyOverMaxCnt() {
        return denyOverMaxCnt;
    }

    public void setDenyOverMaxCnt(String denyOverMaxCnt) {
        this.denyOverMaxCnt = denyOverMaxCnt;
    }

    public String getLoginCursorLoc() {
        return loginCursorLoc;
    }

    public void setLoginCursorLoc(String loginCursorLoc) {
        this.loginCursorLoc = loginCursorLoc;
    }

    public String getAdminLoginId() {
        return adminLoginId;
    }

    public void setAdminLoginId(String adminLoginId) {
        this.adminLoginId = adminLoginId;
    }

    public String getRestrictAccess() {
        return restrictAccess;
    }

    public void setRestrictAccess(String restrictAccess) {
        this.restrictAccess = restrictAccess;
    }

    public String getRestrictAccessId() {
        return restrictAccessId;
    }

    public void setRestrictAccessId(String restrictAccessId) {
        this.restrictAccessId = restrictAccessId;
    }

    public Long getMaxAttachmentSize() {
        return maxAttachmentSize;
    }

    public void setMaxAttachmentSize(Long maxAttachmentSize) {
        this.maxAttachmentSize = maxAttachmentSize;
    }

    public Long getCommentsMtsn() {
        return commentsMtsn;
    }

    public void setCommentsMtsn(Long commentsMtsn) {
        this.commentsMtsn = commentsMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public Byte getPasswdMinLength() {
        return passwdMinLength;
    }

    public void setPasswdMinLength(Byte passwdMinLength) {
        this.passwdMinLength = passwdMinLength;
    }

    public String getPasswdAllowAlpha() {
        return passwdAllowAlpha;
    }

    public void setPasswdAllowAlpha(String passwdAllowAlpha) {
        this.passwdAllowAlpha = passwdAllowAlpha;
    }

    public String getPasswdDiffAlias() {
        return passwdDiffAlias;
    }

    public void setPasswdDiffAlias(String passwdDiffAlias) {
        this.passwdDiffAlias = passwdDiffAlias;
    }

    public Byte getPasswdNumToRemember() {
        return passwdNumToRemember;
    }

    public void setPasswdNumToRemember(Byte passwdNumToRemember) {
        this.passwdNumToRemember = passwdNumToRemember;
    }

    public Byte getPasswdMinAge() {
        return passwdMinAge;
    }

    public void setPasswdMinAge(Byte passwdMinAge) {
        this.passwdMinAge = passwdMinAge;
    }

    public Short getPasswdInactiveNumDays() {
        return passwdInactiveNumDays;
    }

    public void setPasswdInactiveNumDays(Short passwdInactiveNumDays) {
        this.passwdInactiveNumDays = passwdInactiveNumDays;
    }

    public String getInactiveUserLogout() {
        return inactiveUserLogout;
    }

    public void setInactiveUserLogout(String inactiveUserLogout) {
        this.inactiveUserLogout = inactiveUserLogout;
    }

    public short getInactiveUserTime() {
        return inactiveUserTime;
    }

    public void setInactiveUserTime(short inactiveUserTime) {
        this.inactiveUserTime = inactiveUserTime;
    }

    public String getInactiveUserNotify() {
        return inactiveUserNotify;
    }

    public void setInactiveUserNotify(String inactiveUserNotify) {
        this.inactiveUserNotify = inactiveUserNotify;
    }

    public String getOrganizationName() {
        return organizationName;
    }

    public void setOrganizationName(String organizationName) {
        this.organizationName = organizationName;
    }

    public String getActivateExportControl() {
        return activateExportControl;
    }

    public void setActivateExportControl(String activateExportControl) {
        this.activateExportControl = activateExportControl;
    }

    public Short getMaxLoginComputers() {
        return maxLoginComputers;
    }

    public void setMaxLoginComputers(Short maxLoginComputers) {
        this.maxLoginComputers = maxLoginComputers;
    }

    public String getOverrideSsoForTi() {
        return overrideSsoForTi;
    }

    public void setOverrideSsoForTi(String overrideSsoForTi) {
        this.overrideSsoForTi = overrideSsoForTi;
    }

    public Long getClientEnabledModules() {
        return clientEnabledModules;
    }

    public void setClientEnabledModules(Long clientEnabledModules) {
        this.clientEnabledModules = clientEnabledModules;
    }

    public String getEnableExternalTransLogging() {
        return enableExternalTransLogging;
    }

    public void setEnableExternalTransLogging(String enableExternalTransLogging) {
        this.enableExternalTransLogging = enableExternalTransLogging;
    }

    public List<GSetupModule> getClientModuleList() {
        return clientModuleList;
    }

    public void setClientModuleList(List<GSetupModule> clientModuleList) {
        this.clientModuleList = clientModuleList;
    }

    public String getCommentsText() {
        return commentsText;
    }

    public void setCommentsText(String commentsText) {
        this.commentsText = commentsText;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public boolean isIsClientEnabledModuleUpdating() {
        return isClientEnabledModuleUpdating();
    }

    public void setIsClientEnabledModuleUpdating(boolean isClientEnabledModuleUpdating) {
        this.setClientEnabledModuleUpdating(isClientEnabledModuleUpdating);
    }

    public boolean isIsCommentsUpdating() {
        return isCommentsUpdating;
    }

    public void setIsCommentsUpdating(boolean commentsUpdating) {
        isCommentsUpdating = commentsUpdating;
    }

    public String getDbVersionInfo() {
        return dbVersionInfo;
    }

    public void setDbVersionInfo(String dbVersionInfo) {
        this.dbVersionInfo = dbVersionInfo;
    }

    public LicenseResponseDTO getLicenseInfo() {
        return licenseInfo;
    }

    public void setLicenseInfo(LicenseResponseDTO licenseInfo) {
        this.licenseInfo = licenseInfo;
    }

    public String getStoreAttachmentsToFile() {
        return storeAttachmentsToFile;
    }

    public void setStoreAttachmentsToFile(String storeAttachmentsToFile) {
        this.storeAttachmentsToFile = storeAttachmentsToFile;
    }

    public String getFileStoragePath() {
        return fileStoragePath;
    }

    public void setFileStoragePath(String fileStoragePath) {
        this.fileStoragePath = fileStoragePath;
    }

    public String getAllowFreeFormDataset() {
        return allowFreeFormDataset;
    }

    public void setAllowFreeFormDataset(String allowFreeFormDataset) {
        this.allowFreeFormDataset = allowFreeFormDataset;
    }

    public String getNonProdMegaColor() {
        return nonProdMegaColor;
    }

    public void setNonProdMegaColor(String nonProdMegaColor) {
        this.nonProdMegaColor = nonProdMegaColor;
    }

    public boolean isClientEnabledModuleUpdating() {
        return isClientEnabledModuleUpdating;
    }

    public void setClientEnabledModuleUpdating(boolean clientEnabledModuleUpdating) {
        isClientEnabledModuleUpdating = clientEnabledModuleUpdating;
    }

    public String getSuppressSsoApproval() {
        return suppressSsoApproval;
    }

    public void setSuppressSsoApproval(String suppressSsoApproval) {
        this.suppressSsoApproval = suppressSsoApproval;
    }

    public Clob getDmViewerGridConfig() {
        return dmViewerGridConfig;
    }

    public void setDmViewerGridConfig(Clob dmViewerGridConfig) throws Exception {
        this.dmViewerGridConfig = dmViewerGridConfig;
        this.dmViewerGridConfigString = clobToString(dmViewerGridConfig);
    }

    public String getDmViewerGridConfigString() {
        return dmViewerGridConfigString;
    }

    public void setDmViewerGridConfigString(String dmViewerGridConfigString) throws Exception {
        this.dmViewerGridConfigString = dmViewerGridConfigString;
        this.dmViewerGridConfig = stringToClob(dmViewerGridConfigString);
    }

    // AI Agent Configuration Getters and Setters
    public String getAiAgentEndpoint() {
        return aiAgentEndpoint;
    }

    public void setAiAgentEndpoint(String aiAgentEndpoint) {
        this.aiAgentEndpoint = aiAgentEndpoint;
    }

    public String getAiAgentApiKey() {
        return aiAgentApiKey;
    }

    public void setAiAgentApiKey(String aiAgentApiKey) {
        this.aiAgentApiKey = aiAgentApiKey;
    }

    public String getAiAgentEmbeddingDeployment() {
        return aiAgentEmbeddingDeployment;
    }

    public void setAiAgentEmbeddingDeployment(String aiAgentEmbeddingDeployment) {
        this.aiAgentEmbeddingDeployment = aiAgentEmbeddingDeployment;
    }

    public String getAiAgentEmbeddingModel() {
        return aiAgentEmbeddingModel;
    }

    public void setAiAgentEmbeddingModel(String aiAgentEmbeddingModel) {
        this.aiAgentEmbeddingModel = aiAgentEmbeddingModel;
    }

    public Integer getAiAgentEmbeddingRequestDelay() {
        return aiAgentEmbeddingRequestDelay;
    }

    public void setAiAgentEmbeddingRequestDelay(Integer aiAgentEmbeddingRequestDelay) {
        this.aiAgentEmbeddingRequestDelay = aiAgentEmbeddingRequestDelay;
    }

    public String getAiAgentCompletionDeployment() {
        return aiAgentCompletionDeployment;
    }

    public void setAiAgentCompletionDeployment(String aiAgentCompletionDeployment) {
        this.aiAgentCompletionDeployment = aiAgentCompletionDeployment;
    }

    public String getAiAgentCompletionModel() {
        return aiAgentCompletionModel;
    }

    public void setAiAgentCompletionModel(String aiAgentCompletionModel) {
        this.aiAgentCompletionModel = aiAgentCompletionModel;
    }

    public String getAiAgentConnectionStatus() {
        return aiAgentConnectionStatus;
    }

    public void setAiAgentConnectionStatus(String aiAgentConnectionStatus) {
        this.aiAgentConnectionStatus = aiAgentConnectionStatus;
    }

    // New AI Agent UI Configuration Getters and Setters
    public String getEmbeddingApiUrl() {
        return embeddingApiUrl;
    }

    public void setEmbeddingApiUrl(String embeddingApiUrl) {
        this.embeddingApiUrl = embeddingApiUrl;
    }

    public String getEmbeddingApiKey() {
        return embeddingApiKey;
    }

    public void setEmbeddingApiKey(String embeddingApiKey) {
        this.embeddingApiKey = embeddingApiKey;
    }

    public String getCompletionApiUrl() {
        return completionApiUrl;
    }

    public void setCompletionApiUrl(String completionApiUrl) {
        this.completionApiUrl = completionApiUrl;
    }

    public String getCompletionApiKey() {
        return completionApiKey;
    }

    public void setCompletionApiKey(String completionApiKey) {
        this.completionApiKey = completionApiKey;
    }

    public BigDecimal getAiAgentTemperature() {
        return aiAgentTemperature;
    }

    public void setAiAgentTemperature(BigDecimal aiAgentTemperature) {
        this.aiAgentTemperature = aiAgentTemperature;
    }

    public Long getAiAgentMaxTokens() {
        return aiAgentMaxTokens;
    }

    public void setAiAgentMaxTokens(Long aiAgentMaxTokens) {
        this.aiAgentMaxTokens = aiAgentMaxTokens;
    }

    public Long getAiAgentEmbeddingRateLimit() {
        return aiAgentEmbeddingRateLimit;
    }

    public void setAiAgentEmbeddingRateLimit(Long aiAgentEmbeddingRateLimit) {
        this.aiAgentEmbeddingRateLimit = aiAgentEmbeddingRateLimit;
    }

    public String getIndexingOption() {
        return indexingOption;
    }

    public void setIndexingOption(String indexingOption) {
        this.indexingOption = indexingOption;
    }

    public String getIndexStartDate() {
        return indexStartDate;
    }

    public void setIndexStartDate(String indexStartDate) {
        this.indexStartDate = indexStartDate;
    }

    public String getDocumentTypes() {
        return documentTypes;
    }

    public void setDocumentTypes(String documentTypes) {
        this.documentTypes = documentTypes;
    }

    public String getEnablePinAuthOts() {
        return enablePinAuthOts;
    }

    public void setEnablePinAuthOts(String enablePinAuthOts) {
        this.enablePinAuthOts = enablePinAuthOts;
    }

    public Byte getPinMinLength() {
        return pinMinLength;
    }

    public void setPinMinLength(Byte pinMinLength) {
        this.pinMinLength = pinMinLength;
    }

    public Short getPinFrcChange() {
        return pinFrcChange;
    }

    public void setPinFrcChange(Short pinFrcChange) {
        this.pinFrcChange = pinFrcChange;
    }

    public Byte getPinNumToRemember() {
        return pinNumToRemember;
    }

    public void setPinNumToRemember(Byte pinNumToRemember) {
        this.pinNumToRemember = pinNumToRemember;
    }

    public String getEnforcePinComplexity() {
        return enforcePinComplexity;
    }

    public void setEnforcePinComplexity(String enforcePinComplexity) {
        this.enforcePinComplexity = enforcePinComplexity;
    }
}
