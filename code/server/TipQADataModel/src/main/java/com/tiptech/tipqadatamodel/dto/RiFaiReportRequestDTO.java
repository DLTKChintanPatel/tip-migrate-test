// LINT_TAG FDC071FAC1C7459CD1C54E51A23C1B4CF8B0B9EA1ACC2540DCEC29C53A8AF1D6
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;

public class RiFaiReportRequestDTO {
    private String businessUnit;
    private String loginId;
    private Long risn;
    private boolean printAttach;
    private String receiverNum;
    private String partNumber;
    private String partRevision;
    private String manufacturer;
    private String vNumber;
    private String siteCode;
    @JsonDeserialize(using= JsonDateDeserializer.class)
    @JsonSerialize(using= JsonDateSerializer.class)
    private Date firstDateFrom;
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @JsonSerialize(using=JsonDateSerializer.class)
    private Date firstDateTo;
    private String serialNum;
    private String reviewedBy;

    public RiFaiReportRequestDTO() {
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public Long getRisn() {
        return risn;
    }

    public void setRisn(Long risn) {
        this.risn = risn;
    }

    public boolean isPrintAttach() {
        return printAttach;
    }

    public void setPrintAttach(boolean printAttach) {
        this.printAttach = printAttach;
    }

    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public String getvNumber() {
        return vNumber;
    }

    public void setvNumber(String vNumber) {
        this.vNumber = vNumber;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public Date getFirstDateFrom() {
        return firstDateFrom;
    }

    public void setFirstDateFrom(Date firstDateFrom) {
        this.firstDateFrom = firstDateFrom;
    }

    public Date getFirstDateTo() {
        return firstDateTo;
    }

    public void setFirstDateTo(Date firstDateTo) {
        this.firstDateTo = firstDateTo;
    }

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }

    public String getReviewedBy() {
        return reviewedBy;
    }

    public void setReviewedBy(String reviewedBy) {
        this.reviewedBy = reviewedBy;
    }
}
