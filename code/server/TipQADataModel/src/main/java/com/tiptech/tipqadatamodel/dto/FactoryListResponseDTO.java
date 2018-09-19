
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
