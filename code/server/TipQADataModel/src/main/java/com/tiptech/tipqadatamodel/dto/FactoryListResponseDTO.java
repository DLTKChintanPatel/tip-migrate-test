// LINT_TAG 874F6E500DFA630BEB1AB592002DBA49608D70B4AC628F1D4D0B13C9AC339DC8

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
