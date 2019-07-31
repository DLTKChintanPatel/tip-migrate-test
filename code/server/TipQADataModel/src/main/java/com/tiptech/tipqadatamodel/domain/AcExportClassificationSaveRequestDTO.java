// LINT_TAG 827625AC4A07751F3E6F9A53ABCE05CB72A4829916D792496185C1B7FF01CB89
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

/**
 *
 * @author mwi
 */
public class AcExportClassificationSaveRequestDTO {
    
    private AcExportClassification exportClassificationRecord;
    private boolean isNew;
    
    public AcExportClassificationSaveRequestDTO() {
    }

    public AcExportClassification getExportClassificationRecord() {
        return exportClassificationRecord;
    }

    public void setExportClassificationRecord(AcExportClassification exportClassificationRecord) {
        this.exportClassificationRecord = exportClassificationRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
    
}
