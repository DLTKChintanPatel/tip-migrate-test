// LINT_TAG 299C1B6D43E2F5433136A055748A5940B148558FCC8F83BB9F9A4DE0E093ADD3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author Anand
 */
public class DocumentFamilyViewResponseDTO extends BaseDTO{
    private List<DocumentFamilyTreeView> documentFamilyTreeView = new ArrayList<>();
    private DocumentFamilyNodeView DocumentFamilyNodeView;
    private List<DocumentFamilyNodeView> documentFamilyNodeViewList = new ArrayList<>();
    private List<String> parentDmDocRevList = new ArrayList<>();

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

    public void addDocumentFamilyTreeView(List<DocumentFamilyTreeView> documentFamilyTreeView) {
        this.documentFamilyTreeView.addAll(documentFamilyTreeView);
    }

    public List<DocumentFamilyNodeView> getDocumentFamilyNodeViewList() {
        return documentFamilyNodeViewList;
    }

    public void setDocumentFamilyNodeViewList(List<DocumentFamilyNodeView> documentFamilyNodeViewList) {
        this.documentFamilyNodeViewList = documentFamilyNodeViewList;
    }
    public List<String> getParentDmDocRevList() {
        return parentDmDocRevList;
    }

    public void setParentDmDocRevList(List<String> parentDmDocRevList) {
        this.parentDmDocRevList = parentDmDocRevList;
    }
}
