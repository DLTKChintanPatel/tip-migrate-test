// LINT_TAG E89D6CDC66D1812145707249FD4468C6004922E3F53DF961D7393A192287F704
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
