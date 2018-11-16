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
public class GtLocationResponseListDTO extends BaseDTO{
    
    List<GtLocationResponseDTO> gtLocationList;

    public List<GtLocationResponseDTO> getGtLocationList() {
        return gtLocationList;
    }

    public void setGtLocationList(List<GtLocationResponseDTO> gtLocationList) {
        this.gtLocationList = gtLocationList;
    }
    
    
}
