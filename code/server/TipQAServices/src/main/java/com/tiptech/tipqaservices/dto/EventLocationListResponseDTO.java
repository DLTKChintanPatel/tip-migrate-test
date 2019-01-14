// LINT_TAG 407EA8634EE29445940E68DB33E8BA4C53A038E49BCFE976341987932F08C0A7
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
