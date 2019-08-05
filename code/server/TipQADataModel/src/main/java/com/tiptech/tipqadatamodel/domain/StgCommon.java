// LINT_TAG 3B05A729740AB4E98AC3A8F1BC8D54A6D9061C6CEE7A717566A1DA2187804000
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
