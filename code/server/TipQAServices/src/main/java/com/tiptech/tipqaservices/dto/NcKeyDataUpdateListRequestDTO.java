// LINT_TAG B2E3FD39B1DE6ADB1F4A224329BAE8068F8C55DAF9AE9B5712727BA7E36A77E2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcKeyDataUpdateDTO;
import java.util.List;

/**
 *
 * @author tab
 */
public class NcKeyDataUpdateListRequestDTO extends BaseRequestDTO {
    private List<NcKeyDataUpdateDTO> updates;

    public List<NcKeyDataUpdateDTO> getUpdates() {
        return updates;
    }

    public void setUpdates(List<NcKeyDataUpdateDTO> updates) {
        this.updates = updates;
    }
}
