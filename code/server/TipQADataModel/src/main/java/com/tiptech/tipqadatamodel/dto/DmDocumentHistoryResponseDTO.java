// LINT_TAG EA264DDB97DBE2EF8124BBDDDCA6160D7455AE05E5CB7D53F563EBD23931C91E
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
