// LINT_TAG 638351072FB407B8E44F8B56F0E087917A01CDAD6564E5D00224B0F4CBECB9DF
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
