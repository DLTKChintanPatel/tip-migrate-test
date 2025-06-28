// LINT_TAG 67A94D618B3E06D9C3F395CFF22E8ADA989447717FF2B065446A53D827AF1654
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtType;
import com.tiptech.tipqadatamodel.domain.GtTypeHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Pankaj
 */
public class GtTypeResponseDTO extends BaseDTO {
    
    private GtType gtType;
    List<GtType> gtTypeList;
    private GtTypeHist gtTypeHist;
    List<GtTypeHist> gtTypeHistList;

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

    public GtTypeHist getGtTypeHist() {
        return gtTypeHist;
    }

    public void setGtTypeHist(GtTypeHist gtTypeHist) {
        this.gtTypeHist = gtTypeHist;
    }

    public List<GtTypeHist> getGtTypeHistList() {
        return gtTypeHistList;
    }

    public void setGtTypeHistList(List<GtTypeHist> gtTypeHistList) {
        this.gtTypeHistList = gtTypeHistList;
    }
    
    
     
}
