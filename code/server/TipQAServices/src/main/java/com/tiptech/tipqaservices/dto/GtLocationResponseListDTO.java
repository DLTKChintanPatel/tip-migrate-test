// LINT_TAG 39CA82F61D84B3D29ABD37F304392C68E2C0F378A89B6DD4E578807A5681CDFC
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
