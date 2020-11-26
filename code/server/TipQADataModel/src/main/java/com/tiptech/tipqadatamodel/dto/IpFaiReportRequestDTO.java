// LINT_TAG EEC99088210C04F54C1C9FF40B31C20891DEDB71DE1AE2181AAC912F01977DF5
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;

public class IpFaiReportRequestDTO {
    private String businessUnit;
    private String loginId;
    private Long ipsn;
    private boolean printAttach;
    private String partNumber;
    private String partRevision;
    @JsonDeserialize(using= JsonDateDeserializer.class)
    @JsonSerialize(using= JsonDateSerializer.class)
    private Date firstDateFrom;
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @JsonSerialize(using=JsonDateSerializer.class)
    private Date firstDateTo;
    private String serialNum;
    private String reviewedBy;
    private String mfgProcessRef;
    private String workOrder;

    public IpFaiReportRequestDTO() {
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

    public Long getIpsn() {
        return ipsn;
    }

    public void setIpsn(Long ipsn) {
        this.ipsn = ipsn;
    }

    public boolean isPrintAttach() {
        return printAttach;
    }

    public void setPrintAttach(boolean printAttach) {
        this.printAttach = printAttach;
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

    public String getMfgProcessRef() {
        return mfgProcessRef;
    }

    public void setMfgProcessRef(String mfgProcessRef) {
        this.mfgProcessRef = mfgProcessRef;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }
}
