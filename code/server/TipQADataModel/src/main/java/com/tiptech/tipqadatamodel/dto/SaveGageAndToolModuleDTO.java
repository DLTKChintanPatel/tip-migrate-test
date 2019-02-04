// LINT_TAG 206912266DDA8E2F0FE79262CE7032AA3D0090F39EB867A7E6B7C5DE2A936C96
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
