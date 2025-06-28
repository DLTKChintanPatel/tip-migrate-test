/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Anand
 */
public class WoOpStepRelResponseDTO  extends BaseDTO{
    
    private List<WoOpStepResultTextDTO> woOpStepList;

//    public List<WoOpStepResultDTO> getWoOpStepList() {
//        return woOpStepList;
//    }
//
//    public void setWoOpStepList(List<WoOpStepResultDTO> woOpStepList) {
//        this.woOpStepList = woOpStepList;
//    }

    public List<WoOpStepResultTextDTO> getWoOpStepList() {
        return woOpStepList;
    }

    public void setWoOpStepList(List<WoOpStepResultTextDTO> woOpStepList) {
        this.woOpStepList = woOpStepList;
    }
    
}
