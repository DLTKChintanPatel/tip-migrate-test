// LINT_TAG 497E4128C4877AF70368C2FAD8C9F46D628B736AEFA8D2A38747D01955B74068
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
