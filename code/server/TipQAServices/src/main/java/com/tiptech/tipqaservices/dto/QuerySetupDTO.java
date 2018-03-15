/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.QFieldDTO;
import com.tiptech.tipqadatamodel.dto.QueryOperationDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class QuerySetupDTO {

    private List<QFieldDTO> fields;
    private List<QueryOperationDTO> operations;

    public QuerySetupDTO () {
    }

    public List<QFieldDTO> getFields () {
        return fields;
    }

    public void setFields ( List<QFieldDTO> fields ) {
        this.fields = fields;
    }

    public List<QueryOperationDTO> getOperations () {
        return operations;
    }

    public void setOperations ( List<QueryOperationDTO> operations ) {
        this.operations = operations;
    }

}
