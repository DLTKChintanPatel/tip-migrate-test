// LINT_TAG 7B40541A29E2B7F4C6A5A66CFECF0DE82199255F2E723D4931BBF4C005FF0F67
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author mob
 */
public class MrpVersionsResponseDTO extends BaseDTO {
    
    List<String> mrpVersions;

    public List<String> getMrpVersions() {
        return mrpVersions;
    }

    public void setMrpVersions(List<String> mrpVersions) {
        this.mrpVersions = mrpVersions;
    }
    
}
