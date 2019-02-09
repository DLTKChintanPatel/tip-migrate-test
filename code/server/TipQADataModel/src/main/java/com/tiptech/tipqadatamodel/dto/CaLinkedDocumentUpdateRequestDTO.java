// LINT_TAG 3566DD5F56D0AF8CB31FAE5E029DE19F3B051612E9FBE55D9EA4E4E484632ADF

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CaLinkedDocuments;

/**
 *
 * @author Anand
 */
public class CaLinkedDocumentUpdateRequestDTO extends BaseRequestDTO{
    
    private CaLinkedDocuments linkedDocument;
    private String businessUnit;

    public CaLinkedDocuments getLinkedDocument() {
        return linkedDocument;
    }

    public void setLinkedDocument(CaLinkedDocuments linkedDocument) {
        this.linkedDocument = linkedDocument;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

}
