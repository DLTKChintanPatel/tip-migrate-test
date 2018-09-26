// LINT_TAG 643DD379539713A9DF1374571D3DA3650F9620D1B4AD05D1481BA5D1A11B699F
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AcIdSecgrpRel;
import java.util.List;

public class SaveLoginIdSecurityGroupRequest {
    private List<AcIdSecgrpRel> insertedSecurityGroups;
    private List<AcIdSecgrpRel> updatedSecurityGroups;
    private List<AcIdSecgrpRel> deletedSecurityGroups;

    public List<AcIdSecgrpRel> getDeletedSecurityGroups() {
        return deletedSecurityGroups;
    }

    public void setDeletedSecurityGroups(List<AcIdSecgrpRel> deletedSecurityGroups) {
        this.deletedSecurityGroups = deletedSecurityGroups;
    }

    public SaveLoginIdSecurityGroupRequest() {
    }

    public List<AcIdSecgrpRel> getInsertedSecurityGroups() {
        return insertedSecurityGroups;
    }

    public void setInsertedSecurityGroups(List<AcIdSecgrpRel> insertedSecurityGroups) {
        this.insertedSecurityGroups = insertedSecurityGroups;
    }

    public List<AcIdSecgrpRel> getUpdatedSecurityGroups() {
        return updatedSecurityGroups;
    }

    public void setUpdatedSecurityGroups(List<AcIdSecgrpRel> updatedSecurityGroups) {
        this.updatedSecurityGroups = updatedSecurityGroups;
    }
    
}
