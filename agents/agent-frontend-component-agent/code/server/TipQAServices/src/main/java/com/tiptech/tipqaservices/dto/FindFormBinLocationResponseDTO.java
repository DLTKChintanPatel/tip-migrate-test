// LINT_TAG 187D995A2ADC4A9E071B2511D978E71E6471AD571FA88572F0F2A0EC192D8AF9
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BinLocationDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class FindFormBinLocationResponseDTO extends BaseDTO {

    private List<BinLocationDTO> list;

    public FindFormBinLocationResponseDTO() {
    }

    public List<BinLocationDTO> getList() {
        return list;
    }

    public void setList(List<BinLocationDTO> list) {
        this.list = list;
    }

}
