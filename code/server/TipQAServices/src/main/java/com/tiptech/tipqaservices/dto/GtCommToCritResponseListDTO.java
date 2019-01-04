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
 * @author Pankaj
 */
public class GtCommToCritResponseListDTO extends BaseDTO {
 
    List<GtCommToCritResponseDTO> gtCommToCritList;
    
    public List<GtCommToCritResponseDTO> getGtCommToCritList(){
    
        return gtCommToCritList;
    }
    
    public void setGtCommToCritList(List<GtCommToCritResponseDTO> gtCommToCritList){
        
        this.gtCommToCritList=gtCommToCritList;
    }
    
}
