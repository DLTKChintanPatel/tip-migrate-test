// LINT_TAG 9B7F231F43529E01A3041E3C16C6BAA592C278309CFD57679CC2AD6DD5942B66
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Paul
 */
public class SupplierContactDTO {
    private String id;
    private String name;
    private String firstName;
    private String lastName;
    private boolean primary;
    
    public SupplierContactDTO() {}
    
    public SupplierContactDTO(String id, String name) {
        this.id = id;
        this.name = name;
    }

    public SupplierContactDTO(String id, String firstName, String lastName) {
        this.id = id;
        this.firstName = firstName;
        this.lastName = lastName;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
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

    public boolean isPrimary() {
        return primary;
    }

    public void setPrimary(boolean primary) {
        this.primary = primary;
    }

    @Override
    public String toString() {
        return "SupplierContactDTO{" + "id=" + id + ", name=" + name + '}';
    }
    
}
