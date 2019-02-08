// LINT_TAG 92CD2D5A3FF7D23C38073099D121DB82DD208EFDBDF4A5151BFF3E222CAA69CE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.NcMultipleReceivers;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import java.util.List;
import static java.util.Objects.isNull;

/**
 *
 * @author Dhaivat
 */
public class SaveMultipleReceiverForNcRequestDTO{
    private List<NcMultipleReceivers> ncMultipleReceiverList;
    private long ncsn;
    private String businessUnit;
    private Nonconform ncRecord;
    

    public List<NcMultipleReceivers> getNcMultipleReceiverList() {
        return ncMultipleReceiverList;
    }

    public void setNcMultipleReceiverList(List<NcMultipleReceivers> ncMultipleReceiverList) {
        this.ncMultipleReceiverList = ncMultipleReceiverList;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Nonconform getNcRecord() {
        return ncRecord;
    }

    public void setNcRecord(Nonconform ncRecord) {
        this.ncRecord = ncRecord;
    }
    
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getNcsn() == 0 || isNull(this.getNcsn())) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nNC SN : " + getNcsn();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    @Override
    public String toString() {
        return "SaveMultipleReceiverForNcRequestDTO{" + "ncMultipleReceiverList=" + ncMultipleReceiverList + ", ncsn=" + ncsn + ", businessUnit=" + businessUnit + ", ncRecord=" + ncRecord + '}';
    }
    
}
