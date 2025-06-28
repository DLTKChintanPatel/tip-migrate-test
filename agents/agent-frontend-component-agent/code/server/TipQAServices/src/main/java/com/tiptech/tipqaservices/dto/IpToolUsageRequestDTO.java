//mwi 4/14/2016 #31946
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class IpToolUsageRequestDTO extends BaseDTO{

    private String businessUnit;
//    private String critCode;
    private Long ipsn;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

//    public String getCritCode() {
//        return critCode;
//    }
//
//    public void setCritCode(String critCode) {
//        this.critCode = critCode;
//    }
    
    public Long getIpsn() {
        return ipsn;
    }

    public void setIpsn(Long ipsn) {
        this.ipsn = ipsn;
    }
}