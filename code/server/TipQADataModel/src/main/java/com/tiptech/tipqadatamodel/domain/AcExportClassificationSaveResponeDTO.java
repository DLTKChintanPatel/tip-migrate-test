// LINT_TAG EB84E9877665D12A9C1707639BA984AB6548E37F50F09EE1CFD3DFDE0A52494F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author mwi
 */
public class AcExportClassificationSaveResponeDTO extends BaseDTO{
    
    private AcExportClassification exportClassificationRecord;
    
    public AcExportClassificationSaveResponeDTO() {
    }

    public AcExportClassification getExportClassificationRecord() {
        return exportClassificationRecord;
    }

    public void setExportClassificationRecord(AcExportClassification exportClassificationRecord) {
        this.exportClassificationRecord = exportClassificationRecord;
    }
    
}
