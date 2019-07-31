// LINT_TAG 7AA5CB80F5EE17BE9691B3E16B4327974F44F4A9274AEBDD544B7CF4B6B7DDD0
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
    private String commodityCode;
    private String status;
}

