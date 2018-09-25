// LINT_TAG FD516F88DDFF98174E855A84EE377DFC505B086D51CF932F24293A877F3E07D2
package com.tiptech.tipqadatamodel.dto;

public class LoginIdExportLicenseDTO {
    private String exportLicense;
    private String exportLicenseDesc;
    private String businessUnit;
    
    public LoginIdExportLicenseDTO() {}
    
    public LoginIdExportLicenseDTO(Object[] queryResult) {
        this.exportLicense = (String) queryResult[0];
        this.exportLicenseDesc = (String) queryResult[1];
        this.businessUnit = (String) queryResult[2];
    }

    public String getExportLicense() {
        return exportLicense;
    }

    public void setExportLicense(String exportLicense) {
        this.exportLicense = exportLicense;
    }

    public String getExportLicenseDesc() {
        return exportLicenseDesc;
    }

    public void setExportLicenseDesc(String exportLicenseDesc) {
        this.exportLicenseDesc = exportLicenseDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
}
