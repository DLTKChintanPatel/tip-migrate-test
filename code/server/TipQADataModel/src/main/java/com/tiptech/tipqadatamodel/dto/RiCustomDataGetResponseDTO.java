
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.IpCustomData;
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
