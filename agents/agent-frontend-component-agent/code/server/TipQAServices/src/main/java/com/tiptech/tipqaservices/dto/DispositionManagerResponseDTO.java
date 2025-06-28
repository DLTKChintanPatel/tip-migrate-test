// LINT_TAG BF5D14FF86E6BF17D603606D81D576058E5833CB2FAD460EEBF18841702546FB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class DispositionManagerResponseDTO extends BaseDTO {
    private List<NonconformanceDispositionManagerDTO> dispositionManagerList;

    public DispositionManagerResponseDTO() {
    }

    public List<NonconformanceDispositionManagerDTO> getDispositionManagerList() {
        return dispositionManagerList;
    }

    public void setDispositionManagerList(List<NonconformanceDispositionManagerDTO> dispositionManagerList) {
        this.dispositionManagerList = dispositionManagerList;
    }
}
