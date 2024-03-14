// LINT_TAG D1E89534E8FD7D9E7596E3EC86C5CDA639B16E31ACA4AA2FB55A4BCCF9BBF556
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class RskCustomDataGetRequestDTO extends BaseRequestDTO {
    private List<Long> elementIdList;
    private long rsksn;
    private String screenName;

    public RskCustomDataGetRequestDTO() {
    }

    public List<Long> getElementIdList() {
        return elementIdList;
    }

    public void setElementIdList(List<Long> elementIdList) {
        this.elementIdList = elementIdList;
    }

    public long getRsksn() {
        return rsksn;
    }

    public void setRsksn(long rsksn) {
        this.rsksn = rsksn;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }
}
