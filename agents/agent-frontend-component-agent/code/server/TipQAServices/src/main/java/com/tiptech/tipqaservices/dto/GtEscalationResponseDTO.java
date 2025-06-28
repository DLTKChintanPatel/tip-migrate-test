// LINT_TAG CBBF65644086A222BE7B061D66E4C7ACA1CC0FBB60D9D15FFC7A0C5AA9031F88
package com.tiptech.tipqaservices.dto;



import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.GtPreventMaintenance;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;
import java.util.List;

public class GtEscalationResponseDTO extends BaseDTO {

    private List<GtMasterResponseDTO> gtMasterResponseList;
    GtMasterResponseDTO gtMasterResponse;
    private List<GtPreventMaintenance> gtPreventMaintenances;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date escCalibDate;
    private String escCalibLoginid;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date escTransDate;
    private String escTransLoginid;
    private String toolNum;



    public List<GtMasterResponseDTO> getGtMasterResponseList() {
        return gtMasterResponseList;
    }

    public void setGtMasterResponseList(List<GtMasterResponseDTO> gtMasterResponseList) {
        this.gtMasterResponseList = gtMasterResponseList;
    }

    public List<GtPreventMaintenance> getGtPreventMaintenances() {
        return gtPreventMaintenances;
    }

    public void setGtPreventMaintenances(List<GtPreventMaintenance> gtPreventMaintenances) {
        this.gtPreventMaintenances = gtPreventMaintenances;
    }
    public GtMasterResponseDTO getGtMasterResponse() {
        return gtMasterResponse;
    }

    public void setGtMasterResponse(GtMasterResponseDTO gtMasterResponse) {
        this.gtMasterResponse = gtMasterResponse;
    }
    public Date getEscCalibDate() {
        return escCalibDate;
    }
    public void setEscCalibDate(Date escCalibDate) {
        this.escCalibDate = escCalibDate;
    }
    public String getEscCalibLoginid() {
        return escCalibLoginid;
    }
    public void setEscCalibLoginid(String escCalibLoginid) {
        this.escCalibLoginid = escCalibLoginid;
    }
    public Date getEscTransDate() {
        return escTransDate;
    }
    public void setEscTransDate(Date escTransDate) {
        this.escTransDate = escTransDate;
    }
    public String getEscTransLoginid() {
        return escTransLoginid;
    }
    public void setEscTransLoginid(String escTransLoginid) {
        this.escTransLoginid = escTransLoginid;
    }

    public String getToolNum() {
        return toolNum;
    }
    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }
    @Override
    public String toString() {
        return "GtEscalationResponseDTO{" +
                "gtMasterResponseList=" + gtMasterResponseList +
                ", gtPreventMaintenances=" + gtPreventMaintenances +
                '}';
    }
}
