// LINT_TAG EB99968F3C4CCB843DF45829F3ED4BAC78B28575CEA7B5314A61EA406F9566B0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.NcKeyDataDTO;
import java.util.List;

/**
 *
 * @author tab
 */
public class NcKeyDataGetResponseDTO extends BaseDTO {
    private List<NcKeyDataDTO> keyData;

    public List<NcKeyDataDTO> getKeyData() {
        return keyData;
    }

    public void setKeyData(List<NcKeyDataDTO> keyData) {
        this.keyData = keyData;
    }
}
