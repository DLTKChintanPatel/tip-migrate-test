// LINT_TAG 37DD29357B1A9BCC716CF1B5018B825867242E5731A2B1E26EA28CB893EDC258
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

