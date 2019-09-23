// LINT_TAG F3CEFBE0E664F15EC8D34E2E989D99208F2BD4EAE0DDBB41A1E4B4A0A88CC8CE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.TcmFilteredWorkOrderBomDTO;
import java.util.List;

public class TcmFilteredWorkOrderBomResponseDTO extends BaseDTO {
    List <TcmFilteredWorkOrderBomDTO> tcmFilteredWorkOrderBomList;

    public List<TcmFilteredWorkOrderBomDTO> getTcmFilteredWorkOrderBomList() {
        return tcmFilteredWorkOrderBomList;
    }

    public void setTcmFilteredWorkOrderBomList(List<TcmFilteredWorkOrderBomDTO> tcmFilteredWorkOrderBomList) {
        this.tcmFilteredWorkOrderBomList = tcmFilteredWorkOrderBomList;
    }
}
