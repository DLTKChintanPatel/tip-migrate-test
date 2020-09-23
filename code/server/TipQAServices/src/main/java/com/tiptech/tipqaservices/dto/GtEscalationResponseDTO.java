package com.tiptech.tipqaservices.dto;



import com.tiptech.tipqadatamodel.domain.GtPreventMaintenance;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class GtEscalationResponseDTO extends BaseDTO {

    private List<GtMasterResponseDTO> gtMasterResponseList;
    private List<GtPreventMaintenance> gtPreventMaintenances;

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

    @Override
    public String toString() {
        return "GtEscalationResponseDTO{" +
                "gtMasterResponseList=" + gtMasterResponseList +
                ", gtPreventMaintenances=" + gtPreventMaintenances +
                '}';
    }
}
