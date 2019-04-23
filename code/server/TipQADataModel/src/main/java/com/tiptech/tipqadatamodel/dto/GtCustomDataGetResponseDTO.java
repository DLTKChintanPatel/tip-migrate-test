
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GtCustomData;
import java.util.List;

/**
 *
 * @author Anand
 */
public class GtCustomDataGetResponseDTO extends BaseDTO{
    private List<GtCustomData> customElementsData;

    public List<GtCustomData> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<GtCustomData> customElementsData) {
        this.customElementsData = customElementsData;
    }
    
}
