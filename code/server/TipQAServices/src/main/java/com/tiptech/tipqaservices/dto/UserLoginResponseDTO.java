// LINT_TAG 779F915FAAA28449F7308FB3E7EE2DF6AC7D435B26C6FB2E900B4698E036AC55
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GMotd;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.dto.AcSecurityGroupDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BusinessUnitDTO;
import com.tiptech.tipqadatamodel.dto.GridConfigAccessDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.dto.SQMDashboardQueryDTO;
import org.springframework.util.StringUtils;

import java.util.List;
import java.util.Map;
import java.util.Set;

public class UserLoginResponseDTO extends BaseDTO {

    private boolean isAuthenticated;
    private String businessUnit;
    private String masterBusinessUnit;
    private String restrictCustomer;
    private String restrictSupplier;
    private Set<String> suppliers;
    private String restrictSupplierSite;
    private String vendorName;
    private boolean activateSupplierBySiteCode;
    private String loginId;
    private boolean isWebAdmin;
    private boolean isDmViewerOnly;
    private Boolean canEnableLanguages;
    private Boolean isSupplier;
    private String lastName;
    private String firstName;
    private String forcePasswordChange;
//    @JsonSerialize(using=JsonDateSerializer.class)
//    @JsonDeserialize(using=JsonDateDeserializer.class)
//    private Date lastPasswordChangeDate;
//    private String chgPwNextLogin;
    private Map securityGroupMap; //deprecated
    private Map menuAccessMap;
    private Map allowDenyMap;
    private List securityGroups;
    private AcSecurityGroupDTO consolidatedSecurityGroup;
    private BusinessUnitDTO businessUnitObj;
    private GSetup setupObj;
    private int overageDelayInSeconds;  //mob: added for license
    private String defaultBU;
    private String projectAccess;
    private long loginSessionID;
    private String deptResp;
    private List<GridConfigAccessDTO> secGrpToGridConfig;
    private Map supplierSiteCodeMap;
    private List<SQMDashboardQueryDTO> SQMDashboardQueries;
    private Map<String, Set<String>> approvalGroups;
    private boolean showDashboard;
    private String moduleId;
    private List<String> empSkillLevel;
    private LicenseResponseDTO licenseInfo;
    private List<GSetupModule> clientModuleList;
    private String supervisor;
    private String showPartCost;
    private List<GMotd> motdList;
    private String personnelId;
    private List<InterfaceProfileToBuDTO> interfaceProfileListForCurrentBU;
    private String primarySecurityGroup;
    private boolean samlUser;
    private Map<String, String> userParameters;

    private String passPhrase;
    private String systemAdministrator;
    private String authentificationMethod;
    
    public UserLoginResponseDTO() {
        isAuthenticated = false;
        overageDelayInSeconds = 0;
        showDashboard = true;
    }

    public List<SQMDashboardQueryDTO> getSQMDashboardQueries() {
        return SQMDashboardQueries;
    }

    public void setSQMDashboardQueries ( List<SQMDashboardQueryDTO> SQMDashboardQueries ) {
        this.SQMDashboardQueries = SQMDashboardQueries;
    }

    public Set<String> getSuppliers() {
        return suppliers;
    }

    public void setSuppliers(Set<String> suppliers) {
        this.suppliers = suppliers;
    }
   
    public String getVendorName() {
        return vendorName;
    }

