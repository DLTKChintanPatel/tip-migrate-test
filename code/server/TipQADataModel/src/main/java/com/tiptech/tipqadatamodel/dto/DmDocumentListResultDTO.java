// LINT_TAG 55C9773DA9FF2239DF5E2B3D5C8A5AB55123822CE606CB585A63ACDE2C5E960B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 * @author jmc
 */
public class DmDocumentListResultDTO extends BaseDTO {
    private List<DmDocumentResultDTO> resultList;

    public DmDocumentListResultDTO() {
    }

    public List<DmDocumentResultDTO> getResultList() {
        return resultList;
    }

    public void setResultList(List<DmDocumentResultDTO> resultList) {
        this.resultList = resultList;
    }
}
