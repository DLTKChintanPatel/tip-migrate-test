// LINT_TAG C86980DDEA42FF81186D3FE413D1C21DE2AED9BF95FEFF7CDFD08F2D28973E9C
package com.tiptech.tipqadatamodel.dto;


import java.math.BigDecimal;
import java.math.RoundingMode;

import static java.util.Objects.isNull;

public class MtbfReportingResultDTO {
    private String partNumber;
    private String serialNumber;
    private String eventType;
    private String segmentName;
    private BigDecimal beforeInterval;
    private BigDecimal afterInterval;
    private BigDecimal totalInterval;
    private BigDecimal defectCount;
    private BigDecimal mtbf;

    public MtbfReportingResultDTO() {}

    public MtbfReportingResultDTO(MtbfSegmentDataResultDTO dto) {
        setPartNumber(dto.getPartNumber());
        setSerialNumber(dto.getSerialNumber());
        setEventType(dto.getEventType());
        setSegmentName(dto.getSegmentName());
        setBeforeInterval(dto.getBeforeInterval());
        setAfterInterval(dto.getAfterInterval());
        setDefectCount(dto.getDefectCount() == null ? BigDecimal.ZERO: dto.getDefectCount());
        if (!isNull(getAfterInterval()) && !isNull(getBeforeInterval())) {
            setTotalInterval(getAfterInterval().subtract(getBeforeInterval()));
        } else {
            setTotalInterval(null);
        }
        if (!isNull(getTotalInterval())&& getDefectCount().compareTo(BigDecimal.ZERO) > 0) {
            setMtbf(getTotalInterval().divide(defectCount, 4, RoundingMode.HALF_EVEN));
        } else {
            setMtbf(null);
        }
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getEventType() {
        return eventType;
    }

    public void setEventType(String eventType) {
        this.eventType = eventType;
    }

    public String getSegmentName() {
        return segmentName;
    }

    public void setSegmentName(String segmentName) {
        this.segmentName = segmentName;
    }

    public BigDecimal getBeforeInterval() {
        return beforeInterval;
    }

    public void setBeforeInterval(BigDecimal beforeInterval) {
        this.beforeInterval = beforeInterval;
    }

    public BigDecimal getAfterInterval() {
        return afterInterval;
    }

    public void setAfterInterval(BigDecimal afterInterval) {
        this.afterInterval = afterInterval;
    }

    public BigDecimal getTotalInterval() {
        return totalInterval;
    }

    public void setTotalInterval(BigDecimal totalInterval) {
        this.totalInterval = totalInterval;
    }

    public BigDecimal getDefectCount() {
        return defectCount;
    }

    public void setDefectCount(BigDecimal defectCount) {
        this.defectCount = defectCount;
    }

    public BigDecimal getMtbf() {
        return mtbf;
    }

    public void setMtbf(BigDecimal mtbf) {
        this.mtbf = mtbf;
    }
}
