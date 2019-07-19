// LINT_TAG 94A1AC51919E59523DA78E9FF01C432ECFDB70308C4A73F383485EA1BA49376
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
