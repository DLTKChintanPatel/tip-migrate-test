// LINT_TAG CEA7C8C17E47A51405B3C28D3C1FD37879C2AF3D2FFF4EDE7219CA666EB2519E
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

public class FmeDetectionControl extends DomainBase {
    private long fmeDetectionControlPk;
    private String detectionControl;
    @JsonProperty("RStatus")
    private String RStatus;
    private String businessUnit;
    private String revisedBy;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date dateRevised;

    public FmeDetectionControl() {
    }
    
    public long getFmeDetectionControlPk() {
        return fmeDetectionControlPk;
    }

    public void setFmeDetectionControlPk(long fmeDetectionControlPk) {
        this.fmeDetectionControlPk = fmeDetectionControlPk;
    }

    public String getDetectionControl() {
        return detectionControl;
    }

    public void setDetectionControl(String detectionControl) {
        this.detectionControl = detectionControl;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }
}
