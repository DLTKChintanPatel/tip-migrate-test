// LINT_TAG A2864735683EB255B4CB60C5B6B3C56583C18A8BF2754BA5E870C2C24D8333B0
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
