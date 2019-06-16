// LINT_TAG 66A7613FDA5281F79F170923E3133FAA4C476B21F00135BD2B00557155A124A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class UpdateHostOrganizationRequestDTO extends BaseRequestDTO{
    private List<HostOrganizationMappingDTO> agentList;
    private String serviceType;

    public UpdateHostOrganizationRequestDTO() {
    }

    public List<HostOrganizationMappingDTO> getAgentList() {
        return agentList;
    }

    public void setAgentList(List<HostOrganizationMappingDTO> agentList) {
        this.agentList = agentList;
    }

    public String getServiceType() {
        return serviceType;
    }

    public void setServiceType(String serviceType) {
        this.serviceType = serviceType;
    }
}
