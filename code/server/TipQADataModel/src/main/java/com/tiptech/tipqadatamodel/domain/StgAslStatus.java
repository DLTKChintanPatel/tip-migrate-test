// LINT_TAG F4E8251843B4AA23157A4DC3255DE2420B791B5C08FD4FB8384658067F27A818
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
