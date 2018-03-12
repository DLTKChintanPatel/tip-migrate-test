//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class FindPersonOrApprGrpRequestDTO extends BaseDTO{

    private int searchItem;
    private String moduleType;
    private String businessUnit;
    private String masterBusinessUnit;
    private String approvalGroup;
    private String description;
    private String loginId;
    private String firstName;
    private String lastName;
    private String department;
    private String email;

    public int getSearchItem() {
        return searchItem;
    }

    public void setSearchItem(int searchItem) {
        this.searchItem = searchItem;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        this.approvalGroup = approvalGroup;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    
    @Override
    public String toString(){
        StringBuilder strBu = new StringBuilder(100)
                .append("Class : ")
                .append(getClass().getCanonicalName())
                .append("/n searchItem : ")
                .append(this.searchItem)
                .append("/n moduleType : ")
                .append(this.moduleType)
                .append("/n businessUnit : ")
                .append(this.businessUnit)
                .append("/n masterBusinessUnit : ")
                .append(this.masterBusinessUnit)
                .append("/n approvalGroup : ")
                .append(this.approvalGroup)
                .append("/n description : ")
                .append(this.description)
                .append("/n loginId : ")
                .append(this.loginId)
                .append("/n firstName : ")
                .append(this.firstName)
                .append("/n lastName : ")
                .append(this.lastName)
                .append("/n department : ")
                .append(this.department)
                .append("/n email : ")
                .append(this.email);

            return strBu.toString(); 
    }
    
    @Override
    public boolean validate() throws Exception {
        boolean result = super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Find Person or Approval Group request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
