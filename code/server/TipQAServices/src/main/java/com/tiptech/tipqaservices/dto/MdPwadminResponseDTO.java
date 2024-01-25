/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.MdPwadmin;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class MdPwadminResponseDTO extends BaseDTO{
    private MdPwadmin mdPwadmin;
    private String securityGroup;
    private String businessUnit;
    
    public MdPwadmin getMdPwadmin() {
        return mdPwadmin;
    }
    public void setMdPwadmin(MdPwadmin mdPwadmin) {
        this.mdPwadmin = mdPwadmin;
    }

    public String getSecurityGroup() {
        return securityGroup;
    }
    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }
    
    public String getBusinessUnit() {
        return businessUnit;
    }
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
