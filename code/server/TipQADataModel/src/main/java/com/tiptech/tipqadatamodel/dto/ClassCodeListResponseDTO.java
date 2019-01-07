// LINT_TAG 9944BF74C536B9FC3BA13EF3D09B5357598A265B105DB74A7207CF0EA2C3CD24
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GClassCode;
import java.util.List;

/**
 *
 * @author rs
 */
public class ClassCodeListResponseDTO extends BaseDTO{
    private List<GClassCode> classCodeList;

    public List<GClassCode> getClassCodeList() {
        return classCodeList;
    }

    public void setClassCodeList(List<GClassCode> classCodeList) {
        this.classCodeList = classCodeList;
    }
}
