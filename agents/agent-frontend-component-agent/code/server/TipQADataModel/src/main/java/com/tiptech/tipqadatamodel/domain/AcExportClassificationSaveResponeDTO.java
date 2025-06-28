// LINT_TAG 7166D6EF10E20831DBF3DF6C035CD9A8C6E893207ADA4C18B9EC460A318B8889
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
