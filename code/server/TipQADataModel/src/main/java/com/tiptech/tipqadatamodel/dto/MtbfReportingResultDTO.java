// LINT_TAG B7606819E2F82DAF10C2017DEE7377E987314D74AF866901F4138207FB745F05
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

    public MtbfReportingResultDTO(Object[] item) {
        int index = 0;
        setPartNumber((String) item[index++]);
        setSerialNumber((String) item[index++]);
        setEventType((String) item[index++]);
        setSegmentName((String) item[index++]);
        index++;
        setBeforeInterval(!isNull(item[index]) ? new BigDecimal(((Number) item[index]).toString()) : null);
        index++;
        setAfterInterval(!isNull(item[index]) ? new BigDecimal(((Number) item[index]).toString()) : null);
        index++;
        setDefectCount(!isNull(item[index]) ? new BigDecimal(((Number) item[index]).toString()) : BigDecimal.ZERO);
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
