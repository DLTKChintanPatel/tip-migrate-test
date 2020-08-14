// LINT_TAG 9950B9F435EE76D05838123CC5C7DA41042C20BED747EBD270F9B4C06CC3E3AD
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
