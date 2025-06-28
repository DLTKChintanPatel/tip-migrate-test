// LINT_TAG 4558E574D2899D3EC70C933A312B5F734310673C3EF5AFD105960DFBEF594BA6
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GSkillLevelOverrideListRequestDTO extends BaseRequestDTO {

    private String moduleType;
    private long sn;

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public long getSn() {
        return sn;
    }

    public void setSn(long sn) {
        this.sn = sn;
    }

}
