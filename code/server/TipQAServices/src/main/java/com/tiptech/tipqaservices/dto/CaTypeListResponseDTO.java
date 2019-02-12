// LINT_TAG 628FAC8631894BAE1F1592D3E3A3AEC1C6A7CDFE1DCA41C38A62853C7CDBBD02
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author tab
 */
public class CaTypeListResponseDTO extends BaseDTO{
    List<CaType> caTypeList;

    public List<CaType> getCaTypeList() {
        return caTypeList;
    }

    public void setCaTypeList(List<CaType> caTypeList) {
        this.caTypeList = caTypeList;
    }

    @Override
    public String toString() {
        return "CaTypeListResponseDTO{" + "caTypeList=" + caTypeList + '}';
    }
    
}
