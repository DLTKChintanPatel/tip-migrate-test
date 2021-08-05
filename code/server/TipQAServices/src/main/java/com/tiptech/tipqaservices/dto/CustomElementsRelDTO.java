// LINT_TAG BDD5F5BFDE4DC0A858358DDFE458B3EED00EDB38521B5B9B196916FD4467D498
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.domain.GUiRecordsToElements;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;

import java.util.List;

public class CustomElementsRelDTO extends BaseDTO {
    private GUiCustomRecords gUiCustomRecords;
    private List<CustomElementDTO> customElements;
    private List<GUiLayoutDTO> gUiLayoutList;
    private List<GUiRecordsToElements> gUiRecordsToElementsList;

    public List<CustomElementDTO> getCustomElements() {
        return customElements;
    }

    public void setCustomElements(List<CustomElementDTO> customElements) {
        this.customElements = customElements;
    }

    public GUiCustomRecords getgUiCustomRecords() {
        return gUiCustomRecords;
    }

    public void setgUiCustomRecords(GUiCustomRecords gUiCustomRecords) {
        this.gUiCustomRecords = gUiCustomRecords;
    }

    public List<GUiLayoutDTO> getgUiLayoutList() {
        return gUiLayoutList;
    }

    public void setgUiLayoutList(List<GUiLayoutDTO> gUiLayoutList) {
        this.gUiLayoutList = gUiLayoutList;
    }

    public List<GUiRecordsToElements> getgUiRecordsToElementsList() {
        return gUiRecordsToElementsList;
    }

    public void setgUiRecordsToElementsList(List<GUiRecordsToElements> gUiRecordsToElementsList) {
        this.gUiRecordsToElementsList = gUiRecordsToElementsList;
    }
}
