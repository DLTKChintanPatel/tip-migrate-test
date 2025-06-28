// LINT_TAG 55D23772A9B1B40E1339B4981498BADB1D47F2119ECDEF9962E54914B7BCA941
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.interfaces.CustomData;

import java.util.ArrayList;
import java.util.List;

public class GenericCustomDataGetResponseDTO<T extends CustomData> extends BaseDTO {
    private List<T> customElementsData;

    public GenericCustomDataGetResponseDTO() {
    }

    public List<T> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<T> customElementsData) {
        this.customElementsData = customElementsData;
    }

    public List<CustomData> getInterfaceCustomData(){
        return new ArrayList<>(customElementsData);
    }
}
