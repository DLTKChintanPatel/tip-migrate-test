package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.math.BigDecimal;

public class UlLlDupCheckResponseDTO extends BaseDTO {

    private boolean result;
    private String ulSerialNumber;
    private String ulPartNumber;
    private BigDecimal ulRev;
    private String allowDupLlForAQty;
    private long allowDupLlForQty;
    private long duplicateCount;

    public boolean isResult() {
        return result;
    }

    public void setResult(boolean result) {
        this.result = result;
    }

    public String getUlSerialNumber() {
        return ulSerialNumber;
    }

    public void setUlSerialNumber(String ulSerialNumber) {
        this.ulSerialNumber = ulSerialNumber;
    }

    public String getUlPartNumber() {
        return ulPartNumber;
    }

    public void setUlPartNumber(String ulPartNumber) {
        this.ulPartNumber = ulPartNumber;
    }

    public BigDecimal getUlRev() {
        return ulRev;
    }

    public void setUlRev(BigDecimal ulRev) {
        this.ulRev = ulRev;
    }
    
    public String getAllowDupLlForAQty() {
        return allowDupLlForAQty;
    }

    public void setAllowDupLlForAQty(String allowDupLlForAQty) {
        this.allowDupLlForAQty = allowDupLlForAQty;
    }

    public long getAllowDupLlForQty() {
        return allowDupLlForQty;
    }

    public void setAllowDupLlForQty(long allowDupLlForQty) {
        this.allowDupLlForQty = allowDupLlForQty;
    }

    public long getDuplicateCount() {
        return duplicateCount;
    }

    public void setDuplicateCount(long duplicateCount) {
        this.duplicateCount = duplicateCount;
    }
}
