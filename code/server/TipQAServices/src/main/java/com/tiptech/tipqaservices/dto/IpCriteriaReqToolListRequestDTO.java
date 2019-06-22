// LINT_TAG 7CD1FD9ED35B017DEDC1C90C1C383C6FACC06C3C4D43B4CA7B71578920130932

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class IpCriteriaReqToolListRequestDTO extends BaseRequestDTO{
    private long ipCriteriaPk;
    private Long critSn;

    public long getIpCriteriaPk() {
        return ipCriteriaPk;
    }

    public void setIpCriteriaPk(long ipCriteriaPk) {
        this.ipCriteriaPk = ipCriteriaPk;
    }

    public Long getCritSn() {
        return critSn;
    }

    public void setCritSn(Long critSn) {
        this.critSn = critSn;
    }
    
    
}
