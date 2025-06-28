/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Devraj
 */
public class GEscalationResponseDTO extends BaseDTO {

    private List<DmDocument> dmDocumentList;

    public List<DmDocument> getDmDocumentList() {
        return dmDocumentList;
    }

    public void setDmDocumentList(List<DmDocument> dmDocumentList) {
        this.dmDocumentList = dmDocumentList;
    }

}