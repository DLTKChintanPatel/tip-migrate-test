// LINT_TAG D003159AE959C33678D724CCD618517E7F18BFBD8C11913D5200C04ADA9A1D46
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
