// LINT_TAG D759E20E8F10BEB171153994B9E17B7FFB0353A9121F51FAE382F2F9177CFDA5
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public class EndUsePartModelLoginRelationDTO {
    private String modelNumber;
    private String loginId;
    private String firstName;
    private String lastName;
    private String phoneNumber;
    private String departmentNumber;
    private String title;
    private String businessUnit;
    private String emailRecipient;
    @JsonProperty("GModelToLoginidRelPk")
    private long GModelToLoginidRelPk;

    public EndUsePartModelLoginRelationDTO() {
    }


    public String getModelNumber() {
        return modelNumber;
    }

    public void setModelNumber(String modelNumber) {
        this.modelNumber = modelNumber;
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

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public String getDepartmentNumber() {
        return departmentNumber;
    }

    public void setDepartmentNumber(String departmentNumber) {
        this.departmentNumber = departmentNumber;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getGModelToLoginidRelPk() {
        return GModelToLoginidRelPk;
    }

    public void setGModelToLoginidRelPk(long GModelToLoginidRelPk) {
        this.GModelToLoginidRelPk = GModelToLoginidRelPk;
    }


    public String getEmailRecipient() {
        return emailRecipient;
    }

    public void setEmailRecipient(String emailRecipient) {
        this.emailRecipient = emailRecipient;
    }



}
