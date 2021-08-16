// LINT_TAG B89C5DAC15D6C0C22FEDFFD92398E91B5DB8C8261E90BF5ED922BEEBD69D4868
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author mob
 */
public class InterfaceProfileRequestDTO extends BaseDTO {
    
    private String businessUnit;
    private String profileName;
    private String mrpType;
    private String mrpVersion;
    private String interfaceDbType;
    private String dbConnUrl;
    private String schemaName;
    private String schemaPassword;
    private Boolean deleteProfile;
    private boolean isCreating;
    private String erpPropertiesString;
    private String timeZoneId;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getProfileName() {
        return profileName;
    }

    public void setProfileName(String profileName) {
        this.profileName = profileName;
    }

    public String getMrpType() {
        return mrpType;
    }

    public void setMrpType(String mrpType) {
        this.mrpType = mrpType;
    }

    public String getMrpVersion() {
        return mrpVersion;
    }

    public void setMrpVersion(String mrpVersion) {
        this.mrpVersion = mrpVersion;
    }

    public String getInterfaceDbType() {
        return interfaceDbType;
    }

    public void setInterfaceDbType(String interfaceDbType) {
        this.interfaceDbType = interfaceDbType;
    }

    public String getDbConnUrl() {
        return dbConnUrl;
    }

    public void setDbConnUrl(String dbConnUrl) {
        this.dbConnUrl = dbConnUrl;
    }

    public String getSchemaName() {
        return schemaName;
    }

    public void setSchemaName(String schemaName) {
        this.schemaName = schemaName;
    }

    public String getSchemaPassword() {
        return schemaPassword;
    }

    public void setSchemaPassword(String schemaPassword) {
        this.schemaPassword = schemaPassword;
    }

    public Boolean getDeleteProfile() {
        return deleteProfile;
    }

    public void setDeleteProfile(Boolean deleteProfile) {
        this.deleteProfile = deleteProfile;
    }

    public boolean isIsCreating() {
        return isCreating;
    }

    public void setIsCreating(boolean isCreating) {
        this.isCreating = isCreating;
    }

    public String getErpPropertiesString() {
        return erpPropertiesString;
    }

    public void setErpPropertiesString(String erpPropertiesString) {
        this.erpPropertiesString = erpPropertiesString;
    }

    public boolean isCreating() {
        return isCreating;
    }

    public void setCreating(boolean creating) {
        isCreating = creating;
    }

    public String getTimeZoneId() {
        return timeZoneId;
    }

    public void setTimeZoneId(String timeZoneId) {
        this.timeZoneId = timeZoneId;
    }
}
