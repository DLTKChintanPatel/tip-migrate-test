// LINT_TAG 6BA519635366366F597A10B5C9E72B56AAB053F67C0B500F3FBC0EE5AA6AD75C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmRecord;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class AuditSchedulingQueryResponseDTO extends BaseDTO{
    private List<AmRecord> amRecordList;

    public List<AmRecord> getAmRecordList() {
        return amRecordList;
    }

    public void setAmRecordList(List<AmRecord> amRecordList) {
        this.amRecordList = amRecordList;
    }

    @Override
    public String toString() {
        return "AuditSchedulingQueryResponseDTO{" + "amRecordList=" + amRecordList + '}';
    }


     
    
}
