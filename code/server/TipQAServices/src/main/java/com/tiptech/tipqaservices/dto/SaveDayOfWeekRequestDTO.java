// LINT_TAG 4185489616BEF3A2FDC70B432D2E48312F5397B1676E7CA02EA012873858E44A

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
