// LINT_TAG 4C476CCB91E58AA9748F9584D9CF9E30570B3DEE89608BE2602A16D3DE2F18C3
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class RiCriteriaMultiReqToolListRequestDTO extends BaseReportDTO {
    private List<Long> critSnList;
    private List<String> critCodeList;
    private List<Long> critRevList;

    public List<Long> getCritSnList() {
        return critSnList;
    }

    public void setCritSnList(List<Long> critSnList) {
        this.critSnList = critSnList;
    }

    public List<String> getCritCodeList() {
        return critCodeList;
    }

    public void setCritCodeList(List<String> critCodeList) {
        this.critCodeList = critCodeList;
    }

    public List<Long> getCritRevList() {
        return critRevList;
    }

    public void setCritRevList(List<Long> critRevList) {
        this.critRevList = critRevList;
    }
}
