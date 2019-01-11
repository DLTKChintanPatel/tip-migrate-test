// LINT_TAG 83D9B1F5FC04A8BF3738483D1C15BA6469307F452C415B20C7D03C31E3451D5A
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
public class InspectionLevelUpdateResponseDTO extends BaseDTO{
    private GSampleLevelsDTO inspectionLevel;

    public GSampleLevelsDTO getInspectionLevel() {
        return inspectionLevel;
    }

    public void setInspectionLevel(GSampleLevelsDTO inspectionLevel) {
        this.inspectionLevel = inspectionLevel;
    }

}
