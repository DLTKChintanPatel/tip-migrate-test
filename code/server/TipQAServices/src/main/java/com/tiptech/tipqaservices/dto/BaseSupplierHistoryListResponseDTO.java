// LINT_TAG 1A6C85B8EBED4F56BC1DD2AA02A54FF8A9D9E8C501C8098D81BB36914036A638
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierHistoryResponseInt;

import java.util.ArrayList;
import java.util.List;

public class BaseSupplierHistoryListResponseDTO extends BaseDTO {
    List<SupplierHistoryResponseInt> historyRecordList = new ArrayList<>();

    public List<SupplierHistoryResponseInt> getHistoryRecordList() {
        return historyRecordList;
    }

    public void setHistoryRecordList(List<SupplierHistoryResponseInt> historyRecordList) {
        this.historyRecordList = historyRecordList;
    }

    public void addHistoryRecord(SupplierHistoryResponseInt historyRecord) {
        historyRecordList.add(historyRecord);
    }
}
