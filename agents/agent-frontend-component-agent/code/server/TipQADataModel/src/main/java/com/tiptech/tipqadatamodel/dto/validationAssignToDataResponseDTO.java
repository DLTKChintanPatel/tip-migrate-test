// LINT_TAG 47A09B9D7EF54C8A845D44B24EB085B7FA982697F34A9AD94F76B6D5A50FDDBB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.GApprGroups;

/**
 *
 * @author rs
 */
public class validationAssignToDataResponseDTO extends BaseDTO{
    private GApprGroups appGroup;
    private AcIds id;

    public GApprGroups getAppGroup() {
        return appGroup;
    }

    public void setAppGroup(GApprGroups appGroup) {
        this.appGroup = appGroup;
    }

    public AcIds getId() {
        return id;
    }

    public void setId(AcIds id) {
        this.id = id;
    }
}
