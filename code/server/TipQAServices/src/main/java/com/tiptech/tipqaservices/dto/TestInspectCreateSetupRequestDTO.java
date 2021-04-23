// LINT_TAG D5A3EBFE1245710A96FE4CCB1DF724ACFC10B90CD050A6BA1190B4CEE43F10F4
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class TestInspectCreateSetupRequestDTO extends BaseDTO{
    private String businessUnit;
    private String masterBusinessUnit;
    private String workOrder;
    private String operationCode;
    private Long stepOrder;
    private Long subStepOrder;
    private String loginId;
    private Long GOperationHistPk;

    /**
     * @return the businessUnit
     */
    public String getBusinessUnit() {
        return businessUnit;
    }

    /**
     * @param businessUnit the businessUnit to set
     */
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    /**
     * @return the masterBusinessUnit
     */
    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    /**
     * @param masterBusinessUnit the masterBusinessUnit to set
     */
    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }

    /**
     * @return the workOrder
     */
    public String getWorkOrder() {
        return workOrder;
    }

    /**
     * @param workOrder the workOrder to set
     */
    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    /**
     * @return the operationCode
     */
    public String getOperationCode() {
        return operationCode;
    }

    /**
     * @param operationCode the operationCode to set
     */
    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    /**
     * @return the stepOrder
     */
    public Long getStepOrder() {
        return stepOrder;
    }

    /**
     * @param stepOrder the stepOrder to set
     */
    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    /**
     * @return the subStepOrder
     */
    public Long getSubStepOrder() {
        return subStepOrder;
    }

    /**
     * @param subStepOrder the subStepOrder to set
     */
    public void setSubStepOrder(Long subStepOrder) {
        this.subStepOrder = subStepOrder;
    }
    
    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public Long getGOperationHistPk() {
        return GOperationHistPk;
    }

    public void setGOperationHistPk(Long GOperationHistPk) {
        this.GOperationHistPk = GOperationHistPk;
    }

    @Override
		public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getWorkOrder() == null || this.getOperationCode() == null) {
            String message = "Test Inspect Create Setup request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nWork Order : " + getWorkOrder()
                    + ":\nOperation Code : " + getOperationCode();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
