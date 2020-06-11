// LINT_TAG 8423F9F80A8E53A78E920954C579918E7229AD4898D078B47AC3CB548477617F
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class NcTraceableHistoryResponseDTO extends BaseDTO {
    private List<NcTraceableHistObj> traceList;

    public List<NcTraceableHistObj> getTraceList() {
        return traceList;
    }

    public void setTraceList(List<NcTraceableHistObj> traceList) {
        this.traceList = traceList;
    }
}
