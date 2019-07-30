// LINT_TAG F7571828F763E26EB7E20568D47E60E0141126B2CED25CBB1BFC208C26AC2BF7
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
