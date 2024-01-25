// LINT_TAG 729B71D0E770EF1E2C5190070CE1CD6F9630371E36B28AD3ED13C802A53C206C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.Correct;
import java.util.List;

/**
 *
 * @author rs
 */
public class AmToCaRelationDTO {
    private long amsn;
    private String auditType;
    private String supplier;
    private List<Correct> caList;

    public long getAmsn() {
        return amsn;
    }

    public void setAmsn(long amsn) {
        this.amsn = amsn;
    }

    public String getAuditType() {
        return auditType;
    }

    public void setAuditType(String auditType) {
        this.auditType = auditType;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public List<Correct> getCaList() {
        return caList;
    }

    public void setCaList(List<Correct> caList) {
        this.caList = caList;
    }
    
    public void addCaList(Correct caList) {
        this.caList.add(caList);
    }
}
