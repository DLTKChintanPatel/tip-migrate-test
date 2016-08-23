//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.TraceableConfigurationListDTO;
import java.util.List;

public class TraceableConfigurationListResponseDTO extends BaseDTO{
    private List<TraceableConfigurationListDTO> TCList;

    public List<TraceableConfigurationListDTO> getTCList() {
        return TCList;
    }

    public void setTCList(List<TraceableConfigurationListDTO> TCList) {
        this.TCList = TCList;
    }
}
