// LINT_TAG 3633BF9E303D56431B28ABD3503754A98EF4A4153443E3E601EEF66BD8BFD037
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
