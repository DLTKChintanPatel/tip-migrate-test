// LINT_TAG 189A986956797D660D8DF832AE85411744482D1196FA9E9AA4AE7FF88CCA971A
//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.TestInspectComponentsDTO;
import java.math.BigDecimal;
import java.util.List;

public class TestInspectValidationRequestDTO {

    private List<String> selectedSerials;
    private List<TestInspectComponentsDTO> components;
    private String workOrder;
    private String operationCode;
    private Long stepOrder;
    private Long stepOrderSub;
    private String businessUnit;
    private String masterBusinessUnit;
    private Boolean retestInsp;
    private String partNumber;
    private Boolean isPass;
    private String inspectionPartRev;
    private List<String> toolNums;
    private OperationCustomPopupDTO operationCustomPopupDTO;
    private Boolean fromIframe;
    private BigDecimal inspectionQty;
    private Boolean skipPartValidation;
    private Boolean skipSupplierValidation;
    private Boolean skipRetestValidation;
    private Long planNumber;
    private Long planRevision;
    private Long GOperationHistPk;

    private boolean isMultipleDefect;

    public List<String> getSelectedSerials() {
        return selectedSerials;
    }

    public void setSelectedSerials(List<String> selectedSerials) {
        this.selectedSerials = selectedSerials;
    }

    public List<TestInspectComponentsDTO> getComponents() {
        return components;
    }

    public void setComponents(List<TestInspectComponentsDTO> components) {
        this.components = components;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }

    public Boolean getRetestInsp() {
        return retestInsp;
    }

    public void setRetestInsp(Boolean retestInsp) {
        this.retestInsp = retestInsp;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public Boolean isIsPass() {
        return isPass;
    }

    public void setIsPass(Boolean isPass) {
        this.isPass = isPass;
    }

    public String getInspectionPartRev() {
        return inspectionPartRev;
    }

    public void setInspectionPartRev(String inspectionPartRev) {
        this.inspectionPartRev = inspectionPartRev;
    }

    public List<String> getToolNums() {
        return toolNums;
    }

    public void setToolNums(List<String> toolNum) {
        this.toolNums = toolNum;
    }

    public OperationCustomPopupDTO getOperationCustomPopupDTO() {
        return operationCustomPopupDTO;
    }

    public void setOperationCustomPopupDTO(OperationCustomPopupDTO operationCustomPopupDTO) {
        this.operationCustomPopupDTO = operationCustomPopupDTO;
    }

    public BigDecimal getInspectionQty() {
        return inspectionQty;
    }

    public void setInspectionQty(BigDecimal inspectionQty) {
        this.inspectionQty = inspectionQty;
    }

    public Boolean getFromIframe() {
        return fromIframe;
    }

    public void setFromIframe(Boolean fromIframe) {
        this.fromIframe = fromIframe;
    }

    public Boolean getSkipPartValidation() {
        return skipPartValidation;
    }

    public void setSkipPartValidation(Boolean skipPartValidation) {
        this.skipPartValidation = skipPartValidation;
    }

    public Boolean getSkipSupplierValidation() {
        return skipSupplierValidation;
    }

    public void setSkipSupplierValidation(Boolean skipSupplierValidation) {
        this.skipSupplierValidation = skipSupplierValidation;
    }

    public Boolean getSkipRetestValidation() {
        return skipRetestValidation;
    }

    public void setSkipRetestValidation(Boolean skipRetestValidation) {
        this.skipRetestValidation = skipRetestValidation;
    }

    public Long getPlanNumber() {
        return (planNumber != null ? planNumber : 0L);
    }

    public void setPlanNumber(Long planNumber) {
        this.planNumber = (planNumber != null ? planNumber : 0L);
    }

    public Long getPlanRevision() {
        return (planRevision != null ? planRevision : 0L);
    }

    public void setPlanRevision(Long planRevision) {
        this.planRevision = (planRevision != null ? planRevision : 0L);
    }

    public Long getGOperationHistPk() {
        return GOperationHistPk;
    }

    public void setGOperationHistPk(Long GOperationHistPk) {
        this.GOperationHistPk = GOperationHistPk;
    }

    public boolean isIsMultipleDefect() {
        return isMultipleDefect;
    }

    public void setMultipleDefect(boolean multipleDefect) {
        isMultipleDefect = multipleDefect;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Test Inspect Validation request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

}
