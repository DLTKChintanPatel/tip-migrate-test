// LINT_TAG 1BE333F4CE56D032B27C38CCA5578F97C7D06FE9CA3CBDF176FFE901B6B46F5B

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiCustomData;
import java.util.List;

/**
 *
 * @author Anand
 */
public class RiCustomDataGetResponseDTO extends BaseDTO{
    private List<RiCustomData> customElementsData;

    public List<RiCustomData> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<RiCustomData> customElementsData) {
        this.customElementsData = customElementsData;
    }
    
}
