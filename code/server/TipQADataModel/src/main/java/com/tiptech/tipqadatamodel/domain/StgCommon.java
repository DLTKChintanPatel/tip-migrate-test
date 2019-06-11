// LINT_TAG 1A3DD9F3D648697B6CC59E89A53DEA3495F31C501B2C93E423EA6AAF26E66D51
package com.tiptech.tipqadatamodel.domain;


import lombok.Getter;
import lombok.Setter;

import java.sql.Clob;
import java.util.Date;

/**
 * @author touhid
 */
@Getter
@Setter
public class StgCommon extends StgBase {
    private long id;
    private String transactionType;
    private String rStatus;
    private String businessUnit;

    private Long errorCode;
    private Clob errorMsg;

    private Date hostImportedAt;
    private Date hostModifiedAt;
    private String hostMrpType;
    private String hostOrganization;
}
