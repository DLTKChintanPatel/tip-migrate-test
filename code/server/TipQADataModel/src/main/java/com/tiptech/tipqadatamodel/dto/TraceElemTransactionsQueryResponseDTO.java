// LINT_TAG 8411AE924FDE74E59337C2B1B058DFA62B0DC98B49A6E9D45BBDEF0A8BB07F44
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
public class TraceElemTransactionsQueryResponseDTO extends BaseDTO{
    private List<TraceElemTransactionsQueryResponseObj> traceElementTransactionsList;

    public List<TraceElemTransactionsQueryResponseObj> getTraceElementTransactionsList() {
        return traceElementTransactionsList;
    }

    public void setTraceElementTransactionsList(List<TraceElemTransactionsQueryResponseObj> traceElementTransactionsList) {
        this.traceElementTransactionsList = traceElementTransactionsList;
    }
    
}
