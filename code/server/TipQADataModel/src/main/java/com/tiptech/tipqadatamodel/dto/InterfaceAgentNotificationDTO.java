package com.tiptech.tipqadatamodel.dto;


import com.tiptech.tipqadatamodel.domain.StgBase;

import java.util.HashMap;

public class InterfaceAgentNotificationDTO extends StgBase {
    private HashMap<String, String> identifiers;

    public HashMap<String, String> getIdentifiers() {
        return identifiers;
    }

    public void setIdentifiers(HashMap<String, String> identifiers) {
        this.identifiers = identifiers;
    }
}
