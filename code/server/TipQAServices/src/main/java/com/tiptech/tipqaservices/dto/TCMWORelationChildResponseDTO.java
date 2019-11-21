// LINT_TAG 1310D185C14FB1032F1D3CBDB60B19F3D72901155885EBB7E2E213A1A625DC32
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.TCMWORelationChildDTO;

public class TCMWORelationChildResponseDTO extends BaseDTO {
    
    TCMWORelationChildDTO tcmWoRelationChild;

    public TCMWORelationChildDTO getTcmWoRelationChild() {
        return tcmWoRelationChild;
    }

    public void setTcmWoRelationChild(TCMWORelationChildDTO tcmWoRelationChild) {
        this.tcmWoRelationChild = tcmWoRelationChild;
    }
}
