package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Anand
 */
public class SFEToolUsageRequestDTO extends BaseDTO{
    private String businessUnit;
    private String snsn;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSnsn() {
        return snsn;
    }

    public void setSnsn(String snsn) {
        this.snsn = snsn;
    }

   
}
