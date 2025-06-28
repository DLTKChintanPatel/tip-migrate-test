// LINT_TAG B5B8866FA28A6A1BFFF6C22B072E99B82AD10C4789FBC759BC083412AFDCFB4A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class FmeCustomDataGetRequestDTO extends BaseRequestDTO {
    private List<Long> elementIdList;
    private long fmesn;
    private String screenName;

    public FmeCustomDataGetRequestDTO() {
    }

    public List<Long> getElementIdList() {
        return elementIdList;
    }

    public void setElementIdList(List<Long> elementIdList) {
        this.elementIdList = elementIdList;
    }

    public long getFmesn() {
        return fmesn;
    }

    public void setFmesn(long fmesn) {
        this.fmesn = fmesn;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }
}
