// LINT_TAG 14B77C22FDAC53D9D00181153D1870667C05950B4C3337A221CDB7DB818825BB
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
