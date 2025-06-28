// LINT_TAG 979ABF5E08E02B73B9F2264818E4A4E5F1AE69E196C269425AE0FD81768369BD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DmDocument;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author rs
 */
public class DmCreateMultipleResponseDTO extends BaseDTO{
    private List<DmDocument> documentList = new ArrayList<>();

    public List<DmDocument> getDocumentList() {
        return documentList;
    }

    public void setDocumentList(List<DmDocument> documentList) {
        this.documentList = documentList;
    }
    
    public void addDocumentList(DmDocument documentList) {
        this.documentList.add(documentList);
    }
}
