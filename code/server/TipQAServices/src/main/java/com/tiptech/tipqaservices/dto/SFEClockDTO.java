/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SfeClock;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Paul
 */
public class SFEClockDTO extends BaseDTO {

    private SfeClock clock;

    public SFEClockDTO () {
    }

    public SfeClock getClock () {
        return clock;
    }

    public void setClock ( SfeClock clock ) {
        this.clock = clock;
    }

}
