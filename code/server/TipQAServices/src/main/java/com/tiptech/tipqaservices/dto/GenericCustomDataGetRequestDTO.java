// LINT_TAG D1E89534E8FD7D9E7596E3EC86C5CDA639B16E31ACA4AA2FB55A4BCCF9BBF556
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class GenericCustomDataGetRequestDTO extends BaseRequestDTO {
    private List<Long> elementIdList;
    private String moduleName;
    private long moduleSn;
    private String screenName;
    private boolean fromAuditTrail;

    public GenericCustomDataGetRequestDTO() {
    }

    public String getModuleName() {
        return moduleName;
    }

    public void setModuleName(String moduleName) {
        this.moduleName = moduleName;
    }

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

    public boolean isFromAuditTrail() {
        return fromAuditTrail;
    }

    public void setFromAuditTrail(boolean fromAuditTrail) {
        this.fromAuditTrail = fromAuditTrail;
    }
}
