// LINT_TAG 495CCF2C3B7D2C5BD2F7B97AEB2C35777D1FD3A5C8E485883E5B43A444FB8FEA
package com.tiptech.tipqadatamodel.dto;


public class ChParetoReportResultDTO {
    private Long count;
    private String groupValue;
    private String groupDesc;

    public ChParetoReportResultDTO(Object[] item) {
        int index = 0;
        this.groupValue = (String) item[index++];
        if(groupValue != null && groupValue.isEmpty()) {
            groupValue = "<BLANK>";
        }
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
