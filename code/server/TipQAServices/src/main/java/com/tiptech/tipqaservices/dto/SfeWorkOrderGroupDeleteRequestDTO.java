// LINT_TAG E0FA85B5FFB6F1D90431965706FB93D0315DED5F1D1ED1A57B9DCCE4AEA0016E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class SfeWorkOrderGroupDeleteRequestDTO extends BaseRequestDTO {
    private long snsn;
    private String groupNumber;
    private String serialNum;

    public long getSnsn() {
        return snsn;
    }

    public void setSnsn(long snsn) {
        this.snsn = snsn;
    }

    public String getGroupNumber() {
        return groupNumber;
    }

    public void setGroupNumber(String groupNumber) {
        this.groupNumber = groupNumber;
    }

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }

}
