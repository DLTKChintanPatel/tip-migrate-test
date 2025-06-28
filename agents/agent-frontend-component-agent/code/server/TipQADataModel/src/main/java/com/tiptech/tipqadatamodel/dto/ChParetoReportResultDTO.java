// LINT_TAG 6FAFEFC30355E2853B0BE7B8743DED2C04702E0AADEB52550F009AFBB3873715
package com.tiptech.tipqadatamodel.dto;


public class ChParetoReportResultDTO {
    private Long count;
    private String groupValue;
    private String groupDesc;

    public ChParetoReportResultDTO(Object[] item) {
        int index = 0;
        this.groupValue = (String) item[index++];
        if(groupValue == null || groupValue.isEmpty()) {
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
