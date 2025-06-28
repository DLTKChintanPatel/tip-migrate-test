// LINT_TAG 9DBC9852BE5AD557A54E3AD5C263DD214597F9EEC7DD7B6077FF43053B4F4177
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class SpcNumResultListRequestDTO extends BaseRequestDTO {

    private Long critSn;
    private Long sessionSn;
    private boolean forGraph;

    public Long getCritSn() {
        return critSn;
    }

    public void setCritSn(Long critSn) {
        this.critSn = critSn;
    }

    public Long getSessionSn() {
        return sessionSn;
    }

    public void setSessionSn(Long sessionSn) {
        this.sessionSn = sessionSn;
    }

    public boolean isForGraph() {
        return forGraph;
    }

    public void setForGraph(boolean forGraph) {
        this.forGraph = forGraph;
    }
}
