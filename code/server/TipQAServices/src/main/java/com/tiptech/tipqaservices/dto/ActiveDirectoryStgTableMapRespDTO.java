// LINT_TAG 8385D77A0F2AF3330A6307F2CAF7E41A90D32A7EF93FD8F6A2AF0E6836306B5E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ActiveDirectoryAndDatabaseFieldMap;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class ActiveDirectoryStgTableMapRespDTO extends BaseDTO {
    private List<ActiveDirectoryAndDatabaseFieldMap> activeDirectoryAndDatabaseFieldMapList;
    private List<String> activeDirectoryAttributesList;

    public List<ActiveDirectoryAndDatabaseFieldMap> getActiveDirectoryAndDatabaseFieldMapList() {
        return activeDirectoryAndDatabaseFieldMapList;
    }

    public void setActiveDirectoryAndDatabaseFieldMapList(List<ActiveDirectoryAndDatabaseFieldMap> activeDirectoryAndDatabaseFieldMapList) {
        this.activeDirectoryAndDatabaseFieldMapList = activeDirectoryAndDatabaseFieldMapList;
    }

    public List<String> getActiveDirectoryAttributesList() {
        return activeDirectoryAttributesList;
    }

    public void setActiveDirectoryAttributesList(List<String> activeDirectoryAttributesList) {
        this.activeDirectoryAttributesList = activeDirectoryAttributesList;
    }
}
