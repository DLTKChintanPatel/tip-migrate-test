// LINT_TAG E9E5D8427460C6EDF29B6993F46718CBFB5E1AB626ED8A79F4EEFCA06CADC6CE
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
