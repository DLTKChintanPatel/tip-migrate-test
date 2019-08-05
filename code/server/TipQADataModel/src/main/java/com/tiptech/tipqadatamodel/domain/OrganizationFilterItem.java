// LINT_TAG F612FADDA8EA30085F0451CD25E9520D4378001237619BB4A9042ADA2822647
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;

public class OrganizationFilterItem {

    @JsonProperty("RSTATUS")
    public String RSTATUS;

    @JsonProperty("FilterField")
    public String filterField;
}
