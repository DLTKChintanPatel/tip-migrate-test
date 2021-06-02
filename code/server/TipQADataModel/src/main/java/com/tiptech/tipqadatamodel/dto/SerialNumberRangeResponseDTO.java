// LINT_TAG A9D96FD1A92EFDE1F8B151D93153653EDC8A6892051EA9F8305B3471D1F0FFB0
package com.tiptech.tipqadatamodel.dto;
import java.util.List;

/**
 *
 * @author rjw
 */
public class SerialNumberRangeResponseDTO extends BaseDTO {
    private List<String> serialNumbers;
    private Integer messageCode;
    private String messageText;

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
}
