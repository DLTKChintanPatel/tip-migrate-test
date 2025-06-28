/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Paul
 */
public class SFQuerySetupResponseDTO extends BaseDTO {

    private QuerySetupDTO woSetup;
    private QuerySetupDTO tiSetup;

    public SFQuerySetupResponseDTO () {
    }

    public QuerySetupDTO getWoSetup () {
        return woSetup;
    }

    public void setWoSetup ( QuerySetupDTO woSetup ) {
        this.woSetup = woSetup;
    }

    public QuerySetupDTO getTiSetup () {
        return tiSetup;
    }

    public void setTiSetup ( QuerySetupDTO tiSetup ) {
        this.tiSetup = tiSetup;
    }

}
