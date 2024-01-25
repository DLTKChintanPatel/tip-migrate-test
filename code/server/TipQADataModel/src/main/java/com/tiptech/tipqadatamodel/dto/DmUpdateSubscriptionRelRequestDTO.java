// LINT_TAG 3E355B071C40B6A7CCBD245F3CD5F46E48023DB31DF037BEA7367944386F2B5C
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
public class DmUpdateSubscriptionRelRequestDTO extends BaseRequestDTO{
    private long dmsn;
    private boolean isDeleting;
    private DmSubscriptionDTO dmSubscriptionRel;

    public long getDmsn() {
        return dmsn;
    }

    public void setDmsn(long dmsn) {
        this.dmsn = dmsn;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }

    public DmSubscriptionDTO getDmSubscriptionRel() {
        return dmSubscriptionRel;
    }

    public void setDmSubscriptionRel(DmSubscriptionDTO dmSubscriptionRel) {
        this.dmSubscriptionRel = dmSubscriptionRel;
    }
        
}
