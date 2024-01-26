// LINT_TAG 55A24C9A45E651ABA7A52DA623D4B3EC82CF1FE4A8A6E84F212B7A1092661175
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmeCustomData;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.interfaces.CustomData;

import java.util.ArrayList;
import java.util.List;

public class FmeCustomDataGetResponseDTO extends BaseDTO {
    private List<FmeCustomData> customElementsData;

    public FmeCustomDataGetResponseDTO() {
    }

    public List<FmeCustomData> getCustomElementsData() {
        return customElementsData;
    }

    public List<CustomData> getInterfaceCustomData(){
        List<CustomData> customDataList = new ArrayList<>();
        for(FmeCustomData fmeCustomData : customElementsData){
            customDataList.add(fmeCustomData);
        }
        return customDataList;
    }

    public void setCustomElementsData(List<FmeCustomData> customElementsData) {
        this.customElementsData = customElementsData;
    }
}
