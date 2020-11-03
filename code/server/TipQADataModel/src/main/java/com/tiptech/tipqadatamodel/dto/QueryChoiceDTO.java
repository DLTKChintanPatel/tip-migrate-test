// LINT_TAG E7DBBA31023B637649E01B8371DBD28588FDFD1E92624E006D34C188F5F3C66F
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
public class QueryChoiceDTO {
    private String id;
    private String val2;
    private String name;

    public QueryChoiceDTO() {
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

    public String getVal2() {
        return val2;
    }

    public void setVal2(String val2) {
        this.val2 = val2;
    }

    @Override
    public String toString() {
        return "QueryChoiceDTO{" + "id=" + id + ", name=" + name + '}';
    }
    
    
}
