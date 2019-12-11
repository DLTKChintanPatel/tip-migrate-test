// LINT_TAG 25B671E3ACB6541AC9F31CF3170C52C3AA9D6B70330272B3DD6953FF88B3B9AF
package com.tiptech.tipqaservices.dto;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rjw
 */
public class ValidateSerialNumbersResponseDTO extends BaseDTO {
    private List<String> serialNumbers;
    private Integer messageCode;
    private String messageText;
    private String errorSerial;
    private String errorPattern;

    public Integer getMessageCode() {
        return messageCode;
    }

    public void setMessageCode(Integer messageCode) {
        this.messageCode = messageCode;
    }

    public List<String> getSerialNumbers() {
        return serialNumbers;
    }

    public void setSerialNumbers(List<String> serialNumbers) {
        this.serialNumbers = serialNumbers;
    }

    public String getMessageText() {
        return messageText;
    }

    public void setMessageText(String messageText) {
        this.messageText = messageText;
    }

    public String getErrorSerial() {
        return errorSerial;
    }

    public void setErrorSerial(String errorSerial) {
        this.errorSerial = errorSerial;
    }

    public String getErrorPattern() {
        return errorPattern;
    }

    public void setErrorPattern(String errorPattern) {
        this.errorPattern = errorPattern;
    }
}
