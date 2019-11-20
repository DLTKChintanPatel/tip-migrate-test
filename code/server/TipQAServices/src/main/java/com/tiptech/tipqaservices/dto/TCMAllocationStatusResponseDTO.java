// LINT_TAG 50DD1FE88DECEE0C0C9725566E85E68BEF95D9FDAC6592F279FC71A037E3AC2E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.TCMAllocationStatus;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class TCMAllocationStatusResponseDTO extends BaseDTO {
    
    TCMAllocationStatus tcmAllocationStatus;
    List<TCMAllocationStatus> tcmAllocationStatusList;

    public TCMAllocationStatus getTcmAllocationStatus() {
        return tcmAllocationStatus;
    }

    public void setTcmAllocationStatus(TCMAllocationStatus tcmAllocationStatus) {
        this.tcmAllocationStatus = tcmAllocationStatus;
    }

    public List<TCMAllocationStatus> getTcmAllocationStatusList() {
        return tcmAllocationStatusList;
    }

    public void setTcmAllocationStatusList(List<TCMAllocationStatus> tcmAllocationStatusList) {
        this.tcmAllocationStatusList = tcmAllocationStatusList;
    }

    
}
