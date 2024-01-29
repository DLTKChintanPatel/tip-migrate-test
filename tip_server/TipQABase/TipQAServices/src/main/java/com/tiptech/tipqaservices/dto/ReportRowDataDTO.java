/*
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.LabelValuePairDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class ReportRowDataDTO {

    private String serialNumber;
    private String partNumber;
    private String critCode;
    private String partDescription;
    private String refDesignator;
    private String designRev;
    private String buildRev;
    private String dataCapture;
    
    public ReportRowDataDTO() {
        super();
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartDescription() {
        return partDescription;
    }

    public void setPartDescription(String partDescription) {
        this.partDescription = partDescription;
    }

    public String getRefDesignator() {
        return refDesignator;
    }

    public void setRefDesignator(String refDesignator) {
        this.refDesignator = refDesignator;
    }

    public String getDesignRev() {
        return designRev;
    }

    public void setDesignRev(String designRev) {
        this.designRev = designRev;
    }

    public String getBuildRev() {
        return buildRev;
    }

    public void setBuildRev(String buildRev) {
        this.buildRev = buildRev;
    }

    public String getDataCapture() {
        return dataCapture;
    }

    public void setDataCapture(String dataCapture) {
        this.dataCapture = dataCapture;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }
    
    @Override
    public String toString() {
        return "ReportRowDataDTO{" + "partNumber=" + partNumber + ", partDescription=" + partDescription + ", refDesignator=" + refDesignator + ", designRev=" + designRev + ", buildRev=" + buildRev + ", dataCapture=" + dataCapture + '}';
    }

    
    
}
