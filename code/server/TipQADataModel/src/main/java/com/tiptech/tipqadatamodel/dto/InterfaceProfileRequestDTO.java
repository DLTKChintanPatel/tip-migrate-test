// LINT_TAG 4C5ED51B9198918A31063DE6ED7164003AB87ACA4CB36673D7A8F03D0E6A43F9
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
    private String dbDriver;
    private String dbConnUrl;
    private String schemaName;
    private String schemaPassword;
    private Boolean deleteProfile;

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

    public String getDbDriver() {
        return dbDriver;
    }

    public void setDbDriver(String dbDriver) {
        this.dbDriver = dbDriver;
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
    
}
