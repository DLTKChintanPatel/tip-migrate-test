//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dto;

public class ViewConfigurationDTO {

    private Long levelNumber;
    private Long ulsn;
    private Long parentUlsn;
    private String serialNumber;
    private String partNumber;
    private String lotCode;
    private String heatCode;
    private String llRefDesignator;
    private String ncnumber;
    private String ncStatus;
    private String isConfigComplete;
    
    public Long getLevelNumber() {
        return levelNumber;
    }

    public void setLevelNumber(Long levelNumber) {
        this.levelNumber = levelNumber;
    }

    public Long getUlsn() {
        return ulsn;
    }

    public void setUlsn(Long ulsn) {
        this.ulsn = ulsn;
    }

    public Long getParentUlsn() {
        return parentUlsn;
    }

    public void setParentUlsn(Long parentUlsn) {
        this.parentUlsn = parentUlsn;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getHeatCode() {
        return heatCode;
    }

    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }

    public String getLlRefDesignator() {
        return llRefDesignator;
    }

    public void setLlRefDesignator(String llRefDesignator) {
        this.llRefDesignator = llRefDesignator;
    }

    public String getNcnumber() {
        return ncnumber;
    }

    public void setNcnumber(String ncnumber) {
        this.ncnumber = ncnumber;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getIsConfigComplete() {
        return isConfigComplete;
    }

    public void setIsConfigComplete(String isConfigComplete) {
        this.isConfigComplete = isConfigComplete;
    }
}
