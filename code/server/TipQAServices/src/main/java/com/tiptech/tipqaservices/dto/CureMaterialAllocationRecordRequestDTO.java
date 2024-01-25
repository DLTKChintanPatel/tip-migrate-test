// LINT_TAG E8629757BA4956607687474C8BC03B200040866E6682F85D7330B3936F77B4ED
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.MaterialAllocationDTO;
import java.util.List;

public class CureMaterialAllocationRecordRequestDTO extends BaseRequestDTO {

    private List<MaterialAllocationDTO> materialAllocationList;
    private List<MaterialAllocationDTO> deletedList;
    private String ovenAutoclave;
    private Long elementId;
    private List<MaterialExpirSupOverrideDTO> materialExpirSupOverrides;
    
    public List<MaterialAllocationDTO> getMaterialAllocationList() {
        return materialAllocationList;
    }

    public void setMaterialAllocationList(List<MaterialAllocationDTO> materialAllocationList) {
        this.materialAllocationList = materialAllocationList;
    }

    public String getOvenAutoclave() {
        return ovenAutoclave;
    }

    public void setOvenAutoclave(String ovenAutoclave) {
        this.ovenAutoclave = ovenAutoclave;
    }

    public Long getElementId() {
        return elementId;
    }

    public void setElementId(Long elementId) {
        this.elementId = elementId;
    }

    public List<MaterialAllocationDTO> getDeletedList() {
        return deletedList;
    }

    public void setDeletedList(List<MaterialAllocationDTO> deletedList) {
        this.deletedList = deletedList;
    }

    public List<MaterialExpirSupOverrideDTO> getMaterialExpirSupOverrides() {
        return materialExpirSupOverrides;
    }

    public void setMaterialExpirSupOverrides(List<MaterialExpirSupOverrideDTO> materialExpirSupOverrides) {
        this.materialExpirSupOverrides = materialExpirSupOverrides;
    }
}
