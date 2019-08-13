// LINT_TAG 8E3D7D9C9CF4DCC70807B6C1E73E38EB7679A7F45F99F470956832B94802C39B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GMotd;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author mob
 */
public class MotdQueryResponseDTO extends BaseDTO {
    
    private List<GMotd> motdList;

    public List<GMotd> getMotdList() {
        return motdList;
    }

    public void setMotdList(List<GMotd> motdList) {
        this.motdList = motdList;
    }
    
}
