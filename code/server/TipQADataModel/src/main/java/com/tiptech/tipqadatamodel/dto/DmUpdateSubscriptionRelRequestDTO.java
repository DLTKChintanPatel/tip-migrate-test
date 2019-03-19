// LINT_TAG AB20568E235FF3434F9353CD44F18B2D5DA7325295B1B202BC5962CCFB11AADE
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
