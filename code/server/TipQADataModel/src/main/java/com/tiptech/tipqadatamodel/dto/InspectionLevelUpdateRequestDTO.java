// LINT_TAG 52753624B9BF39CE53E14488BD054B82069610D1298898AA8452CFB029C33863
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSampleLevels;

/**
 *
 * @author rs
 */
public class InspectionLevelUpdateRequestDTO extends BaseRequestDTO{
    private GSampleLevels inspectionLevel;
    private boolean isNew;
    private boolean isDeleting;

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }

    public GSampleLevels getInspectionLevel() {
        return inspectionLevel;
    }

    public void setInspectionLevel(GSampleLevels inspectionLevel) {
        this.inspectionLevel = inspectionLevel;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
