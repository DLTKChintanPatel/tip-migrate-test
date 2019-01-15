// LINT_TAG 3292C8665B4124B9E525F38E8E6A2E8688E1B2C0C5A11275B409085E0EBDDF6A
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
