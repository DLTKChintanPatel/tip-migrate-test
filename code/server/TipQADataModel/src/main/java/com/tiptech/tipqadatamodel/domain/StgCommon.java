// LINT_TAG E8B788ADF8F4E0F3B25192D4FD7391BE677C0D90BB6C1145B660307D3D04CCE2
package com.tiptech.tipqadatamodel.domain;


import lombok.Getter;
import lombok.Setter;

import java.util.Date;

/**
 * @author touhid
 */
@Getter
@Setter
public class StgCommon extends StgBase {
    private long id;
    private String transactionType;

    private Date hostImportedAt;
    private Date hostModifiedAt;
    private String hostMrpType;
    private String hostOrganization;
}
