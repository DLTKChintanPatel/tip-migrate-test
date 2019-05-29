// LINT_TAG 6E1E5AC069CE3C3256037DCEFC3592F7A4612960B2A03F9D62CFBA1DF824731A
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
