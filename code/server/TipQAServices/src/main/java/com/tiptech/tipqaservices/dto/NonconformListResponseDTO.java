/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class NonconformListResponseDTO extends BaseDTO {
    private List<Nonconform> ncList;

    public List<Nonconform> getNcList() {
        return ncList;
    }

    public void setNcList(List<Nonconform> ncList) {
        this.ncList = ncList;
    }
    
}
