// LINT_TAG 54C8D0052492576B1AE28E798CE0BEF322FC44F104CFAE7905728EBCBE5752E7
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
public class InspectionLevelListRequestDTO extends BaseRequestDTO{
    private String inspectionLevel;
    private String inspLevelName;

    public String getInspectionLevel() {
        return inspectionLevel;
    }

    public void setInspectionLevel(String inspectionLevel) {
        this.inspectionLevel = inspectionLevel;
    }

    public String getInspLevelName() {
        return inspLevelName;
    }

    public void setInspLevelName(String inspLevelName) {
        this.inspLevelName = inspLevelName;
    }
}
