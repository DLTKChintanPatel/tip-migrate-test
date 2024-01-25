// LINT_TAG 7FDFDAE02946AB8B44D25A25C510021711DFE8DEED545D2FB0244F6A15BCBD3
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;

public class OrganizationFilterItem {

    @JsonProperty("RSTATUS")
    public String RSTATUS;

    @JsonProperty("FilterField")
    public String filterField;
}
