// LINT_TAG 692ADEFD68C9EDAEA3B07273A35AE49270BFA14AE90DDC277DD06E1AB5487197
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GtPwadmin;

public class SaveGageAndToolModuleDTO extends BaseRequestDTO {

    private GtPwadmin gtPwadmin;
    private Long acGtsn;

    public GtPwadmin getGtPwadmin() {
        return gtPwadmin;
    }

    public void setGtPwadmin(GtPwadmin gtPwadmin) {
        this.gtPwadmin = gtPwadmin;
    }

    public long getAcGtsn() {
        return this.acGtsn;
    }

    public void setAcGtsn(long acGtsn) {
        this.acGtsn = acGtsn;
    }

}
