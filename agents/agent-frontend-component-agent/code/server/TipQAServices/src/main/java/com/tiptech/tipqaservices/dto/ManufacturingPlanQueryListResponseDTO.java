// LINT_TAG E27A372751B1C84BFCB77643D4373FDB3D5B41989AF97101C863FD6387AA3981
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ManufacturingPlanDTO;
import java.util.List;


public class ManufacturingPlanQueryListResponseDTO extends BaseDTO{
    private List<ManufacturingPlanDTO> manufacturingPlanList;

    public void setManufacturingPlanList(List<ManufacturingPlanDTO> manufacturingPlanList) {
        this.manufacturingPlanList = manufacturingPlanList;
    }

    public List<ManufacturingPlanDTO> getManufacturingPlanList() {
        return manufacturingPlanList;
    }
}
