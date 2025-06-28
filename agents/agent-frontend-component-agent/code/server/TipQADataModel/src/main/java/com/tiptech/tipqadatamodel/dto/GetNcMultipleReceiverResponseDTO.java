// LINT_TAG 2246F037C772E112D24E014A173B1455C40D46D0EA99D44EEB150599351DE27F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.Nonconform;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GetNcMultipleReceiverResponseDTO extends BaseDTO{
    private List<NcMutipleReceiversResponseDTO> ncMutipleReceiversList;
    private Nonconform ncRecord;

    public List<NcMutipleReceiversResponseDTO> getNcMutipleReceiversList() {
        return ncMutipleReceiversList;
    }

    public void setNcMutipleReceiversList(List<NcMutipleReceiversResponseDTO> ncMutipleReceiversList) {
        this.ncMutipleReceiversList = ncMutipleReceiversList;
    }

    public Nonconform getNcRecord() {
        return ncRecord;
    }

    public void setNcRecord(Nonconform ncRecord) {
        this.ncRecord = ncRecord;
    }

    @Override
    public String toString() {
        return "GetNcMultipleReceiverResponseDTO{" + "ncMutipleReceiversList=" + ncMutipleReceiversList + ", ncRecord=" + ncRecord + '}';
    }
    
    
    
}
