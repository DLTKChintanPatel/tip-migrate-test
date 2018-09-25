// LINT_TAG B87D1799FB0F57FE4245F74A52CCD7568900E2FDCDD6888C83BA54E85BC0E8E9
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
