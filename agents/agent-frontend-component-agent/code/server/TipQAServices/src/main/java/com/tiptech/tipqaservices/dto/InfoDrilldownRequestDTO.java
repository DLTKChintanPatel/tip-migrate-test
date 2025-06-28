// LINT_TAG 2AB09F08819B56A4C3E599B7EAE4BB8B669800E226BEF9AC4EE4DA772E63FB73
package com.tiptech.tipqaservices.dto;
import com.tiptech.tipqadatamodel.util.EnumTypes.INFO_DRILLDOWN_TYPE;
/**
 *
 * @author rjw
 */
public class InfoDrilldownRequestDTO {
    private String drilldownValue;
    //added for supplier site code relation
    private String drilldownValue2;
    private long drilldownSn;
    private String businessUnit;
    private INFO_DRILLDOWN_TYPE drilldownType;

    public String getDrilldownValue2() {
        return drilldownValue2;
    }

    public void setDrilldownValue2(String drilldownValue2) {
        this.drilldownValue2 = drilldownValue2;
    }

    public String getDrilldownValue() {
        return drilldownValue;
    }

    public void setDrilldownValue(String drilldownValue) {
        this.drilldownValue = drilldownValue;
    }

    public long getDrilldownSn() {
        return drilldownSn;
    }

    public void setDrilldownSn(long drilldownSn) {
        this.drilldownSn = drilldownSn;
    }
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public INFO_DRILLDOWN_TYPE getDrilldownType() {
        return drilldownType;
    }

    public void setDrilldownType(INFO_DRILLDOWN_TYPE drilldownType) {
        this.drilldownType = drilldownType;
    }
    
    public boolean validate() throws Exception {
        boolean result;
        if (this.getBusinessUnit() == null || (this.getDrilldownValue() == null && this.getDrilldownSn() == 0)) {
            String message = "InfoDrilldown request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit() + " :\nDrilldownValue : " + getDrilldownValue() + " :\nDrilldownSn : " + String.valueOf(getDrilldownSn());
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
    
}
