// LINT_TAG 888146FF82626C4846C95E0D855FB0EF0EDFE8408686855293B6B9E8D9D79993
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;

public class WarehouseFilterItem {

    @JsonProperty("RSTATUS")
    public String RSTATUS;

    @JsonProperty("FilterField")
    public String filterField;
}
