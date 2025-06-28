// LINT_TAG 541134EEF7237473EC8C0536D72FF833729395B9D2282BF6CDB27B3835319809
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
