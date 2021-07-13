// LINT_TAG 9F6D0E3028C8F3C41867B202BC7E7B151B6D389E198854A8CFCC3610E25D496B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.domain.DmType;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.DMTypeRespListResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmTypeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ExportBuSettingsRequestDTO;
import java.util.List;
import java.util.stream.Collectors;

import com.tiptech.tipqaservices.dto.ExportTypeListResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "ImportExportBuSettingsService")
@Scope("singleton")
public class ImportExportBuSettingsService {

    @Autowired
    private DMDocumentService dmDocumentService;

    public ExportTypeListResponseDTO getExportTypeLists(BaseRequestDTO request) {
        ExportTypeListResponseDTO responseDTO = new ExportTypeListResponseDTO();

        responseDTO.setDmTypeList(getExportDmTypeList(request));

        return responseDTO;
    }

    private List<String> getExportDmTypeList(BaseRequestDTO request) {
        DmTypeListRequestDTO dmTypeRequest = new DmTypeListRequestDTO();
        dmTypeRequest.setBusinessUnit(request.getBusinessUnit());
        DMTypeRespListResponseDTO dmTypeResponse = dmDocumentService.getDMTypesToCreate(dmTypeRequest);
        List<String> response = dmTypeResponse.getDmTypeList().stream()
                                .map(DmType::getDmTypeCode)
                                .collect(Collectors.toList());
        return response;
    }

    public ExportTypeListResponseDTO exportBuSettings(ExportBuSettingsRequestDTO request) {
        ExportTypeListResponseDTO responseDTO = new ExportTypeListResponseDTO();

        return responseDTO;
    }

}
