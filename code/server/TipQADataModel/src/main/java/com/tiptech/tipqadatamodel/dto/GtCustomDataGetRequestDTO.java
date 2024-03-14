// LINT_TAG AB8F1A83B53A3F5FA3D2ACB805D0B50A0A2986348E67EFABA8AB5D012CA6426E

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;

/**
 *
 * @author Anand
 */
public class GtCustomDataGetRequestDTO {
    private List<Long> elementId;
    private String toolNum;
    private String screenName;
    private String businessUnit;

    public List<Long> getElementId() {
        return elementId;
    }

    public void setElementId(List<Long> elementId) {
        this.elementId = elementId;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    public boolean validate() throws Exception {
        boolean result;
        if (StringHelper.isNullorEmpty(this.getToolNum()) && StringHelper.isNullorEmpty(this.getScreenName()) && StringHelper.isNullorEmpty(this.getBusinessUnit())) {
            String message = "DM custom element get saved data request expects a value for the following : \nReceived the values :"
                    +"\nToolNum : " + this.getToolNum()
                    +"\nbusinessUnit : " + this.getBusinessUnit()
                    +"\nscreenName : " + this.getScreenName();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        return result;
    }
}
