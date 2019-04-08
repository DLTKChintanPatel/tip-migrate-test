// LINT_TAG 6817D922F6C4DA1DB1A6DC7822C31D6DC84F6F85529F1A3EA506D61FD65139F8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rafiul
 */
public class TCMInventoryGetMaxContainerDTO extends BaseDTO {
    private long maxContainerValue;

    public TCMInventoryGetMaxContainerDTO() {
    }

    public TCMInventoryGetMaxContainerDTO(long maxContainerValue) {
        this.maxContainerValue = maxContainerValue;
    }

    public long getMaxContainerValue() {
        return maxContainerValue;
    }

    public void setMaxContainerValue(long maxContainerValue) {
        this.maxContainerValue = maxContainerValue;
    }
}
