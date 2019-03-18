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
