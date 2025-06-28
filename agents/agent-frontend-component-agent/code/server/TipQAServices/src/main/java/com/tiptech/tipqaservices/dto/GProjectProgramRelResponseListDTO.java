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
 * @author CSD5596
 */
public class GProjectProgramRelResponseListDTO extends BaseDTO{
    private List<GProjectProgramRelResponseDTO> getGprojectprogramRellist;

    /**
     * @return the getGprojectprogramRellist
     */
    public List<GProjectProgramRelResponseDTO> getGetGprojectprogramRellist() {
        return getGprojectprogramRellist;
    }

    /**
     * @param getGprojectprogramRellist the getGprojectprogramRellist to set
     */
    public void setGetGprojectprogramRellist(List<GProjectProgramRelResponseDTO> getGprojectprogramRellist) {
        this.getGprojectprogramRellist = getGprojectprogramRellist;
    }
    
    
    
    
    
}
