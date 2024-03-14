// LINT_TAG 3A7C4DDA034CD110CBC7EE1AB4EE2736D705A1CAA5F6EB67FC3B92D1D9E47384
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.io.Serializable;
/*import jakarta.persistence.Entity;
import jakarta.persistence.EntityResult;
import jakarta.persistence.FieldResult;
import jakarta.persistence.Id;
import jakarta.persistence.SqlResultSetMapping;

@Entity
@SqlResultSetMapping(
    name="CommCodeLoginIdRelationDTOMapping",
    entities={
        @EntityResult(entityClass=CommCodeLoginIdRelationDTO.class),
        @EntityResult(
            entityClass=CommCodeLoginIdRelationDTO.class,
            fields={
                @FieldResult(name="commRefNum", column="commRefNum"),
                @FieldResult(name="loginId", column="loginId"),
                @FieldResult(name="firstName", column="firstName"),
                @FieldResult(name="lastName", column="lastName"),
                @FieldResult(name="phoneNumber", column="phoneNumber"),
                @FieldResult(name="departmentNumber", column="departmentNumber"),
                @FieldResult(name="title", column="title"),
                @FieldResult(name="businessUnit", column="businessUnit")
            }
        )
    }
)*/
public class CommCodeLoginIdRelationDTO extends BaseDTO implements Serializable{

    /*
    @Id
    private String id = "CommCodeLoginIdRelationDTOMapping";
*/
   
    private String commRefNum;
    private String loginId;
    private String firstName;
    private String lastName;
    private String phoneNumber;
    private String departmentNumber;
    private String title;
    private String businessUnit;
    private long GCommCodeToLoginRelPk;

    
    
    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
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

    /*
    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }*/

    public long getGCommCodeToLoginRelPk() {
        return GCommCodeToLoginRelPk;
    }

    public void setGCommCodeToLoginRelPk(long GCommCodeToLoginRelPk) {
        this.GCommCodeToLoginRelPk = GCommCodeToLoginRelPk;
    }
}
