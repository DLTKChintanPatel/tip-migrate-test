// LINT_TAG 22D4B9E845501321048530A7F1D7411B30689D3074D29176F138D14C578A7E17
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChEventLocation;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class EventLocationUpdateRequestDTO extends BaseRequestDTO {

    private ChEventLocation eventLocation;
    private boolean isNew;

    public ChEventLocation getEventLocation() {
        return eventLocation;
    }

    public void setEventLocation(ChEventLocation eventLocation) {
        this.eventLocation = eventLocation;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
