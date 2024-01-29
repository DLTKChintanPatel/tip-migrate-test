/*
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Paul
 */
public class AsBuiltLlInfoDTO {

    private int level;
    private long llsn;
    private String serialNumber;
    private String partNumber;
    private String critCode;
    private String refDesignator;
    private String designRevision;
    private String partRevision;
    private String description;
    private String capture;

    public AsBuiltLlInfoDTO() {
    }

    public int getLevel() {
        return level;
    }

    public void setLevel(int level) {
        this.level = level;
    }

    public long getLlsn() {
        return llsn;
    }

    public void setLlsn(long llsn) {
        this.llsn = llsn;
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

    public String getRefDesignator() {
        return refDesignator;
    }

    public void setRefDesignator(String refDesignator) {
        this.refDesignator = refDesignator;
    }

    public String getDesignRevision() {
        return designRevision;
    }

    public void setDesignRevision(String designRevision) {
        this.designRevision = designRevision;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getCapture() {
        return capture;
    }

    public void setCapture(String capture) {
        this.capture = capture;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

}
