// LINT_TAG 3EBBD2BA717A23E3A2944CFD428C1F8F3B24BB1CFCDB78FF44E0ECC94E660D78
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class SpcResultListRequestDTO extends BaseRequestDTO {

    private Long sessionSn;
    private Long critSn;
    private boolean forGraph;

    public Long getSessionSn() {
        return sessionSn;
    }

    public void setSessionSn(Long sessionSn) {
        this.sessionSn = sessionSn;
    }

    public Long getCritSn() {
        return critSn;
    }

    public void setCritSn(Long critSn) {
        this.critSn = critSn;
    }

    public boolean isForGraph() {
        return forGraph;
    }

    public void setForGraph(boolean forGraph) {
        this.forGraph = forGraph;
    }
}
