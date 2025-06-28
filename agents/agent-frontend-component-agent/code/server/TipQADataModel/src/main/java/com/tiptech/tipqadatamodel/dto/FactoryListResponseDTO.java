// LINT_TAG 2F09D6B4059E2B6036953A04555D25AB487852EB6FF0565F858DA2A6C0171F97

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
