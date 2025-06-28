// LINT_TAG 982A15E422BB0650F7B27468B5E6619D78832A8BF9F7F280ED163633FA45D86A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author rs
 */
public class DesignAuthorityListRequestDTO extends BaseRequestDTO{
    private String designAuthority;
    private String description;

    public String getDesignAuthority() {
        return designAuthority;
    }

    public void setDesignAuthority(String designAuthority) {
        this.designAuthority = designAuthority;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
