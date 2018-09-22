// LINT_TAG 8D2B7BCDB8F768924FBA233F605384A113BB10A9D542297898D89EFF7A7FDB46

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
