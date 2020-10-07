// LINT_TAG 8FC18C9CDCEB2A8A6439B3B0ABF998E35C0C8A83F37E7A25D5960F53F278E8C5

package com.tiptech.tipqadatamodel.domain;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;

public class SrLetterDistribution extends DomainBase {
    private long srLetterDistributionPk;
    private String distributionName;
    private String distributionDesc;
    private String businessUnit;
    private String rStatus;
    private String month;
    private String year;
    private String limitRating;
    private String includeMonth;
    private String useSupplier;
    private String setupType;
    private String reportOption;
    private String automateDistribution;
    private String revisedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRevised;
    private String supplier;
    private String siteCode;
    private String supplierType;
    private String printGroup;
    private String mrpStatus;
    private String srCategory;
    private String qualOneMonth;
    private String qualThreeMonth;
    private String qualSixMonth;
    private String qualTwelveMonth;
    private String delOneMonth;
    private String delThreeMonth;
    private String delSixMonth;
    private String delTwelveMonth;
    private String overallOneMonth;
    private String overallThreeMonth;
    private String overallSixMonth;
    private String overallTwelveMonth;

    public long getSrLetterDistributionPk() {
        return srLetterDistributionPk;
    }

    public void setSrLetterDistributionPk(long srLetterDistributionPk) {
        this.srLetterDistributionPk = srLetterDistributionPk;
    }

    public String getDistributionName() {
        return distributionName;
    }

    public void setDistributionName(String distributionName) {
        this.distributionName = distributionName;
    }

    public String getDistributionDesc() {
        return distributionDesc;
    }

    public void setDistributionDesc(String distributionDesc) {
        this.distributionDesc = distributionDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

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

    public String getAutomateDistribution() {
        return automateDistribution;
    }

    public void setAutomateDistribution(String automateDistribution) {
        this.automateDistribution = automateDistribution;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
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

    public String getQualThreeMonth() {
        return qualThreeMonth;
    }

    public void setQualThreeMonth(String qualThreeMonth) {
        this.qualThreeMonth = qualThreeMonth;
    }

    public String getQualSixMonth() {
        return qualSixMonth;
    }

    public void setQualSixMonth(String qualSixMonth) {
        this.qualSixMonth = qualSixMonth;
    }

    public String getQualTwelveMonth() {
        return qualTwelveMonth;
    }

    public void setQualTwelveMonth(String qualTwelveMonth) {
        this.qualTwelveMonth = qualTwelveMonth;
    }

    public String getDelOneMonth() {
        return delOneMonth;
    }

    public void setDelOneMonth(String delOneMonth) {
        this.delOneMonth = delOneMonth;
    }

    public String getDelThreeMonth() {
        return delThreeMonth;
    }

    public void setDelThreeMonth(String delThreeMonth) {
        this.delThreeMonth = delThreeMonth;
    }

    public String getDelSixMonth() {
        return delSixMonth;
    }

    public void setDelSixMonth(String delSixMonth) {
        this.delSixMonth = delSixMonth;
    }

    public String getDelTwelveMonth() {
        return delTwelveMonth;
    }

    public void setDelTwelveMonth(String delTwelveMonth) {
        this.delTwelveMonth = delTwelveMonth;
    }

    public String getOverallOneMonth() {
        return overallOneMonth;
    }

    public void setOverallOneMonth(String overallOneMonth) {
        this.overallOneMonth = overallOneMonth;
    }

    public String getOverallThreeMonth() {
        return overallThreeMonth;
    }

    public void setOverallThreeMonth(String overallThreeMonth) {
        this.overallThreeMonth = overallThreeMonth;
    }

    public String getOverallSixMonth() {
        return overallSixMonth;
    }

    public void setOverallSixMonth(String overallSixMonth) {
        this.overallSixMonth = overallSixMonth;
    }

    public String getOverallTwelveMonth() {
        return overallTwelveMonth;
    }

    public void setOverallTwelveMonth(String overallTwelveMonth) {
        this.overallTwelveMonth = overallTwelveMonth;
    }
}
