// LINT_TAG 5704AEF55CDA7B6A7BFDDF5CBE4B392687DBB7195E61A7061E53312D6B63C74F
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GCharMngmntBubbles;

public class GCharMngmntBubbleResultDTO extends GCharMngmntBubbles {

    private String bubbleLocationString;
    private String bubbleTextString;
    private String charDimPropertiesString;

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

    public String getCharDimPropertiesString() {
        return charDimPropertiesString;
    }

    public void setCharDimPropertiesString(String charDimPropertiesString) {
        this.charDimPropertiesString = charDimPropertiesString;
    }
}
