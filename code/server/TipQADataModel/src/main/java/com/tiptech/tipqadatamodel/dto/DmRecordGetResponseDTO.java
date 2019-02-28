// LINT_TAG 8D18038FF5D04BE8D5B066D4F555CCC13A981813B95FDD937F6E55576F212E59
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DmAging;
import com.tiptech.tipqadatamodel.domain.DmAppr;
import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.domain.DmDocumentToKeyword;
import com.tiptech.tipqadatamodel.domain.DmReleased;
import com.tiptech.tipqadatamodel.domain.DmType;
import java.util.List;

/**
 *
 * @author rs
 */
public class DmRecordGetResponseDTO extends BaseDTO{
    private DmDocument dmRecord;
    private List<DmAppr> approvals;
    private List<DmChildDocsResponseDTO> childDocs;
    private List<DmCustomersDTO> customers;
    private List<DmSupplierDTO> suppliers; 
    private List<DmItemDTO> items; 
    private DmReleased released; 
    private DmType dmType;
    private List<DmReleased> releasedList;
    private List<DmAging> history;
    private List<DmDocumentToKeyword> keyword;

    public List<DmDocumentToKeyword> getKeyword() {
        return keyword;
    }

    public void setKeyword(List<DmDocumentToKeyword> keyword) {
        this.keyword = keyword;
    }

    public List<DmChildDocsResponseDTO> getChildDocs() {
        return childDocs;
    }

    public void setChildDocs(List<DmChildDocsResponseDTO> childDocs) {
        this.childDocs = childDocs;
    }

    public List<DmCustomersDTO> getCustomers() {
        return customers;
    }

    public void setCustomers(List<DmCustomersDTO> customers) {
        this.customers = customers;
    }

    public List<DmSupplierDTO> getSuppliers() {
        return suppliers;
    }

    public void setSuppliers(List<DmSupplierDTO> suppliers) {
        this.suppliers = suppliers;
    }

    public List<DmItemDTO> getItems() {
        return items;
    }

    public void setItems(List<DmItemDTO> items) {
        this.items = items;
    }

    public DmReleased getReleased() {
        return released;
    }

    public void setReleased(DmReleased released) {
        this.released = released;
    }

    public List<DmReleased> getReleasedList() {
        return releasedList;
    }

    public void setReleasedList(List<DmReleased> releasedList) {
        this.releasedList = releasedList;
    }

    public List<DmAging> getHistory() {
        return history;
    }

    public void setHistory(List<DmAging> history) {
        this.history = history;
    }

    public List<DmAppr> getApprovals() {
        return approvals;
    }

    public void setApprovals(List<DmAppr> approvals) {
        this.approvals = approvals;
    }
    
    public DmDocument getDmRecord() {
        return dmRecord;
    }

    public void setDmRecord(DmDocument dmRecord) {
        this.dmRecord = dmRecord;
    }

    public DmType getDmType() {
        return dmType;
    }

    public void setDmType(DmType dmType) {
        this.dmType = dmType;
    }
}
