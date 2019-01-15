// LINT_TAG A7D66380B4BCBF2C52737264B86F7A7FB09A66C1893BF70F2B9AA6FD4DA73211
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChEventLocation;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class EventLocationListResponseDTO extends BaseDTO {

    private List<ChEventLocation> eventLocationList;

    public List<ChEventLocation> getEventLocationList() {
        return eventLocationList;
    }

    public void setEventLocationList(List<ChEventLocation> eventLocationList) {
        this.eventLocationList = eventLocationList;
    }
}
