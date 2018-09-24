// LINT_TAG AEA79038F0084B0D828FB97A3DD54CE4157CFE427F02077B48890B0FEB037691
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
