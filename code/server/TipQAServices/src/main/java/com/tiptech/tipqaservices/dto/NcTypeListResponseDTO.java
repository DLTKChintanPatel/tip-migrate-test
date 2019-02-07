/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class NcTypeListResponseDTO extends BaseDTO{
    List<NcType> ncTypeList;

    public List<NcType> getNcTypeList() {
        return ncTypeList;
    }

    public void setNcTypeList(List<NcType> ncTypeList) {
        this.ncTypeList = ncTypeList;
    }

    @Override
    public String toString() {
        return "NcTypeListResponseDTO{" + "ncTypeList=" + ncTypeList + '}';
    }
    

}
