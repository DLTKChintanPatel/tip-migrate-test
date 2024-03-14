/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GFactoryCode;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class FactoryCodeListResponseDTO extends BaseDTO{
    private List<GFactoryCode> gFactoryCodesList;
    private List<String> factoryCodesStringList;

    public List<GFactoryCode> getgFactoryCodesList() {
        return gFactoryCodesList;
    }

    public void setgFactoryCodesList(List<GFactoryCode> gFactoryCodesList) {
        this.gFactoryCodesList = gFactoryCodesList;
    }

    public List<String> getFactoryCodesStringList() {
        return factoryCodesStringList;
    }

    public void setFactoryCodesStringList(List<String> factoryCodesStringList) {
        this.factoryCodesStringList = factoryCodesStringList;
    }
    
    
}
