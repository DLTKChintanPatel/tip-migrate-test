// LINT_TAG CAEED7A321B906E8395219F724FD17972DE8CB3F17A2F894DCA7AADDFD90EE9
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

