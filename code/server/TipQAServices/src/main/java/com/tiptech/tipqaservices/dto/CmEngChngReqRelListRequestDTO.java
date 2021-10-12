// LINT_TAG D59D3F64A891D565A256006DBABB4EC03619C25ADBE0218D603A14FDC63DD3E8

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