// LINT_TAG 196307168D4D575E9113C468DA13A788ABDC544B77463CA9EAF985F19C8C9C46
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
    private Long overrideDays;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date lastSkipDate;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date lastInspection;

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

    public Long getOverrideDays() {
        return overrideDays;
    }

    public void setOverrideDays(Long overrideDays) {
        this.overrideDays = overrideDays;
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
}
