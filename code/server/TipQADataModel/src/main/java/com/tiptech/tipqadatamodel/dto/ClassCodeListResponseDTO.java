// LINT_TAG B29603098F3D6EDC434ED4B8586B132719A026A44F3E4733981399F6C39A6D0F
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
