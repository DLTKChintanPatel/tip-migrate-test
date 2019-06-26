// LINT_TAG 4FB55B7431C1CC440A1C363953713C49BB19A5CBCFFD322A8AB72EE1E3E614DC
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.MaterialAllocationDTO;
import java.util.List;

public class CureMaterialAllocationRecordRequestDTO extends BaseRequestDTO {

    private List<MaterialAllocationDTO> materialAllocationList;
    private List<MaterialAllocationDTO> deletedList;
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

    public List<MaterialAllocationDTO> getDeletedList() {
        return deletedList;
    }

    public void setDeletedList(List<MaterialAllocationDTO> deletedList) {
        this.deletedList = deletedList;
    }
}
