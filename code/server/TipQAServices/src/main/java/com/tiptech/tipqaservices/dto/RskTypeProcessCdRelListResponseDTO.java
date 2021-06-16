// LINT_TAG DFAC13040D712462C8D62F52ADA7346F87BCABF8E10033A16B872E85730DFBFF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.CaTypeProcessCdRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeProcessCdRelDTO;

import java.util.List;

/**
 *
 * @author selva
 */
public class RskTypeProcessCdRelListResponseDTO extends BaseDTO{
    List<RskTypeProcessCdRelDTO> rskTypeProcessCdRelList;

    public List<RskTypeProcessCdRelDTO> getRskTypeProcessCdRelList() {
        return rskTypeProcessCdRelList;
    }

    public void setRskTypeProcessCdRelList(List<RskTypeProcessCdRelDTO> rskTypeProcessCdRelList) {
        this.rskTypeProcessCdRelList = rskTypeProcessCdRelList;
    }

    @Override
    public String toString() {
        return "RskTypeProcessCdRelListResponseDTO{" + "rskTypeProcessCdRelList=" + rskTypeProcessCdRelList + '}';
    }
    
}
