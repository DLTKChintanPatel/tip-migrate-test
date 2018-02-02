package com.tiptech.tipqaservices.dto;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rjw
 */
public class SerialNumberRangeResponseDTO extends BaseDTO {
    private List<String> serialNumbers;
    
    public List<String> getSerialNumbers() {
        return serialNumbers;
    }
    
    public void setSerialNumbers(List<String> serialNumbers) {
        this.serialNumbers = serialNumbers;
    }
}
