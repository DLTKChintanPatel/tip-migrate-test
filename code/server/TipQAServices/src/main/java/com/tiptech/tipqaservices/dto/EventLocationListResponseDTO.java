// LINT_TAG F2A1D87EB577A0210185E069A053E67102056279971DB0416FAC3A7C619FED55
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
