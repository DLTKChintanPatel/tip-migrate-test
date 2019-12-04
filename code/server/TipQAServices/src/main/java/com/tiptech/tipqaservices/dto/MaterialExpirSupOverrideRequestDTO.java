// LINT_TAG F74BB83AC2B2C924F0D325BA04668B8BA3C2BE4A434CC6D76A90C89E0C45AB79

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class MaterialExpirSupOverrideRequestDTO extends BaseRequestDTO{
    private String modLinkFrom;
    private Long matAllocSnsn;
    private Long ModLinkRev;
    private List<Long> matAllocSnsnList;

    public String getModLinkFrom() {
        return modLinkFrom;
    }

    public void setModLinkFrom(String modLinkFrom) {
        this.modLinkFrom = modLinkFrom;
    }

    public Long getMatAllocSnsn() {
        return matAllocSnsn;
    }

    public void setMatAllocSnsn(Long matAllocSnsn) {
        this.matAllocSnsn = matAllocSnsn;
    }

    public Long getModLinkRev() {
        return ModLinkRev;
    }

    public void setModLinkRev(Long ModLinkRev) {
        this.ModLinkRev = ModLinkRev;
    }

    public List<Long> getMatAllocSnsnList() {
        return matAllocSnsnList;
    }

    public void setMatAllocSnsnList(List<Long> matAllocSnsnList) {
        this.matAllocSnsnList = matAllocSnsnList;
    }
}
