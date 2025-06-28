/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class FindFormPartCriticalityListResponseDTO extends BaseDTO {
    private List<FindFormPartCriticalityResponseDTO> partCriticalityList;

    public List<FindFormPartCriticalityResponseDTO> getPartCriticalityList() {
        return partCriticalityList;
    }

    public void setPartCriticalityList(List<FindFormPartCriticalityResponseDTO> partCriticalityList) {
        this.partCriticalityList = partCriticalityList;
    }
}
