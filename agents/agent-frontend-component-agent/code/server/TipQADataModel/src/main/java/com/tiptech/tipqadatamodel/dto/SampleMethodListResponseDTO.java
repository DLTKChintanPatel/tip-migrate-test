// LINT_TAG 76E431B8A60ADEFEC76E66412C1505AAC11035D14946554BD76E4C31C7528782
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rs
 */
public class SampleMethodListResponseDTO extends BaseDTO{
    private List<GSamplePlansDTO> sampleMethodList;

    public List<GSamplePlansDTO> getSampleMethodList() {
        return sampleMethodList;
    }

    public void setSampleMethodList(List<GSamplePlansDTO> sampleMethodList) {
        this.sampleMethodList = sampleMethodList;
    }

}
