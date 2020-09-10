// LINT_TAG B15386036C8AAFBE5D8F321D6EB7F7033943C18C38EC7B08AE93881183DFF779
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
