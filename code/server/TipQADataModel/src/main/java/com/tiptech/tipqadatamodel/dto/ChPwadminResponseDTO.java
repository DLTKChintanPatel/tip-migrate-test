// LINT_TAG 261C8B81210BD910BB23393CC229B591896C2A54EDC6CB2458B68CE6619F3838
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ChPwadmin;

public class ChPwadminResponseDTO extends BaseDTO {
    
    private ChPwadmin chPwadmin;

    public ChPwadmin getChPwadmin() {
        return chPwadmin;
    }

    public void setChPwadmin(ChPwadmin chPwadmin) {
        this.chPwadmin = chPwadmin;
    }

    @Override
    public String toString() {
        return "ChPwadminResponseDTO{" + "chPwadmin=" + chPwadmin + '}';
    }

}
