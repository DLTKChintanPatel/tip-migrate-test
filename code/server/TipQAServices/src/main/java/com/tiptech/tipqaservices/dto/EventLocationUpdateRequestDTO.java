// LINT_TAG 71B90F2F3A048B3CF619EE9B1EC124703F3842D7B7897A2A4AB75D84EC016456
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChEventLocation;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class EventLocationUpdateRequestDTO extends BaseRequestDTO {

    private ChEventLocation eventLocation;
    private boolean isNew;
    private boolean isReactivating;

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

    public boolean isIsReactivating() { return isReactivating;}

    public void setIsReactivating(boolean reactivating) { isReactivating = reactivating;}
}
