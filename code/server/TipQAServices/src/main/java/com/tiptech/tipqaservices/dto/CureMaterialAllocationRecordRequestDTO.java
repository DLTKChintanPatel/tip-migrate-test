// LINT_TAG 32EA342D81E113FD14691A68B4ADBBC7192A5D7C952BB6126085F25D161744B0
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
