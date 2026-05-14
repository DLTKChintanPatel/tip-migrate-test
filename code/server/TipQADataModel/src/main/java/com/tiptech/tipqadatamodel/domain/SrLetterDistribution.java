// LINT_TAG 3756F02B64CC39D5B274B10FA436AFE136A5C4AB6E011B86179A45FE6A63B440

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "SR_LETTER_DISTRIBUTION")
public class SrLetterDistribution extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "SR_LETTER_DISTRIBUTION_PK")
    private long srLetterDistributionPk;
    @Column(name = "DISTRIBUTION_NAME", nullable = false, length = 20)
    private String distributionName;
    @Column(name = "DISTRIBUTION_DESC", length = 60)
    private String distributionDesc;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String rStatus;
    @Column(name = "RATE_MONTH", length = 6)
    private String month;
    @Column(name = "RATE_YEAR", length = 4)
    private String year;
    @Column(name = "LIMIT_RATING", nullable = false, length = 1)
    private String limitRating;
    @Column(name = "INCLUDE_MONTH", nullable = false, length = 1)
    private String includeMonth;
    @Column(name = "USE_SUPPLIER", nullable = false, length = 1)
    private String useSupplier;
    @Column(name = "SETUP_TYPE", length = 10)
    private String setupType;
    @Column(name = "REPORT_OPTION", length = 10)
    private String reportOption;
    @Column(name = "AUTOMATE_DISTRIBUTION", nullable = false, length = 1)
    private String automateDistribution;
    @Column(name = "REVISED_BY", nullable = false, length = 8)
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_REVISED", nullable = false, length = 8)
    private Date dateRevised;
    @Column(name = "SUPPLIER", length = 30)
    private String supplier;
    @Column(name = "SITE_CODE", length = 15)
    private String siteCode;
    @Column(name = "SUPPLIER_TYPE", length = 25)
    private String supplierType;
    @Column(name = "PRINT_GROUP", length = 3)
    private String printGroup;
    @Column(name = "MRP_STATUS", length = 3)
    private String mrpStatus;
    @Column(name = "SR_CATEGORY", length = 30)
    private String srCategory;
    @Column(name = "Q_1_MONTH", length = 20)
    private String qualOneMonth;
    @Column(name = "Q_3_MONTH", length = 20)
    private String qualThreeMonth;
    @Column(name = "Q_6_MONTH", length = 20)
    private String qualSixMonth;
    @Column(name = "Q_12_MONTH", length = 20)
    private String qualTwelveMonth;
    @Column(name = "D_1_MONTH", length = 20)
    private String delOneMonth;
    @Column(name = "D_3_MONTH", length = 20)
    private String delThreeMonth;
    @Column(name = "D_6_MONTH", length = 20)
    private String delSixMonth;
    @Column(name = "D_12_MONTH", length = 20)
    private String delTwelveMonth;
    @Column(name = "O_1_MONTH", length = 20)
    private String overallOneMonth;
    @Column(name = "O_3_MONTH", length = 20)
    private String overallThreeMonth;
    @Column(name = "O_6_MONTH", length = 20)
    private String overallSixMonth;
    @Column(name = "O_12_MONTH", length = 20)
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