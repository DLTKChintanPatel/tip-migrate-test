// LINT_TAG 53ED0F890AB4CE8DCEC588A523BC5598FE028A9B635BA244B012E885275E7678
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
