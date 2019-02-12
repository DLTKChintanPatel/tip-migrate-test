// LINT_TAG F28DF2654F6621060536C114C2A64E6837CCE2F6A0872B52DE5D9363FAB48FD1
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
