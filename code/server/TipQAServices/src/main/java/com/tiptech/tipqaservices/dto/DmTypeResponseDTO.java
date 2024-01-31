// LINT_TAG 6A52A12E917DF6AF5E12776AF735FF32985B987F965FAB6B6622BA2491D07985
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

/**
 *
 * @author CSD5597
 */
public class DmTypeResponseDTO extends BaseDTO{
    
    private DmType DmType;

    private List<String> dmTypesToEdit;

    public DmType getDmType() {
        return DmType;
    }

    public void setDmType(DmType DmType) {
        this.DmType = DmType;
    }

    public List<String> getDmTypesToEdit() {
        return dmTypesToEdit;
    }

    public void setDmTypesToEdit(List<String> dmTypesToEdit) {
        this.dmTypesToEdit = dmTypesToEdit;
    }
}
