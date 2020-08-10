// LINT_TAG DA55A6DCDD92B35989A80E497FE57B7BA7093330E5B3DA130B300FC725A78F57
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
        if(item.length > 3) {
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
