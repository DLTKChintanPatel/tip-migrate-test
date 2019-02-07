// LINT_TAG 10A49C1124404F0EA1D41C5B60D68B5FA024AF325F75028198ECC3520B76C669
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiPriorityWithNamesDTO;
import java.util.List;

/**
 *
 * @author tab
 */
public class RiPriorityListResponseDTO extends BaseRequestDTO {
    private List<RiPriorityWithNamesDTO> riPriorityList;

    public List<RiPriorityWithNamesDTO> getRiPriorityList() {
        return riPriorityList;
    }

    public void setRiPriorityList(List<RiPriorityWithNamesDTO> riPriorityList) {
        this.riPriorityList = riPriorityList;
    }

    @Override
    public String toString() {
        return "RiPriorityListResponseDTO{" + "riPriorityList=" + riPriorityList + '}';
    }
    
}
