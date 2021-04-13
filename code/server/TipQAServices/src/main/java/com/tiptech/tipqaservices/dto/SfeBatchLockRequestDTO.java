// LINT_TAG 402DBFD70730D91E7E3F8274BE0672C6F8B5D50DFC001D71517741CB03BC1A01
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class SfeBatchLockRequestDTO extends BaseRequestDTO {
    private long sfeBatchRecordsPk;
    private String loginId;
    private String moduleCode;

    public long getSfeBatchRecordsPk() {
        return sfeBatchRecordsPk;
    }

    public void setSfeBatchRecordsPk(long sfeBatchRecordsPk) {
        this.sfeBatchRecordsPk = sfeBatchRecordsPk;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getModuleCode() {
        return moduleCode;
    }

    public void setModuleCode(String moduleCode) {
        this.moduleCode = moduleCode;
    }
}
