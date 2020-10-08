// LINT_TAG E01A011D256C45C4C46372A1A5557F077657664F5169CD69AD4E1AF7E4C7D286
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.sql.Blob;
import java.sql.SQLException;
import java.util.List;

/**
 *
 * @author lgh
 */
public class SupplierLetterDistributionRequestDTO extends BaseRequestDTO {
        private String month;
        private String year;
        private String limitRating;
        private String includeMonth;
        private String useSupplier;
        private String setupType;
        private String includeGraphic;
        private String reportOption;
        private String supplier;
        private String siteCode;
        private String useAllSiteCodes;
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
        private String loginId;
        private boolean fromInterface;
        private String defaultSiteCode;
        private byte[] reportHeaderImage;
        private AgentInfoDTO agentInfo;
        private long logId;
        private List<AgentLogDTO> logs;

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

    public String getSetupType() {
        return setupType;
    }

    public void setSetupType(String setupType) {
        this.setupType = setupType;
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

    public String getLimitRating() {
        return limitRating;
    }

    public void setLimitRating(String limitRating) {
        this.limitRating = limitRating;
    }

    public String getIncludeMonth() {
        return includeMonth;
    }

    public void setIncludeMonth(String includeMonth) {
        this.includeMonth = includeMonth;
    }

    public String getUseSupplier() {
        return useSupplier;
    }

    public void setUseSupplier(String useSupplier) {
        this.useSupplier = useSupplier;
    }

    public String getIncludeGraphic() {
        return includeGraphic;
    }

    public void setIncludeGraphic(String includeGraphic) {
        this.includeGraphic = includeGraphic;
    }

    public String getUseAllSiteCodes() {
        return useAllSiteCodes;
    }

    public void setUseAllSiteCodes(String useAllSiteCodes) {
        this.useAllSiteCodes = useAllSiteCodes;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public boolean isFromInterface() {
        return fromInterface;
    }

    public void setFromInterface(boolean fromInterface) {
        this.fromInterface = fromInterface;
    }

    public String getDefaultSiteCode() {
        return defaultSiteCode;
    }

    public void setDefaultSiteCode(String defaultSiteCode) {
        this.defaultSiteCode = defaultSiteCode;
    }

    public byte[] getReportHeaderImage() {
        return reportHeaderImage;
    }

    public void setReportHeaderImageFromBlob(Blob reportHeaderImage) throws SQLException {
        if (reportHeaderImage != null){
            if (reportHeaderImage.length() == 0 ) {
                this.reportHeaderImage = null;
            } else  {
                this.reportHeaderImage = reportHeaderImage.getBytes(1, (int)reportHeaderImage.length());
            }
        } else {
            this.reportHeaderImage = null;
        }
    }

    public AgentInfoDTO getAgentInfo() {
        return agentInfo;
    }

    public void setAgentInfo(AgentInfoDTO agentInfo) {
        this.agentInfo = agentInfo;
    }

    public long getLogId() {
        return logId;
    }

    public void setLogId(long logId) {
        this.logId = logId;
    }

    public List<AgentLogDTO> getLogs() {
        return logs;
    }

    public void setLogs(List<AgentLogDTO> logs) {
        this.logs = logs;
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
