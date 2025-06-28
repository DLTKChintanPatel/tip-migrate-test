// LINT_TAG D7C867F0AC0B1EF6196E2FE3ED465AF4AC3A4298A260317472547900742B42E9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmPwadmin;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Paul
 */
public class AmPwadminDTO extends BaseDTO {

    private AmPwadmin pwadmin;

    public AmPwadminDTO() {
    }

    public AmPwadmin getPwadmin() {
        return pwadmin;
    }

    public void setPwadmin(AmPwadmin pwadmin) {
        this.pwadmin = pwadmin;
    }

}
