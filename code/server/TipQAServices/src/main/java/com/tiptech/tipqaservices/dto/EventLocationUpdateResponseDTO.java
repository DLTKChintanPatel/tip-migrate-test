// LINT_TAG BE8E79DC7D7107AE90F9DEC7B4E44A93C0DB85221A70B6670EE527981CF21AC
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
