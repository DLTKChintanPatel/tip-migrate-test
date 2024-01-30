/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SnUpperLevelDTO;
import java.util.List;


public class TcConfigListResponseDTO extends BaseDTO{
    
    private List<SnUpperLevelDTO> tcList;

    public List<SnUpperLevelDTO> getTcList() {
        return tcList;
    }

    public void setTcList(List<SnUpperLevelDTO> tcList) {
        this.tcList = tcList;
    }
    
}
