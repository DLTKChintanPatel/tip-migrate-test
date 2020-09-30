// LINT_TAG D1E89534E8FD7D9E7596E3EC86C5CDA639B16E31ACA4AA2FB55A4BCCF9BBF556
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class ApqCustomDataGetRequestDTO extends BaseRequestDTO {
    private List<Long> elementIdList;
    private long apqsn;
    private String screenName;

    public ApqCustomDataGetRequestDTO() {
    }

    public List<Long> getElementIdList() {
        return elementIdList;
    }

    public void setElementIdList(List<Long> elementIdList) {
        this.elementIdList = elementIdList;
    }

    public long getApqsn() {
        return apqsn;
    }

    public void setApqsn(long apqsn) {
        this.apqsn = apqsn;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }
}
