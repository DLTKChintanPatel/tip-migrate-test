// LINT_TAG D2D6677F386499881C9C2A1F0C3D778FA95DD0092743E5E45CBCC9A321D36BF6
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author tab
 */
public class ListDMDocumentsResponseDTO extends BaseDTO {
    
    private List<DMDocumentDTO> dmDocumentList;

    public List<DMDocumentDTO> getDmDocumentList() {
        return dmDocumentList;
    }

    public void setDmDocumentList(List<DMDocumentDTO> dmDocumentList) {
        this.dmDocumentList = dmDocumentList;
    }
}
