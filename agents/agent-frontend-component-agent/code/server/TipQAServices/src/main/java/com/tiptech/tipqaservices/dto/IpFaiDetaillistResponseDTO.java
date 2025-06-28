/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.IpFirstReceipt;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class IpFaiDetaillistResponseDTO extends BaseDTO {

    private List<IpFirstReceipt> faiDetailList;

    public IpFaiDetaillistResponseDTO () {
    }

    public List<IpFirstReceipt> getFaiDetailList () {
        return faiDetailList;
    }

    public void setFaiDetailList ( List<IpFirstReceipt> faiDetailList ) {
        this.faiDetailList = faiDetailList;
    }
}
