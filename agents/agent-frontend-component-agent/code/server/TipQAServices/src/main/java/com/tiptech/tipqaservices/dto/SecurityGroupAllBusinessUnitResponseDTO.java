// LINT_TAG 399F7915C9BB8158CFCC5FC1BA6A49AEA4F9902577F35B5FB90FB1C33A527F6A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.SecurityGroupAllBusinessUnitsDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class SecurityGroupAllBusinessUnitResponseDTO extends BaseDTO{
    List<SecurityGroupAllBusinessUnitsDTO> allBusinessUnitsData;

    public SecurityGroupAllBusinessUnitResponseDTO() {
    }

    public List<SecurityGroupAllBusinessUnitsDTO> getAllBusinessUnitsData() {
        return allBusinessUnitsData;
    }

    public void setAllBusinessUnitsData(List<SecurityGroupAllBusinessUnitsDTO> allBusinessUnitsData) {
        this.allBusinessUnitsData = allBusinessUnitsData;
    }

}
