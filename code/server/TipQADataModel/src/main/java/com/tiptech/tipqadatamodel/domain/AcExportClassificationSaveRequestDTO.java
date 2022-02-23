// LINT_TAG 636D7D8FB7E26AC05653748F83F370804579A07149A2CA346F8AD1143B24C3EC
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
    private boolean isReactivating;
    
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

    public boolean isReactivating() {
        return isReactivating;
    }

    public void setIsReactivating(boolean reactivating) {
        this.isReactivating = reactivating;
    }
}
