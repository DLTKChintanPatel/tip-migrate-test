// LINT_TAG 46DF578A4D7960B80A0108342D7489A2AD8F8D687B2573EF0882AC189EFDB525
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
