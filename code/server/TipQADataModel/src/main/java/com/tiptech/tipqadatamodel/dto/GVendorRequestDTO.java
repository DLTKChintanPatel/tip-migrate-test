/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author jmc
 */
public class GVendorRequestDTO {
    private String vnumber;
    private String businessUnit;
    private List<String> vnumberList;
    private String reportOption;
    private boolean includeRatingHistory;
    private boolean includeAllInOneReport;
    private String smListJson;
    private String siteCode;

    public GVendorRequestDTO() {
    }

    public String getVnumber() {
        return vnumber;
    }

    public void setVnumber(String vnumber) {
        this.vnumber = vnumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public List<String> getVnumberList() {
        return vnumberList;
    }

    public void setVnumberList(List<String> vnumberList) {
        this.vnumberList = vnumberList;
    }

    public String getReportOption() {
        return reportOption;
    }

    public void setReportOption(String reportOption) {
        this.reportOption = reportOption;
    }

    public boolean isIncludeRatingHistory() {
        return includeRatingHistory;
    }

    public void setIncludeRatingHistory(boolean includeRatingHistory) {
        this.includeRatingHistory = includeRatingHistory;
    }

    public boolean isIncludeAllInOneReport() {
        return includeAllInOneReport;
    }

    public void setIncludeAllInOneReport(boolean includeAllInOneReport) {
        this.includeAllInOneReport = includeAllInOneReport;
    }
    public String getSmListJson() {
        return smListJson;
    }

    public void setSmListJson(String smListJson) {
        this.smListJson = smListJson;
    }
    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getVnumber() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nV Number : " + getVnumber();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
