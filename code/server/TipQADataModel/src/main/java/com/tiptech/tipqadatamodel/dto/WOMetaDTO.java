// LINT_TAG DA4B3F96319CD88B6C75B087B25BDBC3909A8421CF4FCEB92D3AB868CDF401FB
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public class WOMetaDTO {
    @JsonProperty
    public String intent;
    @JsonProperty("childWorkOrder")
    public String childWorkOrder;

    public String getIntent() {
        return intent;
    }

    public void setIntent(String intent) {
        this.intent = intent;
    }

    public String getChildWorkOrder() {
        return childWorkOrder;
    }

    public void setChildWorkOrder(String childWorkOrder) {
        this.childWorkOrder = childWorkOrder;
    }
}
