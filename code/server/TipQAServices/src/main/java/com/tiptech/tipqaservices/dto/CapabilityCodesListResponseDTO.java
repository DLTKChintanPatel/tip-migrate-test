// LINT_TAG 7FEC475B46ADCAB00E9B195A018824BA4984BDC48B5B804254C99469ADF4C35C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SrPCodeStatus;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class CapabilityCodesListResponseDTO extends BaseDTO{
    
    List<SrPCodeStatus> capabilityCodes;

    public List<SrPCodeStatus> getCapabilityCodes() {
        return capabilityCodes;
    }

    public void setCapabilityCodes(List<SrPCodeStatus> capabilityCodes) {
        this.capabilityCodes = capabilityCodes;
    }

    @Override
    public String toString() {
        return "CapabilityCodesListResponseDTO{" + "capabilityCodes=" + capabilityCodes + '}';
    }
    
    
}
