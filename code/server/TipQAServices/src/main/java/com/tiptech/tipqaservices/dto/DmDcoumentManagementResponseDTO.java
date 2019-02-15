// LINT_TAG F0FA7F1471AE1C438E316E9FB171463B1A12D44897669FD86FCD634D0149072F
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
