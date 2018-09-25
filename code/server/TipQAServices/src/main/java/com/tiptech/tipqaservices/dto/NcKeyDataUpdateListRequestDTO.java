// LINT_TAG ADF7180AD02EA8D60288F114753105D1B86CF7991A038212E34BABEF1DC53747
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
