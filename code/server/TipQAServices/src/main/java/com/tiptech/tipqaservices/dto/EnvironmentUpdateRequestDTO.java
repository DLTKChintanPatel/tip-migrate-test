// LINT_TAG BC612696316710C06ED60CDB00AB8B4C7897ABFBC8C5C657C53A31263367749B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChEnvironment;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class EnvironmentUpdateRequestDTO extends BaseRequestDTO{
    private ChEnvironment environment;
    private boolean isNew;
    private boolean isReactivating;

    public void setEnvironment(ChEnvironment environment) {
        this.environment = environment;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public ChEnvironment getEnvironment() {
        return environment;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public boolean isIsReactivating() { return isReactivating;}

    public void setIsReactivating(boolean reactivating) { isReactivating = reactivating;}
}
