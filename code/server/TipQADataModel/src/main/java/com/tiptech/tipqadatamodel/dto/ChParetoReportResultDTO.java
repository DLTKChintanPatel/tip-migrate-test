// LINT_TAG 74DFFD8DFE082AFF61822D81141AC99BA72EF8C8BF0C35D7663149179B26E107
package com.tiptech.tipqadatamodel.dto;


public class ChParetoReportResultDTO {
    private Long count;
    private String groupValue;
    private String groupDesc;

    public ChParetoReportResultDTO(Object[] item) {
        int index = 0;
        this.groupValue = (String) item[index++];
        if(item.length > 2) {
            this.groupDesc = (String) item[index++];
        }
        index++; //ignore businessunit
        this.count = item[index] != null ? Long.valueOf(String.valueOf(item[index])) : null;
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
