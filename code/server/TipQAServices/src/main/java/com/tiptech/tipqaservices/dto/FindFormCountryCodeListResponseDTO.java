// LINT_TAG 8635BF363D931F5C4909F6A20E21152816D6FA19AD86E0155CBE6DC8162CA1A0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCountryCode;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class FindFormCountryCodeListResponseDTO extends BaseDTO{
    private List<GCountryCode> gCountryCodeList;

    public List<GCountryCode> getgCountryCodeList() {
        return gCountryCodeList;
    }

    public void setgCountryCodeList(List<GCountryCode> gCountryCodeList) {
        this.gCountryCodeList = gCountryCodeList;
    }
    
}
