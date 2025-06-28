// LINT_TAG 6655F4E0BC4A93313A0946C7131CCD1BF1364D8CDA580E59FB4B1FD97F96533A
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
public class GetInspToLotQtyListResponseDTO extends BaseDTO {
    private List<GSampleLettersDTO> sampleLetterList;

    public List<GSampleLettersDTO> getSampleLetterList() {
        return sampleLetterList;
    }

    public void setSampleLetterList(List<GSampleLettersDTO> sampleLetterList) {
        this.sampleLetterList = sampleLetterList;
    }
}
