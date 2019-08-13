// LINT_TAG 411ECAEB240EE8C6C3F2AFE4BE2FD3F9722490D9D7A200C13D10BFC354F501E8
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;

public class WarehouseFilterItem {

    @JsonProperty("RSTATUS")
    public String RSTATUS;

    @JsonProperty("FilterField")
    public String filterField;
}
