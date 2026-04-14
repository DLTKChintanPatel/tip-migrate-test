// LINT_TAG 70BC5DE1ED3F06A5F0E381C6DD88B67BE5A38D80542A727BC4B0791117E0223B
package com.tiptech.tipqadatamodel.domain;
// Generated Oct 27, 2015 7:59:27 AM by Hibernate Tools 4.3.1


import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;
import jakarta.persistence.Basic;
import jakarta.persistence.FetchType;
import jakarta.persistence.Lob;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.sql.Clob;
import java.util.Date;

import static com.tiptech.tipqadatamodel.util.StringHelper.clobToString;
import static com.tiptech.tipqadatamodel.util.StringHelper.stringToClob;

@Component(value = "GSetup")
@Scope("singleton")
public class GSetup extends DomainBase {


     private long GSetupPk;
     private long gsetupSn;
     private String menuHeading;
     private String companyId;
     private String companyName;
     private String companyAdd1;
     private String companyAdd2;
     private String companyAdd3;
     private String location;
     @JsonSerialize(using= UTCDateSerializer.class)
     @JsonDeserialize(using= UTCDateDeserializer.class)
     private Date revisionDate;
     private String revisedBy;
     private String dbType;
     private String dbUpdateRev;
     private String serialNum;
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
     private String storeAttachmentsToFile;
     private String fileStoragePath;
     private String allowFreeFormDataset;
     private String suppressSsoApproval;
     private String nonProdMegaColor;
     private String aiAgentEndpoint;
     private String aiAgentApiKey;
     private String aiAgentEmbeddingDeployment;
     private String aiAgentEmbeddingModel;
     private Integer aiAgentEmbeddingRequestDelay;
     private String aiAgentCompletionDeployment;
     private String aiAgentCompletionModel;
     private String aiAgentConnectionStatus;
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
     private Integer delaEnabled;  // DELA enable/disable flag: 1 = enabled, 0 = disabled
    private String enablePinAuthOts;
    private Byte pinMinLength;
    private Short pinFrcChange;
    private Byte pinNumToRemember;
    private String enforcePinComplexity;
    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    private Clob dmViewerGridConfig;

     //nonDb Field
     private String dbVersionInfo;
    private String dmViewerGridConfigString;

    public GSetup() {
        super();
        this.storeAttachmentsToFile = "F";
    }

    public String getSuppressSsoApproval() {
        return suppressSsoApproval;
    }

    public void setSuppressSsoApproval(String suppressSsoApproval) {
        this.suppressSsoApproval = suppressSsoApproval;
    }

    public long getGSetupPk() {
        return this.GSetupPk;
    }
    
    public void setGSetupPk(long GSetupPk) {
        this.GSetupPk = GSetupPk;
    }
    public long getGsetupSn() {
        return this.gsetupSn;
    }
    
    public void setGsetupSn(long gsetupSn) {
        this.gsetupSn = gsetupSn;
    }
    public String getMenuHeading() {
        return this.menuHeading;
    }
    
    public void setMenuHeading(String menuHeading) {
        this.menuHeading = menuHeading;
    }
    public String getCompanyId() {
        return this.companyId;
    }
    
    public void setCompanyId(String companyId) {
        this.companyId = companyId;
    }
    public String getCompanyName() {
        return this.companyName;
    }
    
    public void setCompanyName(String companyName) {
        this.companyName = companyName;
    }
    public String getCompanyAdd1() {
        return this.companyAdd1;
    }
    
    public void setCompanyAdd1(String companyAdd1) {
        this.companyAdd1 = companyAdd1;
    }
    public String getCompanyAdd2() {
        return this.companyAdd2;
    }
    
    public void setCompanyAdd2(String companyAdd2) {
        this.companyAdd2 = companyAdd2;
    }
    public String getCompanyAdd3() {
        return this.companyAdd3;
    }
    
    public void setCompanyAdd3(String companyAdd3) {
        this.companyAdd3 = companyAdd3;
    }
    public String getLocation() {
        return this.location;
    }
    
    public void setLocation(String location) {
        this.location = location;
    }
    public Date getRevisionDate() {
        return this.revisionDate;
    }
    
