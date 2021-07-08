// LINT_TAG 6DF5E8758B4CCAB9CA96389695D72E61621B6BCF36EC71C7E8C48BA2A74FF829
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCharMngmntBubbles;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class CharManagementBubblesDTO extends BaseDTO {
    List<GCharMngmntBubbles> bubblesList;

    public List<GCharMngmntBubbles> getBubblesList() {
        return bubblesList;
    }

    public void setBubblesList(List<GCharMngmntBubbles> bubblesList) {
        this.bubblesList = bubblesList;
    }
}
