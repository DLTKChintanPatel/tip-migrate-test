
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DmCustomData;
import java.util.List;

/**
 *
 * @author Anand
 */
public class DmCustomDataGetResponseDTO extends BaseDTO{
    private List<DmCustomData> customElementsData;

    public List<DmCustomData> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<DmCustomData> customElementsData) {
        this.customElementsData = customElementsData;
    }

}
