//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dto;

public class FindPersonResponseDTO{
    
    private String loginId;
    private String firstName;
    private String lastName;
    private String phone;
    private String email;
    private String department;

    public FindPersonResponseDTO(Object[] queryResult){
        this.loginId = (String)queryResult[0];
        this.firstName = (String)queryResult[1];
        this.lastName = (String)queryResult[2];
        this.phone = (String)queryResult[3];
        this.email = (String)queryResult[4];
        this.department = (String)queryResult[5];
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

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }
}