    public void setVendorName(String vendorName) {
        this.vendorName = vendorName;
    }
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        if (StringUtils.isEmpty(businessUnit)) {
            businessUnit = null;
        }
        this.businessUnit = businessUnit;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
//        if (StringUtils.isEmpty(masterBusinessUnit)) {
//            masterBusinessUnit = null;
//        }
        this.masterBusinessUnit = masterBusinessUnit;
    }    
    
    public String getRestrictCustomer() {
        return restrictCustomer;
    }

    public void setRestrictCustomer(String restrictCustomer) {
        if (StringUtils.isEmpty(restrictCustomer)) {
            restrictCustomer = null;
        }
        this.restrictCustomer = restrictCustomer;
    }

    public String getRestrictSupplier() {
        return restrictSupplier;
    }

    public void setRestrictSupplier(String restrictSupplier) {
        if (StringUtils.isEmpty(restrictSupplier)) {
            restrictSupplier = null;
        }
        this.restrictSupplier = restrictSupplier;
    }

    public String getRestrictSupplierSite() {
        return restrictSupplierSite;
    }

    public void setRestrictSupplierSite(String restrictSupplierSite) {
        if (StringUtils.isEmpty(restrictSupplierSite)){
            restrictSupplierSite = null;
        }
        this.restrictSupplierSite = restrictSupplierSite;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        if (StringUtils.isEmpty(loginId)) {
            loginId = null;
        }
        this.loginId = loginId;
    }
    
    @Deprecated
    public Map getSecurityGroupMap() {
        return securityGroupMap;
    }

    @Deprecated
    public void setSecurityGroupMap(Map securityGroupMap) {
        this.securityGroupMap = securityGroupMap;
    }

    public Map getMenuAccessMap() {
        return menuAccessMap;
    }

    public void setMenuAccessMap(Map menuAccessMap) {
        this.menuAccessMap = menuAccessMap;
    }

    public boolean isIsAuthenticated() {
        return isAuthenticated;
    }

    public void setIsAuthenticated(boolean isAuthenticated) {
        this.isAuthenticated = isAuthenticated;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public Map getAllowDenyMap() {
        return allowDenyMap;
    }

    public void setAllowDenyMap(Map allowDenyMap) {
        this.allowDenyMap = allowDenyMap;
    }

    public boolean isActivateSupplierBySiteCode() {
        return activateSupplierBySiteCode;
    }

    public void setActivateSupplierBySiteCode(boolean activateSupplierBySiteCode) {
        this.activateSupplierBySiteCode = activateSupplierBySiteCode;
    }

    public List getSecurityGroups() {
        return securityGroups;
    }

    public void setSecurityGroups(List securityGroups) {
        this.securityGroups = securityGroups;
    }

    public AcSecurityGroupDTO getConsolidatedSecurityGroup() {
        return consolidatedSecurityGroup;
    }

    public void setConsolidatedSecurityGroup(AcSecurityGroupDTO consolidatedSecurityGroup) {
        this.consolidatedSecurityGroup = consolidatedSecurityGroup;
    }

    public BusinessUnitDTO getBusinessUnitObj() {
        return businessUnitObj;
    }

    public void setBusinessUnitObj(BusinessUnitDTO businessUnitObj) {
        this.businessUnitObj = businessUnitObj;
    }

    public GSetup getSetupObj() {
        return setupObj;
    }

    public void setSetupObj(GSetup setupObj) {
        this.setupObj = setupObj;
    }

    public String getDefaultBU() {
        return defaultBU;
    }

    public void setDefaultBU(String defaultBU) {
        this.defaultBU = defaultBU;
    }

    public String getForcePasswordChange () {
        return forcePasswordChange;
    }

    public void setForcePasswordChange ( String forcePasswordChange ) {
        this.forcePasswordChange = forcePasswordChange;
    }

    public int getOverageDelayInSeconds() {
        return overageDelayInSeconds;
    }

    public void setOverageDelayInSeconds(int overageDelayInSeconds) {
        this.overageDelayInSeconds = overageDelayInSeconds;
    }

    public String getProjectAccess() {
        return projectAccess;
    }

    public void setProjectAccess(String projectAccess) {
        this.projectAccess = projectAccess;
    }

	public long getLoginSessionID() {
        return loginSessionID;
    }

    public void setLoginSessionID(long loginSessionID) {
        this.loginSessionID = loginSessionID;
    }
    
    public Boolean getIsSupplier() {
        return isSupplier;
    }

    public void setIsSupplier(Boolean isSupplier) {
        this.isSupplier = isSupplier;
    }

    public boolean isIsWebAdmin() {
        return isWebAdmin;
    }

    public void setIsWebAdmin(boolean isWebAdmin) {
        this.isWebAdmin = isWebAdmin;
    }

    public Boolean getCanEnableLanguages() {
        return canEnableLanguages;
    }

    public void setCanEnableLanguages(Boolean canEnableLanguages) {
        this.canEnableLanguages = canEnableLanguages;
    }

    public String getDeptResp() {
        return deptResp;
    }

    public void setDeptResp(String deptResp) {
        this.deptResp = deptResp;
    }

    public List<GridConfigAccessDTO> getSecGrpToGridConfig() {
        return secGrpToGridConfig;
    }

    public void setSecGrpToGridConfig(List<GridConfigAccessDTO> secGrpToGridConfig) {
        this.secGrpToGridConfig = secGrpToGridConfig;
    }

    public Map getSupplierSiteCodeMap() {
        return supplierSiteCodeMap;
    }

    public void setSupplierSiteCodeMap(Map supplierSiteCodeMap) {
        this.supplierSiteCodeMap = supplierSiteCodeMap;
    }

    public Map<String, Set<String>> getApprovalGroups() {
        return approvalGroups;
    }

    public void setApprovalGroups(Map<String, Set<String>> approvalGroups) {
        this.approvalGroups = approvalGroups;
    }

    public boolean isShowDashboard () {
        return showDashboard;
    }

    public void setShowDashboard ( boolean showDashboard ) {
        this.showDashboard = showDashboard;
    }    

    public String getModuleId() {
        return moduleId;
    }

    public void setModuleId(String moduleId) {
        this.moduleId = moduleId;
    }

    public List<String> getEmpSkillLevel() {
        return empSkillLevel;
    }

    public void setEmpSkillLevel(List<String> empSkillLevel) {
        this.empSkillLevel = empSkillLevel;
    }

    public LicenseResponseDTO getLicenseInfo() {
        return licenseInfo;
    }

    public void setLicenseInfo(LicenseResponseDTO licenseInfo) {
        this.licenseInfo = licenseInfo;
    }

    public List<GSetupModule> getClientModuleList() {
        return clientModuleList;
    }

    public void setClientModuleList(List<GSetupModule> clientModuleList) {
        this.clientModuleList = clientModuleList;
    }

    public String getSupervisor() {
        return supervisor;
    }

    public void setSupervisor(String supervisor) {
        this.supervisor = supervisor;
    }

    public String getShowPartCost() {
        return showPartCost;
    }

    public void setShowPartCost(String showPartCost) {
        this.showPartCost = showPartCost;
    }

    public List<GMotd> getMotdList() {
        return motdList;
    }

    public void setMotdList(List<GMotd> motdList) {
        this.motdList = motdList;
    }

    public List<InterfaceProfileToBuDTO> getInterfaceProfileListForCurrentBU() {
        return interfaceProfileListForCurrentBU;
    }

    public void setInterfaceProfileListForCurrentBU(List<InterfaceProfileToBuDTO> interfaceProfileListForCurrentBU) {
        this.interfaceProfileListForCurrentBU = interfaceProfileListForCurrentBU;
    }

    public String getPrimarySecurityGroup() {
        return primarySecurityGroup;
    }

    public void setPrimarySecurityGroup(String primarySecurityGroup) {
        this.primarySecurityGroup = primarySecurityGroup;
    }

    public boolean isDmViewerOnly() {
        return isDmViewerOnly;
    }

    public void setDmViewerOnly(boolean dmViewerOnly) {
        isDmViewerOnly = dmViewerOnly;
    }

    public boolean isSamlUser() {
        return samlUser;
    }

    public void setSamlUser(boolean samlUser) {
        this.samlUser = samlUser;
    }

    public String getPersonnelId() {
        return personnelId;
    }

    public void setPersonnelId(String personnelId) {
        this.personnelId = personnelId;
    }

    public Map<String, String> getUserParameters() {
        return userParameters;
    }

    public void setUserParameters(Map<String, String> userParameters) {
        this.userParameters = userParameters;
    }

    @Override
    public String toString() {
        StringBuilder strBu = new StringBuilder(100)
                .append("Class : ")
                .append(getClass().getCanonicalName())
                .append("\n loginId : ")
                .append(this.loginId)
                .append("\n businessUnit : ")
                .append(this.businessUnit)
                .append("\n lastName : ")
                .append(this.lastName)
                .append("\n firstName : ")
                .append(this.firstName);
                
            return strBu.toString(); 
    }

    public String getPassPhrase() {
        return passPhrase;
    }

    public void setPassPhrase(String passPhrase) {
        this.passPhrase = passPhrase;
    }

    public String getSystemAdministrator() {
        return systemAdministrator;
    }

    public void setSystemAdministrator(String systemAdministrator) {
        this.systemAdministrator = systemAdministrator;
    }

    public String getAuthentificationMethod() {
        return authentificationMethod;
    }

    public void setAuthentificationMethod(String authentificationMethod) {
        this.authentificationMethod = authentificationMethod;
    }
}
