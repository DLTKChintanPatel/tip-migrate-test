// LINT_TAG C82E467EBA1E8080A00C774013966BAE9FF14ADAD0BF0377D8DD699A88411040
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
