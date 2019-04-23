
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;

/**
 *
 * @author Anand
 */
public class IpCustomDataGetRequestDTO {
    private List<Long> elementId;
    private long ipsn;
    private String businessUnit;

    public List<Long> getElementId() {
        return elementId;
    }

    public void setElementId(List<Long> elementId) {
        this.elementId = elementId;
    }

    public long getIpsn() {
        return ipsn;
    }

    public void setIpsn(long ipsn) {
        this.ipsn = ipsn;
    }
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    public boolean validate() throws Exception {
        boolean result;
        if (this.getIpsn() == 0 && StringHelper.isNullorEmpty(this.getBusinessUnit())) {
            String message = "IP custom element get saved data request expects a value for the following : \nReceived the values :"
                    +"\nIPSN : " + this.getIpsn()
                    +"\nbusinessUnit : " + this.getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        return result;
    }
}
