//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ComponentPartFromBOMDTO;
import java.util.List;

public class ComponentPartFromBOMResponseDTO extends BaseDTO{

    private List<ComponentPartFromBOMDTO> ComponentParts;

    public List<ComponentPartFromBOMDTO> getComponentParts() {
        return ComponentParts;
    }

    public void setComponentParts(List<ComponentPartFromBOMDTO> ComponentParts) {
        this.ComponentParts = ComponentParts;
    }
}
