// LINT_TAG 3ED0BECEB64E984679B82FF9CF973DE4942441F2DBA9CEA95CB62FC208368ABC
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

    public void setDefaultValues(AgentInfoDTO agentInfo) {
        this.setBusinessUnit(agentInfo.getBusinessUnit());
        this.setHostImportedAt(new Date());
        this.setHostMrpType(agentInfo.getMrpType());
        this.setrStatus("A");
        this.setTransactionType("A");
    }
}
