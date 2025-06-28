// LINT_TAG 12AB0A0AF00877F9BC125ED2FDCA20242AAA0BA18B79BF6CE62A136605A0AB43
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
