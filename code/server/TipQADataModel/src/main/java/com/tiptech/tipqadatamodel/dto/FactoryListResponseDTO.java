// LINT_TAG BF6EC0BB5F3C5A2A8DECD94E0FB3C92E12A46A18AFB71EC0D75986BFEDF3CBD4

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
