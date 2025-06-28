
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;

/**
 *
 * @author Anand
 */
public class RiCustomDataGetRequestDTO {
    private List<Long> elementId;
    private long risn;
    private String businessUnit;
    private String screenName;

    public List<Long> getElementId() {
        return elementId;
    }

    public void setElementId(List<Long> elementId) {
        this.elementId = elementId;
    }

    public long getRisn() {
        return risn;
    }

    public void setRisn(long risn) {
        this.risn = risn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    public String getScreenName() { return screenName; }

    public void setScreenName(String screenName) { this.screenName = screenName; }
    
    public boolean validate() throws Exception {
        boolean result;
        if (this.getRisn() == 0 && StringHelper.isNullorEmpty(this.getBusinessUnit())) {
            String message = "IP custom element get saved data request expects a value for the following : \nReceived the values :"
                    +"\nRISN : " + this.getRisn()
                    +"\nbusinessUnit : " + this.getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        return result;
    }
}
