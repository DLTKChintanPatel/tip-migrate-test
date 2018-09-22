// LINT_TAG 30F5B9968691B521AD71C20E0AD250C0389BFAA18B99BD48364E8D4FC4087334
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
