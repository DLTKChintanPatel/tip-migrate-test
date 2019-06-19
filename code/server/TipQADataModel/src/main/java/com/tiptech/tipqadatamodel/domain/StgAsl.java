// LINT_TAG 8D698B2C49436D085C036A12D7912A3CAAD285BA562AB2620C2E47E05C58A9E6
package com.tiptech.tipqadatamodel.domain;

import lombok.Getter;
import lombok.Setter;

/**
 * @author touhid
 */
@Getter
@Setter
public class StgAsl extends StgCommon {
    private String supplierNumber;
    private String siteCode;
    private String partNumber;
    private String supplierStatus;
    private String commodityCode;
}

