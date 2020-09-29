// LINT_TAG 16004ED5FAADE5CE8134AFAD76A9A5CF22FC581A8B7EECF15E935306A376D3B7
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ApqRecord;

import java.util.List;
public class ApqListForEscResponseDTO extends BaseDTO{
    private List<ApqRecord> apqList;

    public List<ApqRecord> getApqList() {
        return apqList;
    }

    public void setApqList(List<ApqRecord> apqList) {
        this.apqList = apqList;
    }
}
