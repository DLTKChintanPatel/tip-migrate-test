// LINT_TAG F57B8DBC7DC59E1CE400E018E63318D3E376FFD5310AD146E1BAC0F16EC4B90D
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
