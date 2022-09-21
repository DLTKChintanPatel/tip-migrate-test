// LINT_TAG EBACB33BD75A7D6BF56C6EE4B04F46E9F0FD1DF0A972166CEAEB261A50CCBEFC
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
