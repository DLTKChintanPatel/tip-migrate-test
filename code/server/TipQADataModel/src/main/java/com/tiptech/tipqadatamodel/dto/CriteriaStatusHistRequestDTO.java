// LINT_TAG 436ACB58E1309F47584E72F77184B81FA877868AF37DA56AC5DEA0C891207F69
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class CriteriaStatusHistRequestDTO extends BaseRequestDTO{
    private String statusCode;

    public String getStatusCode() {
        return statusCode;
    }

    public void setStatusCode(String statusCode) {
        this.statusCode = statusCode;
    }
}
