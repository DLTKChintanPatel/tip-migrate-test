// LINT_TAG 16004ED5FAADE5CE8134AFAD76A9A5CF22FC581A8B7EECF15E935306A376D3B7
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RskRecord;

import java.util.List;
public class RskListForEscResponseDTO extends BaseDTO{
    private List<RskRecord> rskList;

    public List<RskRecord> getRskList() {
        return rskList;
    }

    public void setRskList(List<RskRecord> rskList) {
        this.rskList = rskList;
    }
}
