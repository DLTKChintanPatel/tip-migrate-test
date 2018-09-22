// LINT_TAG 2723E5C78A3AF18C2B5FF14C1A8BCD982EF421485F7C453042BB930643456BA2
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
