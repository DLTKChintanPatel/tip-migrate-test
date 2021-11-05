// LINT_TAG 24FDCC83CB0F85982EBF0011FEA1BDA0A609E4CE5C0D40EB13ACDEC24D3CD90E
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.math.RoundingMode;

public class MtbfReportingResultDTO {
    private String partNumber;
    private String serialNumber;
    private String eventType;
    private String segmentName;
    private Long beforeInterval;
    private Long afterInterval;
    private Long totalInterval;
    private Long defectCount;
    private BigDecimal mtbf;

    public MtbfReportingResultDTO(Object[] item) {
        int index = 0;
        setPartNumber((String) item[index++]);
        setSerialNumber((String) item[index++]);
        setEventType((String) item[index++]);
        setSegmentName((String) item[index++]);
        index++;
        setBeforeInterval(((Number) item[index++]).longValue());
        setAfterInterval(((Number) item[index++]).longValue());
        setDefectCount(((Number) item[index++]).longValue());
        setTotalInterval(getAfterInterval() - getBeforeInterval());
        if (getDefectCount() > 0) {
            setMtbf(BigDecimal.valueOf(afterInterval).subtract(BigDecimal.valueOf(beforeInterval)).divide(BigDecimal.valueOf(defectCount), 4, RoundingMode.HALF_EVEN));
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

    public Long getBeforeInterval() {
        return beforeInterval;
    }

    public void setBeforeInterval(Long beforeInterval) {
        this.beforeInterval = beforeInterval;
    }

    public Long getAfterInterval() {
        return afterInterval;
    }

    public void setAfterInterval(Long afterInterval) {
        this.afterInterval = afterInterval;
    }

    public Long getTotalInterval() {
        return totalInterval;
    }

    public void setTotalInterval(Long totalInterval) {
        this.totalInterval = totalInterval;
    }

    public Long getDefectCount() {
        return defectCount;
    }

    public void setDefectCount(Long defectCount) {
        this.defectCount = defectCount;
    }

    public BigDecimal getMtbf() {
        return mtbf;
    }

    public void setMtbf(BigDecimal mtbf) {
        this.mtbf = mtbf;
    }
}
