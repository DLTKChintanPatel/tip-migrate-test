// LINT_TAG 79E35BA02F2E6E3CB979F813DC28F2099D1DE3C20FD5105BC57B235D1CA89AA7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.util;

/**
 *
 * @author tab
 */
public class CSVField {
    private String fieldName;
    private String fieldHeader;
    
    public CSVField(String fieldName, String fieldHeader) {
        this.fieldName = fieldName;
        this.fieldHeader = fieldHeader;
    }
    
    public String getFieldName() {
        return fieldName;
    }
    
    public String getFieldHeader() {
        return fieldHeader;
    }
}
