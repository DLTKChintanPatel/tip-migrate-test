/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author SriHarsha
 */
public class GtTstStationResponseListDTO extends BaseDTO {

    private List<GtTstStationResponseDTO> GtTstStationList;

    /**
     * @return the GtTstStationList
     */
    public List<GtTstStationResponseDTO> getGtTstStationList() {
        return GtTstStationList;
    }

    /**
     * @param GtTstStationList the GtTstStationList to set
     */
    public void setGtTstStationList(List<GtTstStationResponseDTO> GtTstStationList) {
        this.GtTstStationList = GtTstStationList;
    }

   
}
