// LINT_TAG 9DD81CBBA7E59085E20A3FE69B6232FF212D4A5DD41D8236D2FEE149F8889645
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaVoidDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class CaVoidDataResponseDTO extends BaseDTO {

    private List<CaVoidDTO> list;

    public CaVoidDataResponseDTO() {
    }

    public List<CaVoidDTO> getList() {
        return list;
    }

    public void setList(List<CaVoidDTO> list) {
        this.list = list;
    }

}
