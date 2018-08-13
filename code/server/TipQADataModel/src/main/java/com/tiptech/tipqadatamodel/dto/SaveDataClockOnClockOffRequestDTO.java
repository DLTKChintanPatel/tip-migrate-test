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
    
    public SaveDataClockOnClockOffRequestDTO() {}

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
    
    public boolean validate() {
        StringBuilder message = new StringBuilder();
        if ( sfeClock == null ) {
            message.append( message.length() == 0 ? "Expected values:" : "" );
            message.append( "\nsfeClock: null");
        }
        if ( gWorkOrderStep == null && "I".equals(sfeClock.getTransactType()) ) {
            message.append( message.length() == 0 ? "Expected values:" : "" );
            message.append( "\ngWorkOrderStep: null");
        }
        if ( message.length() > 0 ) {
            throw new IllegalArgumentException(message.toString());
        }
        return true;
    }
}
