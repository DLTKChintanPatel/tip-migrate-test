// LINT_TAG 13D984EC621B7DE9E630F53CE0EE514C766FDDB92F51C9418868B56256000707
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AmAuditToCrit;

/**
 *
 * @author rs
 */
public class AmTypeToCommCritDTO extends AmAuditToCrit{
    private String description;

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
