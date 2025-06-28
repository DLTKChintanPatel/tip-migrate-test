// LINT_TAG 1E9930FE4044392AF6D4F0A115B35BF06AA937A3DF58CCBA32E92C592B35BFB6

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class IPOfflineInspectDetailRequestDTO extends BaseRequestDTO {
    List<Long> ipRecordPkList;
    List<Long> ipsnList;

    public List<Long> getIpRecordPkList() {
        return ipRecordPkList;
    }

    public void setIpRecordPkList(List<Long> ipRecordPkList) {
        this.ipRecordPkList = ipRecordPkList;
    }

    public List<Long> getIpsnList() {
        return ipsnList;
    }

    public void setIpsnList(List<Long> ipsnList) {
        this.ipsnList = ipsnList;
    }
    
}
