// LINT_TAG 5A62667CBCB4DE6E9A92A59D7C20875D0ABF7B4D9840817E7A495ECF90D7F7D5
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GCharMngmntBubbleResultDTO;

import java.util.List;

public class CharManagementBubblesDTO extends BaseDTO {
    List<GCharMngmntBubbleResultDTO> bubblesList;

    public List<GCharMngmntBubbleResultDTO> getBubblesList() {
        return bubblesList;
    }

    public void setBubblesList(List<GCharMngmntBubbleResultDTO> bubblesList) {
        this.bubblesList = bubblesList;
    }
}
