// LINT_TAG DE1FD03F699E409DB47291A36AC258B4EA27FD9BAEE1DFD6333AB2B307D8C1CB
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

public class MtbfSegmentDataResultDTO extends MtbfReportingResultDTO{
    String defectCode;
    long snLogEventPk;
    long elementId;
    BigDecimal numberValue;
    String businessUnit;
    Date customDataDateModified;
    String elementType;

    public String getDefectCode() {
        return defectCode;
    }

    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
    }

    public long getSnLogEventPk() {
        return snLogEventPk;
    }

    public void setSnLogEventPk(long snLogEventPk) {
        this.snLogEventPk = snLogEventPk;
    }

    public long getElementId() {
        return elementId;
    }

    public void setElementId(long elementId) {
        this.elementId = elementId;
    }

    public BigDecimal getNumberValue() {
        return numberValue;
    }

    public void setNumberValue(BigDecimal numberValue) {
        this.numberValue = numberValue;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Date getCustomDataDateModified() {
        return customDataDateModified;
    }

    public void setCustomDataDateModified(Date customDataDateModified) {
        this.customDataDateModified = customDataDateModified;
    }

    public String getElementType() {
        return elementType;
    }

    public void setElementType(String elementType) {
        this.elementType = elementType;
    }
}
