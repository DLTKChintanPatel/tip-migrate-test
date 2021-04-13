package com.tiptech.tipqadatamodel.dto;

public class ProcessCodeIPCriteriaDTO {

    private String critCode;
    private String processSpec;
    private String processCategory;
    private String processCode;
    private String customerApproval;
    private String specialProcess;

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public String getProcessSpec() {
        return processSpec;
    }

    public void setProcessSpec(String processSpec) {
        this.processSpec = processSpec;
    }

    public String getProcessCategory() {
        return processCategory;
    }

    public void setProcessCategory(String processCategory) {
        this.processCategory = processCategory;
    }

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public String getCustomerApproval() {
        return customerApproval;
    }

    public void setCustomerApproval(String customerApproval) {
        this.customerApproval = customerApproval;
    }

    public String getSpecialProcess() {
        return specialProcess;
    }

    public void setSpecialProcess(String specialProcess) {
        this.specialProcess = specialProcess;
    }
}
