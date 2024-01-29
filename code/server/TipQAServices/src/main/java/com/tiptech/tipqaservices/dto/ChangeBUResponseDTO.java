/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.MasterBUDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class ChangeBUResponseDTO extends BaseDTO{
     private List<MasterBUDTO> masterBUList;

    public List<MasterBUDTO> getMasterBUList() {
        return masterBUList;
    }

    public void setMasterBUList(List<MasterBUDTO> masterBUList) {
        this.masterBUList = masterBUList;
    }
}
