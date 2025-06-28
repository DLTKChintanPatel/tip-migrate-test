/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.enums;

/**
 *
 * @author avmin
 */
public enum CriteriaType {

    P ("Part Group"),
    C ("Commodity"),
    R ("Process Code"),
    O ("Operation Code");
    
    private String criteriaDescr;
    
    private CriteriaType(String descr) {
        criteriaDescr = descr;    
    }
    
    public String getDescr() {
        return criteriaDescr;
    }
}
