// LINT_TAG AFF53803018AC53E976774CEDC4128C4D0CB6B61560676D4865869B9759076D4

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class MaterialExpirSupOverrideRequestDTO extends BaseRequestDTO{
    private String modLinkFrom;
    private Long matAllocSnsn;
    private Long ModLinkRev;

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
}
