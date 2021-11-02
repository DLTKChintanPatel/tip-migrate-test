// LINT_TAG A5970D15D32178F5F4253DD87F5815D78B4166B5F70815CC5C7BF00EF0A2C6F
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RskAppr;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class RskApprovalListSaveRequestDTO extends BaseRequestDTO {
    private long rsksn;
    private List<RskAppr> rskApprList;

    public long getRsksn() {
        return rsksn;
    }

    public void setRsksn(long rsksn) {
        this.rsksn = rsksn;
    }

    public List<RskAppr> getRskApprList() {
        return rskApprList;
    }

    public void setRskApprList(List<RskAppr> rskApprList) {
        this.rskApprList = rskApprList;
    }
}
