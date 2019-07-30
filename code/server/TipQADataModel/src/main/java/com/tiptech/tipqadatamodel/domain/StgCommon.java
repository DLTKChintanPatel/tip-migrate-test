// LINT_TAG 8EEE9661FC4ABC1185127D6B8FE8EAF1BFBDECB38BB260C588B1D69CF49C4DFA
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
