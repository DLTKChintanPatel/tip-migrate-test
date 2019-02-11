// LINT_TAG 352B2AF66C36007ECCBCF533F69DCE137051832653C6BF11B0B8DCCF6311AA5A

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CaLinkedDocuments;
import java.util.List;

/**
 *
 * @author Anand
 */
public class CaLinkedDocumentListResponseDTO extends BaseDTO{
    private List<CaLinkedDocuments> linkedDocumentList;

    public List<CaLinkedDocuments> getLinkedDocumentList() {
        return linkedDocumentList;
    }

    public void setLinkedDocumentList(List<CaLinkedDocuments> linkedDocumentList) {
        this.linkedDocumentList = linkedDocumentList;
    }
}
