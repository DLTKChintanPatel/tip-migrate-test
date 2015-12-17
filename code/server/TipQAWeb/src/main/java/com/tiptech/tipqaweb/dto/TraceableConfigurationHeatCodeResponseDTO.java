//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.dto;

import com.tiptech.tipqadatamodel.dto.HeatCodeDTO;
import java.util.List;

public class TraceableConfigurationHeatCodeResponseDTO extends UserLoginResponseDTO {

   private List<HeatCodeDTO> heatCodeDTOList;

    public List<HeatCodeDTO> getHeatCodeDTOList() {
        return heatCodeDTOList;
    }

    public void setHeatCodeDTOList(List<HeatCodeDTO> heatCodeDTOList) {
        this.heatCodeDTOList = heatCodeDTOList;
    }
  
}
