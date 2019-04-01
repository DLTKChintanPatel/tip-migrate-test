// LINT_TAG 26416FB215F5EE4EC41F1F2E97E42AB586B390C820B65F44D1F5C998059226DA

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnTransHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class IPInspectionTraceHistListResponseDTO extends BaseDTO{
    List<SnTransHist> ipTraceHistsList;

    public IPInspectionTraceHistListResponseDTO() {
    }

    public List<SnTransHist> getIpTraceHistsList() {
        return ipTraceHistsList;
    }

    public void setIpTraceHistsList(List<SnTransHist> ipTraceHistsList) {
        this.ipTraceHistsList = ipTraceHistsList;
    }
    
}
