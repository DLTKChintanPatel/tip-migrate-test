// LINT_TAG EF8CD0AEAA34C4660A6018E261D575CB137EC0809E0326D7B139D4DD0919D156
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class ChParetoReportResultDTO {
    private Long count;
    private String groupValue;
    private String groupDesc;

    public ChParetoReportResultDTO(Object[] item) {
        int index = 0;
        this.count = item[index] != null ? ((BigDecimal) item[index]).longValue() : null;
        index++;
        this.groupValue = (String) item[index++];
        if(item.length > index) {
            this.groupDesc = (String) item[index++];
        }
    }

    public Long getCount() {
        return count;
    }

    public void setCount(Long count) {
        this.count = count;
    }

    public String getGroupValue() {
        return groupValue;
    }

    public void setGroupValue(String groupValue) {
        this.groupValue = groupValue;
    }

    public String getGroupDesc() {
        return groupDesc;
    }

    public void setGroupDesc(String groupDesc) {
        this.groupDesc = groupDesc;
    }
}
