// LINT_TAG 14EB2D26B2D1A41B5027DD791CC0648C3B7E29928398207062D2F7CBC4F4E482
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DmCatToAprovals;

public class DMCatToApprovalsUpdateResponseDTO extends BaseDTO {

    private DmCatToAprovals dmCatToAprovals;

    public DmCatToAprovals getDmCatToAprovals() {
        return dmCatToAprovals;
    }

    public void setDmCatToAprovals(DmCatToAprovals dmCatToAprovals) {
        this.dmCatToAprovals = dmCatToAprovals;
    }
}
