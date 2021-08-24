// LINT_TAG C4296298A5958F1279E3DCDF175F05A7241A9DB90B22A54C3C8E82002AC411EB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ActiveDirectoryAndDatabaseFieldMap;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class ActiveDirectoryStgTableMapRespDTO extends BaseDTO {
    private List<ActiveDirectoryAndDatabaseFieldMap> activeDirectoryAndDatabaseFieldMapList;

    public List<ActiveDirectoryAndDatabaseFieldMap> getActiveDirectoryAndDatabaseFieldMapList() {
        return activeDirectoryAndDatabaseFieldMapList;
    }

    public void setActiveDirectoryAndDatabaseFieldMapList(List<ActiveDirectoryAndDatabaseFieldMap> activeDirectoryAndDatabaseFieldMapList) {
        this.activeDirectoryAndDatabaseFieldMapList = activeDirectoryAndDatabaseFieldMapList;
    }
}
