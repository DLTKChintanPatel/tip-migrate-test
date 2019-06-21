// LINT_TAG 32153CBA85A2CC7A1610274C023A4C40CCEE8C54267BCDAC7B82C289FC358A73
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
}

