// LINT_TAG 93ACE5426E8FD76D33AB58FD310DAB211A94F3DD358DCDEF172E2B1CB053D801
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DmAging;
import com.tiptech.tipqadatamodel.domain.DmDocumentHist;
import java.util.List;

/**
 *
 * @author CSD5597
 */
public class DmDocumentHistoryResponseDTO extends BaseDTO{
    
    private List<DmDocumentHist> dmDocumentHist;
    private List<DmAging> dmDocumentActionList;

    public List<DmDocumentHist> getDmDocumentHist() {
        return dmDocumentHist;
    }

    public void setDmDocumentHist(List<DmDocumentHist> dmDocumentHist) {
        this.dmDocumentHist = dmDocumentHist;
    }

    public List<DmAging> getDmDocumentActionList() {
        return dmDocumentActionList;
    }

    public void setDmDocumentActionList(List<DmAging> dmDocumentActionList) {
        this.dmDocumentActionList = dmDocumentActionList;
    }
    
}
