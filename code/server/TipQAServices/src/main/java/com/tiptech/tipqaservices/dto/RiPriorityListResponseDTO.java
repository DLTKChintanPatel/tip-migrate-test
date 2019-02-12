// LINT_TAG A2EB8DE81C02463A56A2D08381FDB3742E4D25CFE68C5A7A25E21776A3DB64E0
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
