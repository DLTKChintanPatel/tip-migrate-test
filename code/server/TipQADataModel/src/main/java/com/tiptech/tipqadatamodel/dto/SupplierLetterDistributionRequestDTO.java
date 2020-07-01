// LINT_TAG C948DECEB0104134D517A3698B5F8EE2FE9C06840789817CA7637442FC5D5B7A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author lgh
 */
public class SupplierLetterDistributionRequestDTO extends BaseRequestDTO {
        private String month;
        private String year;
        private boolean limitRating;
        private boolean includeMonth;
        private boolean useSupplier;
        private String setupType;
        private boolean includeGraphic;
        private String reportOption;
        private String supplier;
        private String siteCode;
        private boolean useAllSiteCodes;
        private String supplierType;
        private String printGroup;
        private String mrpStatus;
        private String srCategory;
        private String qualOneMonth;
        private String delOneMonth;
        private String overallOneMonth;
        private String qualThreeMonth;
        private String delThreeMonth;
        private String overallThreeMonth;
        private String qualSixMonth;
        private String delSixMonth;
        private String overallSixMonth;
        private String qualTwelveMonth;
        private String delTwelveMonth;
        private String overallTwelveMonth;

    public String getMonth() {
        return month;
    }

    public void setMonth(String month) {
        this.month = month;
    }

    public String getYear() {
        return year;
    }

    public void setYear(String year) {
        this.year = year;
    }

    public boolean isLimitRating() {
        return limitRating;
    }

    public void setLimitRating(boolean limitRating) {
        this.limitRating = limitRating;
    }

    public boolean isIncludeMonth() {
        return includeMonth;
    }

    public void setIncludeMonth(boolean includeMonth) {
        this.includeMonth = includeMonth;
    }

    public boolean isUseSupplier() {
        return useSupplier;
    }

    public void setUseSupplier(boolean useSupplier) {
        this.useSupplier = useSupplier;
    }

    public String getSetupType() {
        return setupType;
    }

    public void setSetupType(String setupType) {
        this.setupType = setupType;
    }

    public boolean isIncludeGraphic() {
        return includeGraphic;
    }

    public void setIncludeGraphic(boolean includeGraphic) {
        this.includeGraphic = includeGraphic;
    }

    public String getReportOption() {
        return reportOption;
    }

    public void setReportOption(String reportOption) {
        this.reportOption = reportOption;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSupplierType() {
        return supplierType;
    }

    public void setSupplierType(String supplierType) {
        this.supplierType = supplierType;
    }

    public String getPrintGroup() {
        return printGroup;
    }

    public void setPrintGroup(String printGroup) {
        this.printGroup = printGroup;
    }

    public String getMrpStatus() {
        return mrpStatus;
    }

    public void setMrpStatus(String mrpStatus) {
        this.mrpStatus = mrpStatus;
    }

    public String getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
    }

    public String getQualOneMonth() {
        return qualOneMonth;
    }

    public void setQualOneMonth(String qualOneMonth) {
        this.qualOneMonth = qualOneMonth;
    }

    public String getDelOneMonth() {
        return delOneMonth;
    }

    public void setDelOneMonth(String delOneMonth) {
        this.delOneMonth = delOneMonth;
    }

    public String getOverallOneMonth() {
        return overallOneMonth;
    }

    public void setOverallOneMonth(String overallOneMonth) {
        this.overallOneMonth = overallOneMonth;
    }

    public String getQualThreeMonth() {
        return qualThreeMonth;
    }

    public void setQualThreeMonth(String qualThreeMonth) {
        this.qualThreeMonth = qualThreeMonth;
    }

    public String getDelThreeMonth() {
        return delThreeMonth;
    }

    public void setDelThreeMonth(String delThreeMonth) {
        this.delThreeMonth = delThreeMonth;
    }

    public String getOverallThreeMonth() {
        return overallThreeMonth;
    }

    public void setOverallThreeMonth(String overallThreeMonth) {
        this.overallThreeMonth = overallThreeMonth;
    }

    public String getQualSixMonth() {
        return qualSixMonth;
    }

    public void setQualSixMonth(String qualSixMonth) {
        this.qualSixMonth = qualSixMonth;
    }

    public String getDelSixMonth() {
        return delSixMonth;
    }

    public void setDelSixMonth(String delSixMonth) {
        this.delSixMonth = delSixMonth;
    }

    public String getOverallSixMonth() {
        return overallSixMonth;
    }

    public void setOverallSixMonth(String overallSixMonth) {
        this.overallSixMonth = overallSixMonth;
    }

    public String getQualTwelveMonth() {
        return qualTwelveMonth;
    }

    public void setQualTwelveMonth(String qualTwelveMonth) {
        this.qualTwelveMonth = qualTwelveMonth;
    }

    public String getDelTwelveMonth() {
        return delTwelveMonth;
    }

    public void setDelTwelveMonth(String delTwelveMonth) {
        this.delTwelveMonth = delTwelveMonth;
    }

    public String getOverallTwelveMonth() {
        return overallTwelveMonth;
    }

    public void setOverallTwelveMonth(String overallTwelveMonth) {
        this.overallTwelveMonth = overallTwelveMonth;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public boolean isUseAllSiteCodes() {
        return useAllSiteCodes;
    }

    public void setUseAllSiteCodes(boolean useAllSiteCodes) {
        this.useAllSiteCodes = useAllSiteCodes;
    }
    
    @Override
		public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getSetupType() == null) {
            String message = "Supplier Letter Distribution request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nSetup Type : " + getSetupType();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
