//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ComponentPartFromBOMDTO;
import java.util.List;

public class ComponentPartFromBOMResponseDTO extends BaseDTO{

    private List<ComponentPartFromBOMDTO> componentParts;

    public List<ComponentPartFromBOMDTO> getComponentParts() {
        return componentParts;
    }

    public void setComponentParts(List<ComponentPartFromBOMDTO> componentParts) {
        this.componentParts = componentParts;
    }
}
