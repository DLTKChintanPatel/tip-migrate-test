/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class InternalCustSerialNumRelQueryResultListResponseDTO extends BaseDTO{
    private List<InternalCustSerialNumRelQueryResponseObj> internalCustSnRelList;

    public List<InternalCustSerialNumRelQueryResponseObj> getInternalCustSnRelList() {
        return internalCustSnRelList;
    }

    public void setInternalCustSnRelList(List<InternalCustSerialNumRelQueryResponseObj> internalCustSnRelList) {
        this.internalCustSnRelList = internalCustSnRelList;
    }
    
    
}
