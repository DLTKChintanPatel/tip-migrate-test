package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Anand
 */
public class ShopRecordToolsResponseDTO extends BaseDTO{
    private List<SFEToolUsageDTO> sfetoolUsageDTO;

    public List<SFEToolUsageDTO> getSfetoolUsageDTO() {
        return sfetoolUsageDTO;
    }

    public void setSfetoolUsageDTO(List<SFEToolUsageDTO> sfetoolUsageDTO) {
        this.sfetoolUsageDTO = sfetoolUsageDTO;
    }

}
