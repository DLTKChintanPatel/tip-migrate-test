// LINT_TAG F9E4FC01803AA01AFC0238FC7F387B871D5C80391223018A920513EE5ED1EE6E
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
public class GtToolClassResponseListDTO extends BaseDTO {
    List<GtToolClassResponseDTO> gtToolClassList;

    public List<GtToolClassResponseDTO> getGtToolClassList() {
        return gtToolClassList;
    }

    public void setGtToolClassList(List<GtToolClassResponseDTO> gtToolClassList) {
        this.gtToolClassList = gtToolClassList;
    }
    
    
}
