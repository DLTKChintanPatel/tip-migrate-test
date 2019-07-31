package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;

public class OrganizationFilterItem {

    @JsonProperty("RSTATUS")
    public String RSTATUS;

    @JsonProperty("FilterField")
    public String filterField;
}
