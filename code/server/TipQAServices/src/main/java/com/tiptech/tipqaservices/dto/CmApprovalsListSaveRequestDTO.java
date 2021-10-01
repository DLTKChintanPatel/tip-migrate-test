// LINT_TAG 279DC905BC5FF90DA077D2918E68D16F5E64C08EE52599E01AA0E30634CDB432
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmAppr;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class CmApprovalsListSaveRequestDTO extends BaseRequestDTO {
    private long cmsn;

    public long getCmsn() {
        return cmsn;
    }

    public void setCmsn(long cmsn) {
        this.cmsn = cmsn;
    }

    public List<CmAppr> getCmApprList() {
        return cmApprList;
    }

    public void setCmApprList(List<CmAppr> cmApprList) {
        this.cmApprList = cmApprList;
    }

    private List<CmAppr> cmApprList;
}
