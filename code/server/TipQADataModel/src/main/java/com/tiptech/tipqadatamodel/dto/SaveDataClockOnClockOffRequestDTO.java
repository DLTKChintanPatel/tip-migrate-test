/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SfeClock;


/**
 *
 * @author Dhaivat
 */
public class SaveDataClockOnClockOffRequestDTO {
    private SfeClock sfeClock;
    private UpdateWorkOrderOperationStepsRequestDTO gWorkOrderStep;

    public SfeClock getSfeClock() {
        return sfeClock;
    }

    public void setSfeClock(SfeClock sfeClock) {
        this.sfeClock = sfeClock;
    }

    public UpdateWorkOrderOperationStepsRequestDTO getgWorkOrderStep() {
        return gWorkOrderStep;
    }

    public void setgWorkOrderStep(UpdateWorkOrderOperationStepsRequestDTO gWorkOrderStep) {
        this.gWorkOrderStep = gWorkOrderStep;
    }
    
    
}
