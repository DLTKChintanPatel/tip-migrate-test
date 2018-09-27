// LINT_TAG E7AB0DB078FF9F2EB0645D82DF00927985615322BEF34F95B6FD6E41AC5D8F8C

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GAgeHours;

/**
 *
 * @author Anand
 */
public class SaveDayOfWeekRequestDTO {
    private GAgeHours gAgeHours;
    private String businessUnit;

    public GAgeHours getgAgeHours() {
        return gAgeHours;
    }

    public void setgAgeHours(GAgeHours gAgeHours) {
        this.gAgeHours = gAgeHours;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
      
}
