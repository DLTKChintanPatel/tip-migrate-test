// LINT_TAG 5A70DFC672AB47C29FFA592A5A53ADD6BBDD702816315784D3BBF0E4780D93B7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.domain.DmDocumentToKeyword;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author CSD5597
 */
public class DmDcoumentManagementResponseDTO extends BaseDTO {
    
   private  DmDocument dmDocument;
   private List<DmDocumentToKeyword> dmDocumentToKeywordList;

    public List<DmDocumentToKeyword> getDmDocumentToKeywordList() {
        return dmDocumentToKeywordList;
    }

    public void setDmDocumentToKeywordList(List<DmDocumentToKeyword> dmDocumentToKeywordList) {
        this.dmDocumentToKeywordList = dmDocumentToKeywordList;
    }

    public DmDocument getDmDocument() {
        return dmDocument;
    }

    public void setDmDocument(DmDocument dmDocument) {
        this.dmDocument = dmDocument;
    }
   
}
