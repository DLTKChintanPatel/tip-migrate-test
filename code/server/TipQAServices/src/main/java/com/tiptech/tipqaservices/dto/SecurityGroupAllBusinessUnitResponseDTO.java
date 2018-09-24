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
