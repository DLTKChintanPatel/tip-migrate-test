package com.tiptech.dto;

public class ChildBuResponseDTO {
    String businessUnit;
    String useEmailForNc;

    public ChildBuResponseDTO() {
    }

    public ChildBuResponseDTO(Object[] element) {
        int i = 0;
        this.businessUnit = (String) element[i++];
        this.useEmailForNc = (String) element[i++];
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getUseEmailForNc() {
        return useEmailForNc;
    }

    public void setUseEmailForNc(String useEmailForNc) {
        this.useEmailForNc = useEmailForNc;
    }
}
