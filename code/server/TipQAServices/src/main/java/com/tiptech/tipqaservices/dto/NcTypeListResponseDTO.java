// LINT_TAG 4FB0B3BE79044DC6831F6E1223C2F50C5BC344501AFEA0D36770C04E7D8FF2D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeExtDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class NcTypeListResponseDTO extends BaseDTO{
    List<NcTypeExtDTO> ncTypeList;

    public List<NcTypeExtDTO> getNcTypeList() {
        return ncTypeList;
    }

    public void setNcTypeList(List<NcTypeExtDTO> ncTypeList) {
        this.ncTypeList = ncTypeList;
    }

    @Override
    public String toString() {
        return "NcTypeListResponseDTO{" + "ncTypeList=" + ncTypeList + '}';
    }
    

}
