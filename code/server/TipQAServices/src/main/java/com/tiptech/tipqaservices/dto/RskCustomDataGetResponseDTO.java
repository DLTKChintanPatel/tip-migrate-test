// LINT_TAG 55D23772A9B1B40E1339B4981498BADB1D47F2119ECDEF9962E54914B7BCA941
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RskCustomData;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.interfaces.CustomData;

import java.util.ArrayList;
import java.util.List;

public class RskCustomDataGetResponseDTO extends BaseDTO {
    private List<RskCustomData> customElementsData;

    public RskCustomDataGetResponseDTO() {
    }

    public List<RskCustomData> getCustomElementsData() {
        return customElementsData;
    }

    public List<CustomData> getInterfaceCustomData(){
        List<CustomData> customDataList = new ArrayList<>();
        for(RskCustomData rskCustomData : customElementsData){
            customDataList.add(rskCustomData);
        }
        return customDataList;
    }

    public void setCustomElementsData(List<RskCustomData> customElementsData) {
        this.customElementsData = customElementsData;
    }
}
