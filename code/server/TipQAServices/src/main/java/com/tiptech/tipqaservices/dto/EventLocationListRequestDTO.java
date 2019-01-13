// LINT_TAG 754B366A30C7CD8D1684C774C25637E41665C057EA9B43039336EFDE0A9873ED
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
