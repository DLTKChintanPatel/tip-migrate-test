// LINT_TAG D892A63CE91A11BED3FFB37B4E4D0C66A643A19D9D3FE96626103721056B005E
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
