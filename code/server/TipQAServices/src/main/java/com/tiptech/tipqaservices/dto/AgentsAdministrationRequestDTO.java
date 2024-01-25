// LINT_TAG C5EE8619DA378D59995ACC5E70AA9C6717A3C48E6025B14FD58F6F195ADA4679
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class AgentsAdministrationRequestDTO extends BaseRequestDTO {
    private String serviceType;

    public String getServiceType() {
        return serviceType;
    }

    public void setServiceType(String serviceType) {
        this.serviceType = serviceType;
    }
}
