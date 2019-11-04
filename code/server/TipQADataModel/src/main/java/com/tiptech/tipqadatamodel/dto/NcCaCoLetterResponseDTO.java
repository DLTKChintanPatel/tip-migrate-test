/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;
import com.tiptech.tipqadatamodel.domain.NclineC;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
/**
 *
 * @author cbp
 */
public class NcCaCoLetterResponseDTO extends BaseDTO{
     private NclineC nclineC;

    public NclineC getNclineC() {
        return nclineC;
    }

    public void setNclineC(NclineC nclineC) {
        this.nclineC = nclineC;
    }
     
     
}
