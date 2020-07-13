// LINT_TAG 41498B49B227B715DEDF271D8C5C0A4B8395D43F142D20A9E3003CD58F28EBEB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class SfeWorkOrderGroupDeleteRequestDTO extends BaseRequestDTO {
    private long snsn;
    private String groupNumber;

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

}
