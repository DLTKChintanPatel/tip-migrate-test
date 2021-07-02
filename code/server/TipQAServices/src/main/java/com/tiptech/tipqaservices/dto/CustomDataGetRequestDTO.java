// LINT_TAG D98E1C0A6596D3472A16497CEFC4575F434E0A2A8ECA57E28B0C278C5068D517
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
