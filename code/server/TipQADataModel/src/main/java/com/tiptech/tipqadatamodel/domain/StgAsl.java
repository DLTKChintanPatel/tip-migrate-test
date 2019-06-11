// LINT_TAG 556453A4741A380C4B6D78AC4DE1A0415312AA8A573F2DFC86AC5241950D9631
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
}

