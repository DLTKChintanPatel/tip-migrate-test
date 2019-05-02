
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.IpCustomData;
import java.util.List;

/**
 *
 * @author Anand
 */
public class IpCustomDataGetResponseDTO extends BaseDTO{
    private List<IpCustomData> customElementsData;

    public List<IpCustomData> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<IpCustomData> customElementsData) {
        this.customElementsData = customElementsData;
    }
    
}
