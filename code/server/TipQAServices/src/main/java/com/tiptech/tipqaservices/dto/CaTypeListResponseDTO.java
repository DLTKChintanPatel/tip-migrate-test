// LINT_TAG 58903B4F37958B4FA4C0EE5639EA9412C6F3690FCD6FA9A8BA0A0AC8E70EC8EF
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
