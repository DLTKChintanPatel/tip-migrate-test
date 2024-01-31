// LINT_TAG C5714B9B2509905B4635BB74E7D2B33A911B0DA46905F15B170CB5BF9D5D685C
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;

public class VendorOrganizationList {

    @JsonProperty("purchasingOrganization")
    public String purchasingOrganization;

    @JsonProperty("companyCode")
    public String companyCode;
}
