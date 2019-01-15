// LINT_TAG 200F8095A47927FF6F25091E0ED934DC4C8353DFAEE7BBFE421F8314AC1B2EFA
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
