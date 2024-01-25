package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ConditionalFieldDTO;
import com.tiptech.tipqadatamodel.dto.ConditionalOperationDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class ConditionalFormatSetupResultDTO extends BaseDTO {

    private List<ConditionalFieldDTO> fields;
    private List<ConditionalOperationDTO> operations;

    public ConditionalFormatSetupResultDTO() {
    }

    public List<ConditionalFieldDTO> getFields() {
        return fields;
    }

    public void setFields(List<ConditionalFieldDTO> fields) {
        this.fields = fields;
    }

    public List<ConditionalOperationDTO> getOperations() {
        return operations;
    }

    public void setOperations(List<ConditionalOperationDTO> operations) {
        this.operations = operations;
    }

}
