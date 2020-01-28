// LINT_TAG 27783A3A128EF09A5F8F5C5AE97B26679BF0CC1DCD2E8AB83E62F6C3D5D256ED
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class FindSupplierResponseDTO extends BaseDTO{
    private List<FindSupplierRecordDataDTO> gVendorDataList;

    public List<FindSupplierRecordDataDTO> getgVendorDataList() {
        return gVendorDataList;
    }

    public void setgVendorDataList(List<FindSupplierRecordDataDTO> gVendorDataList) {
        this.gVendorDataList = gVendorDataList;
    }
    
}
