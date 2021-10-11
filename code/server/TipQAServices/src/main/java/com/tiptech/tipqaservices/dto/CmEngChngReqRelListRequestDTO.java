// LINT_TAG 8348C6EACF623E800D3BF75F11AF79D3C55F35636B3DC2AA3851FB435F1F897E

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class CmEngChngReqRelListRequestDTO extends BaseRequestDTO {
    private long cmsn;
    private long moduleSn;
    private String moduleName;
    private String screenName;
    private List<Long> elementIdList;

    public long getCmsn() {
        return cmsn;
    }

    public void setCmsn(long cmsn) {
        this.cmsn = cmsn;
    }

    public long getModuleSn() {
        return moduleSn;
    }

    public void setModuleSn(long moduleSn) {
        this.moduleSn = moduleSn;
    }

    public String getModuleName() {
        return moduleName;
    }

    public void setModuleName(String moduleName) {
        this.moduleName = moduleName;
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