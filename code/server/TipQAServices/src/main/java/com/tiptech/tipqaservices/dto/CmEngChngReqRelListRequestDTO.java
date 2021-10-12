// LINT_TAG 9595CF53A7C9A75F9B36E9C105DEC0759BEB5CBD84D0A2934A9196ACB19BCE3B

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class CmEngChngReqRelListRequestDTO extends BaseRequestDTO {
    private long cmsn;
    private String screenName;
    private List<Long> elementIdList;

    public long getCmsn() {
        return cmsn;
    }

    public void setCmsn(long cmsn) {
        this.cmsn = cmsn;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    public List<Long> getElementIdList() {
        return elementIdList;
    }

    public void setElementIdList(List<Long> elementIdList) {
        this.elementIdList = elementIdList;
    }
}