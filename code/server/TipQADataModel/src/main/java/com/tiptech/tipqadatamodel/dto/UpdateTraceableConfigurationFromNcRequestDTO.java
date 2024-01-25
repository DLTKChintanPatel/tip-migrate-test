// LINT_TAG DDC7A45F1D47B496ABB9B8B11FD638DF32C8AFCE6E28813692A5C2DD5FCE6BD1
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class UpdateTraceableConfigurationFromNcRequestDTO extends BaseRequestDTO {
    private long ulsn;
    private BigDecimal ulRev;
    private String subAssyPartNumber;
    private String subAssySerialNumber;
    private String replacePartNumber;
    private String replaceSerialNumber;
    private long ncsn;
    private String ncType;
    private Long ncTypeRev;
    private String ncBusinessUnit;
    private String updateOption;

    public long getUlsn() {
        return ulsn;
    }

    public void setUlsn(long ulsn) {
        this.ulsn = ulsn;
    }

    public BigDecimal getUlRev() {
        return ulRev;
    }

    public void setUlRev(BigDecimal ulRev) {
        this.ulRev = ulRev;
    }

    public String getSubAssyPartNumber() {
        return subAssyPartNumber;
    }

    public void setSubAssyPartNumber(String subAssyPartNumber) {
        this.subAssyPartNumber = subAssyPartNumber;
    }

    public String getSubAssySerialNumber() {
        return subAssySerialNumber;
    }

    public void setSubAssySerialNumber(String subAssySerialNumber) {
        this.subAssySerialNumber = subAssySerialNumber;
    }

    public String getReplacePartNumber() {
        return replacePartNumber;
    }

    public void setReplacePartNumber(String replacePartNumber) {
        this.replacePartNumber = replacePartNumber;
    }

    public String getReplaceSerialNumber() {
        return replaceSerialNumber;
    }

    public void setReplaceSerialNumber(String replaceSerialNumber) {
        this.replaceSerialNumber = replaceSerialNumber;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getNcType() {
        return ncType;
    }

    public void setNcType(String ncType) {
        this.ncType = ncType;
    }

    public Long getNcTypeRev() {
        return ncTypeRev;
    }

    public void setNcTypeRev(Long ncTypeRev) {
        this.ncTypeRev = ncTypeRev;
    }

    public String getNcBusinessUnit() {
        return ncBusinessUnit;
    }

    public void setNcBusinessUnit(String ncBusinessUnit) {
        this.ncBusinessUnit = ncBusinessUnit;
    }

    public String getUpdateOption() {
        return updateOption;
    }

    public void setUpdateOption(String updateOption) {
        this.updateOption = updateOption;
    }
}
