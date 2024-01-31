/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author avmin
 */
public class SnProcResponseDTO extends BaseDTO{
    private List<SnTransSnDTO> snTransSnDTOList;
    private boolean isSuccess;
    
    public SnProcResponseDTO(){
        snTransSnDTOList = new ArrayList<>();
        isSuccess = true;
    }

    public List<SnTransSnDTO> getSnTransSnDTOList() {
        return snTransSnDTOList;
    }

    public void setSnTransSnDTOList(List<SnTransSnDTO> snTransSnDTOList) {
        this.snTransSnDTOList = snTransSnDTOList;
    }
    
    public boolean isIsSuccess() {
        return isSuccess;
    }

    public void setIsSuccess(boolean isSuccess) {
        this.isSuccess = isSuccess;
    }

}
