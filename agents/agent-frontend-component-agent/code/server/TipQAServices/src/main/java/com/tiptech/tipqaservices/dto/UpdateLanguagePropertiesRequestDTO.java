// LINT_TAG D1A456625301A8335C1E944FB87F4DB2D8598C5C8B93B6A03F3CAAE824F11046

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.KeyLabelDTO;

import java.util.List;

public class UpdateLanguagePropertiesRequestDTO extends BaseRequestDTO {
    List<KeyLabelDTO> changes;
    private String language;

    public List<KeyLabelDTO> getChanges() {
        return changes;
    }

    public void setChanges(List<KeyLabelDTO> changes) {
        this.changes = changes;
    }

    public String getLanguage() {
        return language;
    }

    public void setLanguage(String language) {
        this.language = language;
    }
}
