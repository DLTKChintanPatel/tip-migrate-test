// LINT_TAG 821CE29D22BF8EA672ACEFA0EF4AEFD2F3145028D93AF265BA4F5A9D7F9CB3CD
package com.tiptech.tipqaservices.dto;

import java.util.List;

public class NCTypeTaskPLanTemplateRequestDTO extends NcBaseDTO {
    private List<String> dispositionCodes;

    public List<String> getDispositionCodes() {
        return dispositionCodes;
    }

    public void setDispositionCodes(List<String> dispositionCodes) {
        this.dispositionCodes = dispositionCodes;
    }
}
