// LINT_TAG 627D3EC58E577E42CD0E3AA25EB9AD7AF6EB199C120A736D117F02B56F03E747

package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Anand
 */
public class FactoryOperationDataResponseDTO extends BaseDTO{
    private List<FactoryOperationRelDTO> factoryOperationData;

    public List<FactoryOperationRelDTO> getFactoryOperationData() {
        return factoryOperationData;
    }

    public void setFactoryOperationData(List<FactoryOperationRelDTO> factoryOperationData) {
        this.factoryOperationData = factoryOperationData;
    }

}
