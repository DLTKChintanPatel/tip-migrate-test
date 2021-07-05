// LINT_TAG 42533DB04F04F6F4F239603D4DA505043C5AEC3242FC2ECD9C20DC8D341FDDCE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class CustomDataSaveRequestDTO extends BaseRequestDTO {
    List<CustomElementDataDTO> customElementsData;
    private String loginId;
    private long moduleSn;
    private String screenName;

    public List<CustomElementDataDTO> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<CustomElementDataDTO> customElementsData) {
        this.customElementsData = customElementsData;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public long getModuleSn() {
        return moduleSn;
    }

    public void setModuleSn(long moduleSn) {
        this.moduleSn = moduleSn;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }
}
