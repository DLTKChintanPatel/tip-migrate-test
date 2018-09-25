// LINT_TAG 9104878E01EF1090F443FCA25B38EA5BED0B042950C9BD8375CBFFF801075F51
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
