// LINT_TAG AC9E4E57683C27FB246625F30F7D12F23B21190B9603BBCFB7E9A53F571B7391
package com.tiptech.tipqadatamodel.domain;


import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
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

    public void generateDefaultValues(AgentInfoDTO agentInfo) {
        super.generateDefaultValues(agentInfo);
        this.setHostImportedAt(new Date());
        this.setHostMrpType(agentInfo.getMrpType());
        this.setTransactionType("A");
    }
}
