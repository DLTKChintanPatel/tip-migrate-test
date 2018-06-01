/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;
import java.util.Set;

/**
 *
 * @author rs
 */
public class SFEClockOnValidationsResponseDTO extends BaseDTO{
    private List<String> openNcList;
    private Set<String> compPriorSerial;

    public List<String> getOpenNcList() {
        return openNcList;
    }

    public void setOpenNcList(List<String> openNcList) {
        this.openNcList = openNcList;
    }

    public Set<String> getCompPriorSerial() {
        return compPriorSerial;
    }

    public void setCompPriorSerial(Set<String> compPriorSerial) {
        this.compPriorSerial = compPriorSerial;
    }


        
}
