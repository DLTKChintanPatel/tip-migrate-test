// LINT_TAG DCA451C96F8E75B10D91FB64F51B51F3BF3D454637E5177BD54AFEBACA23B9CF
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChEventLocation;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class EventLocationUpdateResponseDTO extends BaseDTO {

    private ChEventLocation eventLocation;

    public ChEventLocation getEventLocation() {
        return eventLocation;
    }

    public void setEventLocation(ChEventLocation eventLocation) {
        this.eventLocation = eventLocation;
    }
}
