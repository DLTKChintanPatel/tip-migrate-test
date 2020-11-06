// LINT_TAG 1BD20DD2E35D446A0CA7461285C3F7E729D6D924AD38167EAE3B7DE0957B8487
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

public class IpSkipLotListRequestDTO extends BaseRequestDTO {
    private String partNumber;
    private String operationCode;
    private String partRevision;
    private String partGroup;
    private Long lotsSkipped;
    private Long currentSkipped;
    private Long qualLotsReq;
    private Long qualLotsCompl;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date lastSkipDate;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date lastInspection;
    private Long overrideDays;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date lastSkipDateFrom;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date lastSkipDateTo;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date lastInspectionFrom;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date lastInspectionTo;

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public Long getLotsSkipped() {
        return lotsSkipped;
    }

    public void setLotsSkipped(Long lotsSkipped) {
        this.lotsSkipped = lotsSkipped;
    }

    public Long getCurrentSkipped() {
        return currentSkipped;
    }

    public void setCurrentSkipped(Long currentSkipped) {
        this.currentSkipped = currentSkipped;
    }

    public Long getQualLotsReq() {
        return qualLotsReq;
    }

    public void setQualLotsReq(Long qualLotsReq) {
        this.qualLotsReq = qualLotsReq;
    }

    public Long getQualLotsCompl() {
        return qualLotsCompl;
    }

    public void setQualLotsCompl(Long qualLotsCompl) {
        this.qualLotsCompl = qualLotsCompl;
    }

    public Date getLastSkipDate() {
        return lastSkipDate;
    }

    public void setLastSkipDate(Date lastSkipDate) {
        this.lastSkipDate = lastSkipDate;
    }

    public Date getLastInspection() {
        return lastInspection;
    }

    public void setLastInspection(Date lastInspection) {
        this.lastInspection = lastInspection;
    }

    public Long getOverrideDays() {
        return overrideDays;
    }

    public void setOverrideDays(Long overrideDays) {
        this.overrideDays = overrideDays;
    }

    public Date getLastSkipDateFrom() {
        return lastSkipDateFrom;
    }

    public void setLastSkipDateFrom(Date lastSkipDateFrom) {
        this.lastSkipDateFrom = lastSkipDateFrom;
    }

    public Date getLastSkipDateTo() {
        return lastSkipDateTo;
    }

    public void setLastSkipDateTo(Date lastSkipDateTo) {
        this.lastSkipDateTo = lastSkipDateTo;
    }

    public Date getLastInspectionFrom() {
        return lastInspectionFrom;
    }

    public void setLastInspectionFrom(Date lastInspectionFrom) {
        this.lastInspectionFrom = lastInspectionFrom;
    }

    public Date getLastInspectionTo() {
        return lastInspectionTo;
    }

    public void setLastInspectionTo(Date lastInspectionTo) {
        this.lastInspectionTo = lastInspectionTo;
    }
}
