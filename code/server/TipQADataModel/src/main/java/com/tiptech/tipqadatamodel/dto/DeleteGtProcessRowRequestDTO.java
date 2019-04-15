// LINT_TAG FA07249B657FDEEEF2F8F2FBE71024C71544D48CB43F379B6521A37777A6DEE6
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
public class DeleteGtProcessRowRequestDTO extends BaseRequestDTO {
    private boolean deleteCriteria;
    private Long gtsn;
    private Long numResultSn;
    private String critCode;
    private Long critRev;
    private Long critSn;
    private String critType;

    public boolean isDeleteCriteria() {
        return deleteCriteria;
    }

    public void setDeleteCriteria(boolean deleteCriteria) {
        this.deleteCriteria = deleteCriteria;
    }

    public Long getGtsn() {
        return gtsn;
    }

    public void setGtsn(Long gtsn) {
        this.gtsn = gtsn;
    }

    public Long getNumResultSn() {
        return numResultSn;
    }

    public void setNumResultSn(Long numResultSn) {
        this.numResultSn = numResultSn;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public Long getCritRev() {
        return critRev;
    }

    public void setCritRev(Long critRev) {
        this.critRev = critRev;
    }

    public Long getCritSn() {
        return critSn;
    }

    public void setCritSn(Long critSn) {
        this.critSn = critSn;
    }

    public String getCritType() {
        return critType;
    }

    public void setCritType(String critType) {
        this.critType = critType;
    }
}
