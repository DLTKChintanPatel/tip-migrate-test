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

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

import static com.tiptech.tipqadatamodel.util.StringHelper.clobToString;
import static com.tiptech.tipqadatamodel.util.StringHelper.stringToClob;

@Component(value = "GSetup")
@Scope("singleton")
@Entity
@Table(name = "G_SETUP")
public class GSetup extends DomainBase {


     @Id
     @GeneratedValue(strategy = GenerationType.AUTO)
     @Column(name = "G_SETUP_PK")
     private long GSetupPk;
     @Column(name = "GSETUP_SN", nullable = false)
     private long gsetupSn;
     @Column(name = "MENU_HEADING", length = 3)
     private String menuHeading;
     @Column(name = "COMPANY_ID", length = 8)
     private String companyId;
     @Column(name = "COMPANY_NAME", length = 50)
     private String companyName;
     @Column(name = "COMPANY_ADD1", length = 35)
     private String companyAdd1;
     @Column(name = "COMPANY_ADD2", length = 35)
     private String companyAdd2;
     @Column(name = "COMPANY_ADD3", length = 35)
     private String companyAdd3;
     @Column(name = "LOCATION", length = 40)
     private String location;
     @JsonSerialize(using= UTCDateSerializer.class)
     @JsonDeserialize(using= UTCDateDeserializer.class)
     @Column(name = "REVISION_DATE", length = 7)
     private Date revisionDate;
     @Column(name = "REVISED_BY", length = 8)
     private String revisedBy;
     @Column(name = "DB_TYPE", length = 10)
     private String dbType;
     @Column(name = "DB_UPDATE_REV", length = 15)
     private String dbUpdateRev;
     @Column(name = "SERIAL_NUM", length = 40001)
     private String serialNum;
     @Column(name = "NUM_USERS")
     private Long numUsers;
     @Column(name = "USE_PASSWDS", nullable = false, length = 1)
     private String usePasswds;
     @Column(name = "ALLW_USR_CHNG", nullable = false, length = 1)
     private String allwUsrChng;
     @Column(name = "FRC_PASSWORD_CHG")
     private Long frcPasswordChg;
     @Column(name = "ALLW_SINGLE_LOGIN", length = 1)
     private String allwSingleLogin;
     @Column(name = "MAX_RECORD_COUNT", nullable = false)
     private long maxRecordCount;
     @Column(name = "USE_PW_TIMEOUT", nullable = false, length = 1)
     private String usePwTimeout;
     @Column(name = "DFLT_PW_VALID_TIME", nullable = false)
     private int dfltPwValidTime;
     @Column(name = "LOCK_LOGIN_COUNT", nullable = false)
     private long lockLoginCount;
     @Column(name = "DENY_OVER_MAX_CNT", nullable = false, length = 1)
     private String denyOverMaxCnt;
     @Column(name = "LOGIN_CURSOR_LOC", nullable = false, length = 1)
     private String loginCursorLoc;
     @Column(name = "ADMIN_LOGIN_ID", length = 8)
     private String adminLoginId;
     @Column(name = "RESTRICT_ACCESS", nullable = false, length = 1)
     private String restrictAccess;
     @Column(name = "RESTRICT_ACCESS_ID", length = 8)
     private String restrictAccessId;
     @Column(name = "MAX_ATTACHMENT_SIZE")
     private Long maxAttachmentSize;
     @Column(name = "COMMENTS_MTSN")
     private Long commentsMtsn;
     @Column(name = "ATTACHMENT_GRP", nullable = false)
     private long attachmentGrp;
     @Column(name = "PASSWD_MIN_LENGTH")
     private Byte passwdMinLength;
     @Column(name = "PASSWD_ALLOW_ALPHA", length = 1)
     private String passwdAllowAlpha;
     @Column(name = "PASSWD_DIFF_ALIAS", length = 1)
     private String passwdDiffAlias;
     @Column(name = "PASSWD_NUM_TO_REMEMBER")
     private Byte passwdNumToRemember;
     @Column(name = "PASSWD_MIN_AGE")
     private Byte passwdMinAge;
     @Column(name = "PASSWD_INACTIVE_NUM_DAYS")
     private Short passwdInactiveNumDays;
     @Column(name = "INACTIVE_USER_LOGOUT", nullable = false, length = 1)
     private String inactiveUserLogout;
     @Column(name = "INACTIVE_USER_TIME", nullable = false)
     private short inactiveUserTime;
     @Column(name = "INACTIVE_USER_NOTIFY", length = 8)
     private String inactiveUserNotify;
     @Column(name = "ORGANIZATION_NAME", length = 50)
     private String organizationName;
     @Column(name = "ACTIVATE_EXPORT_CONTROL", nullable = false, length = 1)
     private String activateExportControl;
     @Column(name = "MAX_LOGIN_COMPUTERS")
     private Short maxLoginComputers;
     @Column(name = "OVERRIDE_SSO_FOR_TI", nullable = false, length = 1)
     private String overrideSsoForTi;
     @Column(name = "CLIENT_ENABLED_MODULES")
     private Long clientEnabledModules;
     @Column(name = "ENABLE_EXTERNAL_TRANS_LOGGING", length = 1)
     private String enableExternalTransLogging;
     @Column(name = "STORE_ATTACHMENTS_TO_FILE", nullable = false, length = 1)
     private String storeAttachmentsToFile;
     @Column(name = "FILE_STORAGE_PATH", length = 255)
     private String fileStoragePath;
     @Column(name = "ALW_FREEFORM_DATASET", nullable = false, length = 1)
     private String allowFreeFormDataset;
     @Column(name = "SUPPRESS_SSO_APPROVAL", length = 1)
     private String suppressSsoApproval;
     @Column(name = "NON_PROD_MEGA_COLOR", length = 15)
     private String nonProdMegaColor;
     @Column(name = "AI_AGENT_ENDPOINT", length = 500)
     private String aiAgentEndpoint;
     @Column(name = "AI_AGENT_API_KEY", length = 500)
     private String aiAgentApiKey;
     @Column(name = "AI_AGENT_EMBEDDING_DEPLOYMENT", length = 200)
     private String aiAgentEmbeddingDeployment;
     @Column(name = "AI_AGENT_EMBEDDING_MODEL", length = 200)
     private String aiAgentEmbeddingModel;
     @Column(name = "AI_AGENT_EMBEDDING_REQUEST_DELAY")
     private Integer aiAgentEmbeddingRequestDelay;
     @Column(name = "AI_AGENT_COMPLETION_DEPLOYMENT", length = 200)
     private String aiAgentCompletionDeployment;
     @Column(name = "AI_AGENT_COMPLETION_MODEL", length = 200)
     private String aiAgentCompletionModel;
     @Column(name = "AI_AGENT_CONNECTION_STATUS", length = 50)
     private String aiAgentConnectionStatus;
     @Column(name = "EMBEDDING_API_URL", length = 500)
     private String embeddingApiUrl;
     @Column(name = "EMBEDDING_API_KEY", length = 500)
     private String embeddingApiKey;
     @Column(name = "COMPLETION_API_URL", length = 500)
     private String completionApiUrl;
     @Column(name = "COMPLETION_API_KEY", length = 500)
     private String completionApiKey;
     @Column(name = "AI_AGENT_TEMPERATURE")
     private BigDecimal aiAgentTemperature;
     @Column(name = "AI_AGENT_MAX_TOKENS")
     private Long aiAgentMaxTokens;
     @Column(name = "AI_AGENT_EMBEDDING_RATE_LIMIT")
     private Long aiAgentEmbeddingRateLimit;
     @Column(name = "INDEXING_OPTION", length = 20)
     private String indexingOption;
     @Column(name = "INDEX_START_DATE", length = 50)
     private String indexStartDate;
     @Column(name = "DOCUMENT_TYPES", length = 500)
     private String documentTypes;
     private Integer delaEnabled;  // DELA enable/disable flag: 1 = enabled, 0 = disabled
    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "DM_VIEWER_GRID_CONFIG")
    private Clob dmViewerGridConfig;

     //nonDb Field
     @Transient
     private String dbVersionInfo;
    @Transient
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
}

