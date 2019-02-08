// LINT_TAG AE58FF1AFAF69C619EA9319DF432FFF8A3AFB1094E797ED32A805B28508E656B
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
    
    public SupplierContactDTO() {}
    
    public SupplierContactDTO(String id, String name) {
        this.id = id;
        this.name = name;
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

    @Override
    public String toString() {
        return "SupplierContactDTO{" + "id=" + id + ", name=" + name + '}';
    }
    
}
