// LINT_TAG D793FE881A92823D60B5765C4105119D9363BFA16BCF8077DF3F7283DDFB54B3
package com.tiptech.tipqadatamodel.domain;


import lombok.Getter;
import lombok.Setter;

/**
 * @author touhid
 */
@Getter
@Setter
public class StgAslStatus extends StgCommon {
    private String statusCode;
    private String supplierStatus;
    private String statusDescription;
}
