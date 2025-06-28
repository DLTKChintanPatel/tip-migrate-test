// LINT_TAG 2AA45E661BD2E9E40E4686C09414C71C5B0CEB8FE7005A32CEBC92C353567A87
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class GetInspToLotQtyListRequestDTO extends BaseRequestDTO{
    private String inspectionLevel;

    public String getInspectionLevel() {
        return inspectionLevel;
    }

    public void setInspectionLevel(String inspectionLevel) {
        this.inspectionLevel = inspectionLevel;
    }
}
