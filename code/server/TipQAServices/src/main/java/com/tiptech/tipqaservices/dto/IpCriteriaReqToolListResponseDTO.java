// LINT_TAG 6CA8491AD695223AA52D0A36A547A919264CB41E5260806C3B19C46C9D206B75

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.IpCritRequiredTools;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class IpCriteriaReqToolListResponseDTO extends BaseDTO{
    private List<IpCritRequiredTools> ipCritRequiredToolsList;

    public List<IpCritRequiredTools> getIpCritRequiredToolsList() {
        return ipCritRequiredToolsList;
    }

    public void setIpCritRequiredToolsList(List<IpCritRequiredTools> ipCritRequiredToolsList) {
        this.ipCritRequiredToolsList = ipCritRequiredToolsList;
    }
    
}
