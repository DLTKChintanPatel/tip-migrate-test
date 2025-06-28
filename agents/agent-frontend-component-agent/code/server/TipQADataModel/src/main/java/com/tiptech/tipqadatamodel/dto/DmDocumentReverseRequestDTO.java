// LINT_TAG 457912293D2D764C63646111B04EC8A313FE51D5A8A0EAED500081E0539D3A0A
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
public class DmDocumentReverseRequestDTO {
    private String businessUnit;
    private Long dmsn;
    private String toState;
    private String comments;
    
    private boolean dependancyVal = false;
    private boolean updateChildren = false;
    private boolean parentVal = false;
    private int reqLevel;

    public DmDocumentReverseRequestDTO() {
    }

    public DmDocumentReverseRequestDTO(String businessUnit, Long dmsn, String toState, String comments) {
        this.businessUnit = businessUnit;
        this.dmsn = dmsn;
        this.toState = toState;
        this.comments = comments;
    }

    public boolean isUpdateChildren() {
        return updateChildren;
    }

    public void setUpdateChildren(boolean updateChildren) {
        this.updateChildren = updateChildren;
    }

    public boolean isDependancyVal() {
        return dependancyVal;
    }

    public void setDependancyVal(boolean dependancyVal) {
        this.dependancyVal = dependancyVal;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Long getDmsn() {
        return dmsn;
    }

    public void setDmsn(Long dmsn) {
        this.dmsn = dmsn;
    }

    public String getToState() {
        return toState;
    }

    public void setToState(String toState) {
        this.toState = toState;
    }


    public int getReqLevel() {
        return reqLevel;
    }

    public void setReqLevel(int reqLevel) {
        this.reqLevel = reqLevel;
    }

    public boolean isParentVal() {
        return parentVal;
    }

    public void setParentVal(boolean parentVal) {
        this.parentVal = parentVal;
    }
}
