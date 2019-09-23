// LINT_TAG 910D7BC1AF695228E44AE8914A60B607733B14C25C3C36D3758E903539E136B0
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.AvailableMaterialRecordDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class AvailableMaterialResponseDTO extends BaseDTO {
    List <AvailableMaterialRecordDTO> availableMaterialList;

    public List<AvailableMaterialRecordDTO> getAvailableMaterialList() {
        return availableMaterialList;
    }

    public void setAvailableMaterialList(List<AvailableMaterialRecordDTO> availableMaterialList) {
        this.availableMaterialList = availableMaterialList;
    }
}
