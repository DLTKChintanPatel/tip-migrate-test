// LINT_TAG 49E278EFBBCE8DF197AC021469F133F991B5486CC18E0842630D00800B2693EF
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GCharMngmntBubbles;

public class GCharMngmntBubbleResultDTO extends GCharMngmntBubbles {

    private String bubbleLocationString;
    private String bubbleTextString;

    public String getBubbleLocationString() {
        return bubbleLocationString;
    }

    public void setBubbleLocationString(String bubbleLocationString) {
        this.bubbleLocationString = bubbleLocationString;
    }

    public String getBubbleTextString() {
        return bubbleTextString;
    }

    public void setBubbleTextString(String bubbleTextString) {
        this.bubbleTextString = bubbleTextString;
    }
}
