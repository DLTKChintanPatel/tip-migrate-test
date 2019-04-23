
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AmCustomData;
import java.util.List;

/**
 *
 * @author Anand
 */
public class AmCustomDataGetResponseDTO extends BaseDTO{
    private List<AmCustomData> customElementsData;

    public List<AmCustomData> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<AmCustomData> customElementsData) {
        this.customElementsData = customElementsData;
    }

}
