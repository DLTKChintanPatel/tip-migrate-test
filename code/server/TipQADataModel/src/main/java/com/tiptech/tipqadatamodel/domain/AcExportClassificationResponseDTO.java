// LINT_TAG 34F331B9491181F840BA24562208A0873192DB7EAA18897B82A8AA764550C535
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author mwi
 */
public class AcExportClassificationResponseDTO extends BaseDTO{
    
    private List<AcExportClassification> exportClassificationList;
    
    public AcExportClassificationResponseDTO() {
    }

    public List<AcExportClassification> getExportClassificationList() {
        return exportClassificationList;
    }

    public void setExportClassificationList(List<AcExportClassification> exportClassificationList) {
        this.exportClassificationList = exportClassificationList;
    }
    
}
