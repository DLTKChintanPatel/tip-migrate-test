// LINT_TAG C8A0BCFF1F29580921EB80588DA23375F5C9D7871EE1842DD163DB99DA189859
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class CustomDataGetRequestDTO extends BaseRequestDTO {
    private List<Long> elementIdList;
    private long moduleSn;
    private String screenName;

    public List<Long> getElementIdList() {
        return elementIdList;
    }

    public void setElementIdList(List<Long> elementIdList) {
        this.elementIdList = elementIdList;
    }

    public long getModuleSn() {
        return moduleSn;
    }

    public void setModuleSn(long moduleSn) {
        this.moduleSn = moduleSn;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

}
