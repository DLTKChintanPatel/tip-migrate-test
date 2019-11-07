/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import static java.util.Objects.isNull;

/**
 *
 * @author rs
 */
public class NcParetoCountDTO {
    private Long qtySum;
    private String group;
    private String groupDesc;

    public Long getQtySum() {
        return isNull(qtySum) ? 0 : qtySum;
    }

    public void setQtySum(Long qtySum) {
        this.qtySum = qtySum;
    }

    public String getGroup() {
        return isNull(group)? "" : group;
    }

    public void setGroup(String group) {
        this.group = group;
    }

    public String getGroupDesc() {
        return groupDesc;
    }

    public void setGroupDesc(String groupDesc) {
        this.groupDesc = groupDesc;
    }
}
