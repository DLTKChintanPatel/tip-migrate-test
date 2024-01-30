// LINT_TAG 6631366276F918277EE4D03C98FB977F030BED4F24F25F899A97795B7201944E

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CaLinkedDocumentsRequestDTO;

/**
 *
 * @author Anand
 */
public class CaLinkedDocumentUpdateRequestDTO extends BaseRequestDTO{
    
    private CaLinkedDocumentsRequestDTO linkedDocument;
    private String businessUnit;

    public CaLinkedDocumentsRequestDTO getLinkedDocument() {
        return linkedDocument;
    }

    public void setLinkedDocument(CaLinkedDocumentsRequestDTO linkedDocument) {
        this.linkedDocument = linkedDocument;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

}
