// LINT_TAG 9B1BA42625AF569EA6DAC2F161CBCF27CFFD854C2C58370524C660B615E9E6DE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.MaterialAllocationDTO;
import java.util.List;

public class CureMaterialAllocationRecordRequestDTO extends BaseRequestDTO {

    private List<MaterialAllocationDTO> materialAllocationList;
    private String ovenAutoclave;
    private Long elementId;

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
}
