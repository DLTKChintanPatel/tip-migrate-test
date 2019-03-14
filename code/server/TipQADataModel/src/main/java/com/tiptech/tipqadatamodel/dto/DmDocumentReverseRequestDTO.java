// LINT_TAG 6440A5ACAA30DF3447FB0146057FE996D58937EE9EA1D446B4ED3392C8B1A812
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
            
            
}
