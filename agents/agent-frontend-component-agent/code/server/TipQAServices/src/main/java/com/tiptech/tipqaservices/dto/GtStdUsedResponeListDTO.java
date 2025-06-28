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
public class GtStdUsedResponeListDTO extends BaseDTO {

    private List<GtStdUsedResponeDTO> gtStdUsedResponeList;

    /**
     * @return the gtStdUsedResponeList
     */
    public List<GtStdUsedResponeDTO> getGtStdUsedResponeList() {
        return gtStdUsedResponeList;
    }

    /**
     * @param gtStdUsedResponeList the gtStdUsedResponeList to set
     */
    public void setGtStdUsedResponeList(List<GtStdUsedResponeDTO> gtStdUsedResponeList) {
        this.gtStdUsedResponeList = gtStdUsedResponeList;
    }
    

}
