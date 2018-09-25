// LINT_TAG 8C2CA63AE6EBF59FEAADFBC6891B1EB766E0A3D5EAF7C608AD98960785086182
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
