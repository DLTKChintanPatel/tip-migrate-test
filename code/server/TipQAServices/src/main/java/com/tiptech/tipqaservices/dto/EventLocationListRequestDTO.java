// LINT_TAG E84EDF7E51B4B6F421ADEDBFBE9904F6E9FB128DFA15326B0DC2496FADC79D60
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class EventLocationListRequestDTO extends BaseRequestDTO {

    private String eventLocation;
    private String eventLocDesc;

    public String getEventLocation() {
        return eventLocation;
    }

    public void setEventLocation(String eventLocation) {
        this.eventLocation = eventLocation;
    }

    public String getEventLocDesc() {
        return eventLocDesc;
    }

    public void setEventLocDesc(String eventLocDesc) {
        this.eventLocDesc = eventLocDesc;
    }

}
