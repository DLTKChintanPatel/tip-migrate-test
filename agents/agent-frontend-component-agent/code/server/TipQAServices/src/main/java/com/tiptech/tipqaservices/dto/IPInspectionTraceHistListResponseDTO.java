// LINT_TAG 81A6F6A960312841CA6D152ACF233FAC0713356B7F3DF11648560E3230212177

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.IpTraceableHistoryResponseDTO;
import java.util.List;


public class IPInspectionTraceHistListResponseDTO extends BaseDTO{
    List<IpTraceableHistoryResponseDTO> ipTraceHistsList;

    public IPInspectionTraceHistListResponseDTO() {
    }

    public List<IpTraceableHistoryResponseDTO> getIpTraceHistsList() {
        return ipTraceHistsList;
    }

    public void setIpTraceHistsList(List<IpTraceableHistoryResponseDTO> ipTraceHistsList) {
        this.ipTraceHistsList = ipTraceHistsList;
    }
    
}
