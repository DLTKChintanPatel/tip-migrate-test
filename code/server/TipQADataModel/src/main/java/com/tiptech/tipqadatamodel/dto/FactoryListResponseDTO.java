// LINT_TAG 8E8C081E6BC659C49582EB5DCFFBEE82340CFD88BCDC6C68F4108CF9997AE9C0

package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Anand
 */
public class FactoryListResponseDTO extends BaseDTO{
    private List<NcGeneralFactoryDataDTO> factoryList;

    public List<NcGeneralFactoryDataDTO> getFactoryList() {
        return factoryList;
    }

    public void setFactoryList(List<NcGeneralFactoryDataDTO> factoryList) {
        this.factoryList = factoryList;
    }
    
}
