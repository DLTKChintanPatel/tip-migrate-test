// LINT_TAG D1B4692C710BEFAA10146D7ADBC74F92C83FA6B96E65DF8E2561149FF0D336A2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DmCatToAprovals;


public class DMCatToApprovalsUpdateRequestDTO extends BaseRequestDTO{
    private DmCatToAprovals dmCatToAprovals;
    private boolean isNew;
    
    public DmCatToAprovals getDmCatToAprovals() {
        return dmCatToAprovals;
    }

    public void setDmCatToAprovals(DmCatToAprovals dmCatToAprovals) {
        this.dmCatToAprovals = dmCatToAprovals;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
