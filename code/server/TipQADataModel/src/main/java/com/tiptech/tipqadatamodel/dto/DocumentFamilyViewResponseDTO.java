/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Anand
 */
public class DocumentFamilyViewResponseDTO extends BaseDTO{
    private List<DocumentFamilyTreeView> documentFamilyTreeView;
    private DocumentFamilyNodeView DocumentFamilyNodeView;

    public List<DocumentFamilyTreeView> getDocumentFamilyTreeView() {
        return documentFamilyTreeView;
    }

    public void setDocumentFamilyTreeView(List<DocumentFamilyTreeView> documentFamilyTreeView) {
        this.documentFamilyTreeView = documentFamilyTreeView;
    }

    public DocumentFamilyNodeView getDocumentFamilyNodeView() {
        return DocumentFamilyNodeView;
    }

    public void setDocumentFamilyNodeView(DocumentFamilyNodeView DocumentFamilyNodeView) {
        this.DocumentFamilyNodeView = DocumentFamilyNodeView;
    }

}
