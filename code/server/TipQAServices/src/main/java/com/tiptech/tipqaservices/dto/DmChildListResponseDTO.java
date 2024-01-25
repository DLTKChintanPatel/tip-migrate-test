// LINT_TAG 6F15E8785991F8BE5008DA07CFA7E94C46C859F297DDD8B19C9109FA6F4BB554
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.DmChildDocsResponseDTO;

import java.util.List;

public class DmChildListResponseDTO extends BaseDTO {

    private List<DmChildDocsResponseDTO> childDocs;

    public DmChildListResponseDTO() {
    }

    public List<DmChildDocsResponseDTO> getChildDocs() {
        return childDocs;
    }

    public void setChildDocs(List<DmChildDocsResponseDTO> childDocs) {
        this.childDocs = childDocs;
    }
}
