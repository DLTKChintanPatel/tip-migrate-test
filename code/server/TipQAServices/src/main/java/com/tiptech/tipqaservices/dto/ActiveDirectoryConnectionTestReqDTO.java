// LINT_TAG E65A503E14A9BAAFAD2077ED9B4C6BD7FE8866ED78815FCFE9AC2EFAAAF9DD48
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ActiveDirectoryConfigurationObj;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ActiveDirectoryConnectionTestReqDTO extends BaseRequestDTO {
    private ActiveDirectoryConfigurationObj activeDirectoryConfigurationObj;

    public ActiveDirectoryConfigurationObj getActiveDirectoryConfigurationObj() {
        return activeDirectoryConfigurationObj;
    }

    public void setActiveDirectoryConfigurationObj(ActiveDirectoryConfigurationObj activeDirectoryConfigurationObj) {
        this.activeDirectoryConfigurationObj = activeDirectoryConfigurationObj;
    }
}
