// LINT_TAG AD3A7230521DB38DC1A9EA5AD3BDADF66E33C7FC6F9A2D99ECDE5B7A49C87BB8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.DMTypeDAO;
import com.tiptech.tipqadatamodel.domain.DmType;
import com.tiptech.tipqadatamodel.domain.DmTypeToAprovals;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.DMTypeRespListResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmTypeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ExportBuSettingsRequestDTO;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import com.tiptech.tipqaservices.dto.DmTypeDataDTO;
import com.tiptech.tipqaservices.dto.ExportTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.ExportTypeSettingsResponseDTO;
import org.apache.commons.beanutils.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "ImportExportBuSettingsService")
@Scope("singleton")
public class ImportExportBuSettingsService {

    @Autowired
    private DMDocumentService dmDocumentService;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private DMTypeDAO dmTypeDAO;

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

    public ExportTypeSettingsResponseDTO exportBuSettings(ExportBuSettingsRequestDTO request) throws Exception {
        ExportTypeSettingsResponseDTO responseDTO = new ExportTypeSettingsResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<String> approvalKeys = new ArrayList<>();

        if ("T".equals(request.getShouldExportDmType())) {
            responseDTO.setDmTypeDataList(exportDmData(request.getDmTypeList(), approvalKeys, buList));
        }

//        List<GApprGroups> gApprGroupsList = gApprovalGroupsDAO.getApprovalGroupsList(request.getBusinessUnit(), approvalKeys);
//        responseDTO.getBuSettingsTypeRelation().setgApprGroups(gApprGroupsList);
        return responseDTO;
    }

    private List<DmTypeDataDTO> exportDmData(List<String> dmTypes, List<String> approvalKeys, List<String> buList ) throws Exception {
        List<DmTypeDataDTO> dmTypeDataList = new ArrayList<>();
        List<DmType> dmTypeList = dmTypeDAO.getDMTypesToCreate(buList, dmTypes);
        List<DmTypeToAprovals> approvalList = dmTypeDAO.getDmTypeAprovalList(buList.get(0), dmTypes);
//        List<DmTypeToCatRel> categoryList = dmCategoryDAO.getDmCategoryList(buList.get(0),dmTypes );

        List<String> newApprovalKeys = approvalList.stream()
                .distinct()
                .filter(item -> !approvalKeys.contains(item.getApprovalGroup()))
                .map(item -> item.getApprovalGroup())
                .collect(Collectors.toList());

        approvalKeys.addAll(newApprovalKeys);

        for(DmType dmType: dmTypeList) {
            DmTypeDataDTO dmTypeData = new DmTypeDataDTO();
            BeanUtils.copyProperties(dmTypeData, dmType);
            List<DmTypeToAprovals> dmTypeToAprovals = approvalList.stream()
                    .filter(item -> item.getDmTypeCode().equals(dmType.getDmTypeCode()))
                    .collect(Collectors.toList());
            dmTypeData.setDmTypeToAprovals(dmTypeToAprovals);

            dmTypeDataList.add(dmTypeData);
        }



        return dmTypeDataList;
    }

}
