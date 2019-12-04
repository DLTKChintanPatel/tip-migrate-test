// LINT_TAG C8A59C8D9AEDABF33DC21EDE92272E97DA019F9345E0AF8F70E8475AEC019EB9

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
