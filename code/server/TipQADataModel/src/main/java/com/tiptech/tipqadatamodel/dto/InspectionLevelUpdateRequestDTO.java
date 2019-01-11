// LINT_TAG CA932F40A3769604AD475805A9800914564928E986753F252AA4D4D264576D4F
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
public class InspectionLevelUpdateRequestDTO extends BaseRequestDTO{
    private GSampleLevelsDTO inspectionLevel;
    private boolean isNew;
    private boolean isDeleting;

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }

    public GSampleLevelsDTO getInspectionLevel() {
        return inspectionLevel;
    }

    public void setInspectionLevel(GSampleLevelsDTO inspectionLevel) {
        this.inspectionLevel = inspectionLevel;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
