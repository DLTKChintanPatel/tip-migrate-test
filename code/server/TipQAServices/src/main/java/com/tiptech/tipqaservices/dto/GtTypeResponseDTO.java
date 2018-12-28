/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.Date;
import java.util.List;

/**
 *
 * @author Pankaj
 */
public class GtTypeResponseDTO extends BaseDTO {
    
    private GtType gtType;
    List<GtType> gtTypeList;

    public List<GtType> getGtTypeList() {
        return gtTypeList;
    }

    public void setGtTypeList(List<GtType> gtTypeList) {
        this.gtTypeList = gtTypeList;
    }
    
       

    public GtType getGtType() {
        return gtType;
    }

    public void setGtType(GtType gtType) {
        this.gtType = gtType;
    }
    
    
     
}
