// LINT_TAG E5E74153101E5DD75CEFEBB15FC50F22CA65E1C622CF418E21A9FFDDFD23D63F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CaSuprecPopDetailAudit;
import com.tiptech.tipqadatamodel.domain.CaSuprecPopHeader;
import com.tiptech.tipqadatamodel.domain.CaSuprecPopHeaderAudit;
import java.util.List;

/**
 *
 * @author mwi
 */
public class CaSupplierRecoveryDataDTO extends BaseDTO {
      
    private CaSuprecPopHeader caSupplierRecoveryPopupHeaderData;
    private List<CaSuprecPopHeaderAudit> caSupplierRecoveryPopupHeaderAuditData;
    private List<CaSuprecPopDetailDTO> caSupplierRecoveryPopupDetailData;
    private List<CaSuprecPopDetailAudit> caSupplierRecoveryPopupDetailAuditData;
    private List<SupplierRecoveryDocTypeResponseDTO> documentTypeList;

    public CaSuprecPopHeader getCaSupplierRecoveryPopupHeaderData() {
        return caSupplierRecoveryPopupHeaderData;
    }

    public void setCaSupplierRecoveryPopupHeaderData(CaSuprecPopHeader caSupplierRecoveryPopupHeaderData) {
        this.caSupplierRecoveryPopupHeaderData = caSupplierRecoveryPopupHeaderData;
    }

    public List<CaSuprecPopHeaderAudit> getCaSupplierRecoveryPopupHeaderAuditData() {
        return caSupplierRecoveryPopupHeaderAuditData;
    }

    public void setCaSupplierRecoveryPopupHeaderAuditData(List<CaSuprecPopHeaderAudit> caSupplierRecoveryPopupHeaderAuditData) {
        this.caSupplierRecoveryPopupHeaderAuditData = caSupplierRecoveryPopupHeaderAuditData;
    }

    public List<CaSuprecPopDetailDTO> getCaSupplierRecoveryPopupDetailData() {
        return caSupplierRecoveryPopupDetailData;
    }

    public void setCaSupplierRecoveryPopupDetailData(List<CaSuprecPopDetailDTO> caSupplierRecoveryPopupDetailData) {
        this.caSupplierRecoveryPopupDetailData = caSupplierRecoveryPopupDetailData;
    }

    public List<CaSuprecPopDetailAudit> getCaSupplierRecoveryPopupDetailAuditData() {
        return caSupplierRecoveryPopupDetailAuditData;
    }

    public void setCaSupplierRecoveryPopupDetailAuditData(List<CaSuprecPopDetailAudit> caSupplierRecoveryPopupDetailAuditData) {
        this.caSupplierRecoveryPopupDetailAuditData = caSupplierRecoveryPopupDetailAuditData;
    }

    public List<SupplierRecoveryDocTypeResponseDTO> getDocumentTypeList() {
        return documentTypeList;
    }

    public void setDocumentTypeList(List<SupplierRecoveryDocTypeResponseDTO> documentTypeList) {
        this.documentTypeList = documentTypeList;
    }
    
}
