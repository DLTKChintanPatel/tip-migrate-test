// LINT_TAG E7C518C48E1E9F9C314B1173D144900CCB70E8ACD1EC95A96FBD5115C93F9D53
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