    public void setRevisionDate(Date revisionDate) {
        this.revisionDate = revisionDate;
    }
    public String getRevisedBy() {
        return this.revisedBy;
    }
    
    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }
    public String getDbType() {
        return this.dbType;
    }
    
    public void setDbType(String dbType) {
        this.dbType = dbType;
    }
    public String getDbUpdateRev() {
        return this.dbUpdateRev;
    }
    
    public void setDbUpdateRev(String dbUpdateRev) {
        this.dbUpdateRev = dbUpdateRev;
    }
    public String getSerialNum() {
        return this.serialNum;
    }
    
    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }
    public Long getNumUsers() {
        return this.numUsers;
    }
    
    public void setNumUsers(Long numUsers) {
        this.numUsers = numUsers;
    }
    public String getUsePasswds() {
        return this.usePasswds;
    }
    
    public void setUsePasswds(String usePasswds) {
        this.usePasswds = usePasswds;
    }
    public String getAllwUsrChng() {
        return this.allwUsrChng;
    }
    
    public void setAllwUsrChng(String allwUsrChng) {
        this.allwUsrChng = allwUsrChng;
    }
    public Long getFrcPasswordChg() {
        return this.frcPasswordChg;
    }
    
    public void setFrcPasswordChg(Long frcPasswordChg) {
        this.frcPasswordChg = frcPasswordChg;
    }
    public String getAllwSingleLogin() {
        return this.allwSingleLogin;
    }
    
    public void setAllwSingleLogin(String allwSingleLogin) {
        this.allwSingleLogin = allwSingleLogin;
    }
    public long getMaxRecordCount() {
        return this.maxRecordCount;
    }
    
    public void setMaxRecordCount(long maxRecordCount) {
        this.maxRecordCount = maxRecordCount;
    }
    public String getUsePwTimeout() {
        return this.usePwTimeout;
    }
    
    public void setUsePwTimeout(String usePwTimeout) {
        this.usePwTimeout = usePwTimeout;
    }
    public int getDfltPwValidTime() {
        return this.dfltPwValidTime;
    }
    
    public void setDfltPwValidTime(int dfltPwValidTime) {
        this.dfltPwValidTime = dfltPwValidTime;
    }
    public long getLockLoginCount() {
        return this.lockLoginCount;
    }
    
    public void setLockLoginCount(long lockLoginCount) {
        this.lockLoginCount = lockLoginCount;
    }
    public String getDenyOverMaxCnt() {
        return this.denyOverMaxCnt;
    }
    
    public void setDenyOverMaxCnt(String denyOverMaxCnt) {
        this.denyOverMaxCnt = denyOverMaxCnt;
    }
    public String getLoginCursorLoc() {
        return this.loginCursorLoc;
    }
    
    public void setLoginCursorLoc(String loginCursorLoc) {
        this.loginCursorLoc = loginCursorLoc;
    }
    public String getAdminLoginId() {
        return this.adminLoginId;
    }
    
    public void setAdminLoginId(String adminLoginId) {
        this.adminLoginId = adminLoginId;
    }
    public String getRestrictAccess() {
        return this.restrictAccess;
    }
    
    public void setRestrictAccess(String restrictAccess) {
        this.restrictAccess = restrictAccess;
    }
    public String getRestrictAccessId() {
        return this.restrictAccessId;
    }
    
    public void setRestrictAccessId(String restrictAccessId) {
        this.restrictAccessId = restrictAccessId;
    }
    public Long getMaxAttachmentSize() {
        return this.maxAttachmentSize;
    }
    
    public void setMaxAttachmentSize(Long maxAttachmentSize) {
        this.maxAttachmentSize = maxAttachmentSize;
    }
    public Long getCommentsMtsn() {
        return this.commentsMtsn;
    }
    
    public void setCommentsMtsn(Long commentsMtsn) {
        this.commentsMtsn = commentsMtsn;
    }
    public long getAttachmentGrp() {
        return this.attachmentGrp;
    }
    
    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }
    public Byte getPasswdMinLength() {
        return this.passwdMinLength;
    }
    
    public void setPasswdMinLength(Byte passwdMinLength) {
        this.passwdMinLength = passwdMinLength;
    }
    public String getPasswdAllowAlpha() {
        return this.passwdAllowAlpha;
    }
    
    public void setPasswdAllowAlpha(String passwdAllowAlpha) {
        this.passwdAllowAlpha = passwdAllowAlpha;
    }
    public String getPasswdDiffAlias() {
        return this.passwdDiffAlias;
    }
    
    public void setPasswdDiffAlias(String passwdDiffAlias) {
        this.passwdDiffAlias = passwdDiffAlias;
    }
    public Byte getPasswdNumToRemember() {
        return this.passwdNumToRemember;
    }
    
    public void setPasswdNumToRemember(Byte passwdNumToRemember) {
        this.passwdNumToRemember = passwdNumToRemember;
    }
    public Byte getPasswdMinAge() {
        return this.passwdMinAge;
    }
    
    public void setPasswdMinAge(Byte passwdMinAge) {
        this.passwdMinAge = passwdMinAge;
    }
    public Short getPasswdInactiveNumDays() {
        return this.passwdInactiveNumDays;
    }
    
    public void setPasswdInactiveNumDays(Short passwdInactiveNumDays) {
        this.passwdInactiveNumDays = passwdInactiveNumDays;
    }
    public String getInactiveUserLogout() {
        return this.inactiveUserLogout;
    }
    
    public void setInactiveUserLogout(String inactiveUserLogout) {
        this.inactiveUserLogout = inactiveUserLogout;
    }
    public short getInactiveUserTime() {
        return this.inactiveUserTime;
    }
    
    public void setInactiveUserTime(short inactiveUserTime) {
        this.inactiveUserTime = inactiveUserTime;
    }
    public String getInactiveUserNotify() {
        return this.inactiveUserNotify;
    }
    
    public void setInactiveUserNotify(String inactiveUserNotify) {
        this.inactiveUserNotify = inactiveUserNotify;
    }
    public String getOrganizationName() {
        return this.organizationName;
    }
    
    public void setOrganizationName(String organizationName) {
        this.organizationName = organizationName;
    }
    public String getActivateExportControl() {
        return this.activateExportControl;
    }
    
    public void setActivateExportControl(String activateExportControl) {
        this.activateExportControl = activateExportControl;
    }
    public Short getMaxLoginComputers() {
        return this.maxLoginComputers;
    }
    
    public void setMaxLoginComputers(Short maxLoginComputers) {
        this.maxLoginComputers = maxLoginComputers;
    }
    public String getOverrideSsoForTi() {
        return this.overrideSsoForTi;
    }
    
    public void setOverrideSsoForTi(String overrideSsoForTi) {
        this.overrideSsoForTi = overrideSsoForTi;
    }
    public Long getClientEnabledModules() {
        return this.clientEnabledModules;
    }
    
    public void setClientEnabledModules(Long clientEnabledModules) {
        this.clientEnabledModules = clientEnabledModules;
    }

    public String getDbVersionInfo() {
        return dbVersionInfo;
    }

    public void setDbVersionInfo(String dbVersionInfo) {
        this.dbVersionInfo = dbVersionInfo;
    }

    public String getEnableExternalTransLogging() {
        return enableExternalTransLogging;
    }

    public void setEnableExternalTransLogging(String enableExternalTransLogging) {
        this.enableExternalTransLogging = enableExternalTransLogging;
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

    @Override
    public String toString() {
        return "GSetup{" + "GSetupPk=" + GSetupPk + ", gsetupSn=" + gsetupSn + ", menuHeading=" + menuHeading + ", companyId=" + companyId + ", companyName=" + companyName + ", companyAdd1=" + companyAdd1 + ", companyAdd2=" + companyAdd2 + ", companyAdd3=" + companyAdd3 + ", location=" + location + ", revisionDate=" + revisionDate + ", revisedBy=" + revisedBy + ", dbType=" + dbType + ", dbUpdateRev=" + dbUpdateRev + ", serialNum=" + serialNum + ", numUsers=" + numUsers + ", usePasswds=" + usePasswds + ", allwUsrChng=" + allwUsrChng + ", frcPasswordChg=" + frcPasswordChg + ", allwSingleLogin=" + allwSingleLogin + ", maxRecordCount=" + maxRecordCount + ", usePwTimeout=" + usePwTimeout + ", dfltPwValidTime=" + dfltPwValidTime + ", lockLoginCount=" + lockLoginCount + ", denyOverMaxCnt=" + denyOverMaxCnt + ", loginCursorLoc=" + loginCursorLoc + ", adminLoginId=" + adminLoginId + ", restrictAccess=" + restrictAccess + ", restrictAccessId=" + restrictAccessId + ", maxAttachmentSize=" + maxAttachmentSize + ", commentsMtsn=" + commentsMtsn + ", attachmentGrp=" + attachmentGrp + ", passwdMinLength=" + passwdMinLength + ", passwdAllowAlpha=" + passwdAllowAlpha + ", passwdDiffAlias=" + passwdDiffAlias + ", passwdNumToRemember=" + passwdNumToRemember + ", passwdMinAge=" + passwdMinAge + ", passwdInactiveNumDays=" + passwdInactiveNumDays + ", inactiveUserLogout=" + inactiveUserLogout + ", inactiveUserTime=" + inactiveUserTime + ", inactiveUserNotify=" + inactiveUserNotify + ", organizationName=" + organizationName + ", activateExportControl=" + activateExportControl + ", maxLoginComputers=" + maxLoginComputers + ", overrideSsoForTi=" + overrideSsoForTi + ", clientEnabledModules=" + clientEnabledModules + ", enableExternalTransLogging=" + enableExternalTransLogging + ", dbVersionInfo=" + dbVersionInfo + '}';
    }


    public String getNonProdMegaColor() {
        return nonProdMegaColor;
    }

    public void setNonProdMegaColor(String nonProdMegaColor) {
        this.nonProdMegaColor = nonProdMegaColor;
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

    public Integer getDelaEnabled() {
        return delaEnabled;
    }

    public void setDelaEnabled(Integer delaEnabled) {
        this.delaEnabled = delaEnabled;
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


