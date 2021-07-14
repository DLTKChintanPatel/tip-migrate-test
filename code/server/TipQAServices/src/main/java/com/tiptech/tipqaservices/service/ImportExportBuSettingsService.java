// LINT_TAG AD3A7230521DB38DC1A9EA5AD3BDADF66E33C7FC6F9A2D99ECDE5B7A49C87BB8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.DMCategoryDAO;
import com.tiptech.tipqadatamodel.dao.DMTypeDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.domain.DmCatToAprovals;
import com.tiptech.tipqadatamodel.domain.DmCategory;
import com.tiptech.tipqadatamodel.domain.DmCategoryExt;
import com.tiptech.tipqadatamodel.domain.DmType;
import com.tiptech.tipqadatamodel.domain.DmTypePageHeaderRequestDTO;
import com.tiptech.tipqadatamodel.domain.DmTypeToAprovals;
import com.tiptech.tipqadatamodel.domain.DmTypeToCatRel;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.dto.*;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.BuSettingsTypeRelationDTO;
import com.tiptech.tipqaservices.dto.DmTypeDataDTO;
import com.tiptech.tipqaservices.dto.ExportTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.ExportTypeSettingsResponseDTO;
import org.apache.commons.beanutils.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import static java.util.Objects.isNull;

@Service(value = "ImportExportBuSettingsService")
@Scope("singleton")
public class ImportExportBuSettingsService {

    @Autowired
    private DMDocumentService dmDocumentService;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private DMTypeDAO dmTypeDAO;

    @Autowired
    private GApprovalGroupsDAO gApprovalGroupsDAO;

    @Autowired
    private DMCategoryDAO dmCategoryDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private DateUtils dateUtils;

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
        responseDTO.setBuSettingsTypeRelation(new BuSettingsTypeRelationDTO());
        List<String> buList = new ArrayList<>();
        buList.add(request.getBusinessUnit());
        List<String> approvalKeys = new ArrayList<>();
        List <String> dmCategoryCodeKeys = new ArrayList<>();

        if ("T".equals(request.getShouldExportDmType())) {
            responseDTO.setDmTypeDataList(exportDmData(request.getDmTypeList(), approvalKeys, dmCategoryCodeKeys, buList));
        }

        if (!approvalKeys.isEmpty()) {
            List<GApprGroups> gApprGroupsList = gApprovalGroupsDAO.getApprovalGroupsList(request.getBusinessUnit(), approvalKeys);
            responseDTO.getBuSettingsTypeRelation().setgApprGroups(gApprGroupsList);
        }

        if (!dmCategoryCodeKeys.isEmpty()) {
            //TODO, bring the relation list at once and svae the relation data separately
            List<DmCategory> dmCategoryList = dmCategoryDAO.getDMCategoryList(dmCategoryCodeKeys, request.getBusinessUnit());
            responseDTO.getBuSettingsTypeRelation().setDmCategories(dmCategoryList);
        }

        return responseDTO;
    }

    private List<DmTypeDataDTO> exportDmData(List<String> dmTypes, List<String> approvalKeys, List<String> dmCategoryCodeKeys, List<String> buList ) throws Exception {
        List<DmTypeDataDTO> dmTypeDataList = new ArrayList<>();
        List<DmType> dmTypeList = dmTypeDAO.getDMTypesToCreate(buList, dmTypes);
        List<DmTypeToAprovals> approvalList = dmTypeDAO.getDmTypeAprovalList(buList.get(0), dmTypes);
        List<DmTypeToCatRel> dmTypeToCatRelList = dmCategoryDAO.getDmTypeToCateRelList(buList.get(0),dmTypes );

        List<String> newApprovalKeys = approvalList.stream()
                .distinct()
                .filter(item -> !approvalKeys.contains(item.getApprovalGroup()))
                .map(item -> item.getApprovalGroup())
                .collect(Collectors.toList());

        approvalKeys.addAll(newApprovalKeys);

        List<String> newDmCategoryCodeKeys = dmTypeToCatRelList.stream()
                .distinct()
                .filter(item -> !dmCategoryCodeKeys.contains(item.getDmCategory()))
                .map(item -> item.getDmCategory())
                .collect(Collectors.toList());

        dmCategoryCodeKeys.addAll(newDmCategoryCodeKeys);

        for(DmType dmType: dmTypeList) {
            DmTypeDataDTO dmTypeData = new DmTypeDataDTO();
            BeanUtils.copyProperties(dmTypeData, dmType);

            List<DmTypeToAprovals> dmTypeToAprovals = approvalList.stream()
                    .filter(item -> item.getDmTypeCode().equals(dmType.getDmTypeCode()))
                    .collect(Collectors.toList());
            dmTypeData.setDmTypeToAprovals(dmTypeToAprovals);

            List<DmTypeToCatRel> dmTypeToCatRels = dmTypeToCatRelList.stream()
                    .filter(item -> item.getDmTypeCode().equals(dmType.getDmTypeCode()))
                    .collect(Collectors.toList());
            dmTypeData.setDmTypeToCatRels(dmTypeToCatRels);

            dmTypeDataList.add(dmTypeData);
        }

        return dmTypeDataList;
    }

    public BaseDTO importBuSettings(ExportTypeSettingsResponseDTO importObject) throws Throwable{
        BaseDTO response = new BaseDTO();

        if (!isNull(importObject.getDmTypeDataList())) {
            importDmData(importObject);
        }

        return response;
    }

    private void importDmData(ExportTypeSettingsResponseDTO importObject ) throws Throwable {
        List<DmTypeDataDTO> dmTypeDataList = importObject.getDmTypeDataList();
        List<String> dmTypes = new ArrayList<>();
        List<String> approvalKeys = new ArrayList<>();
        List<String> approvalsToSave = new ArrayList<>();
        List<String> dmCategoryCodeKeys = new ArrayList<>();
        List<String> dmCategoriesToSave = new ArrayList<>();
        List<GApprGroups> gApprGroupList = importObject.getBuSettingsTypeRelation().getgApprGroups();
        List<DmCategory> dmCategoryList = importObject.getBuSettingsTypeRelation().getDmCategories();
        String businessUnit = userInfo.getBusinessUnit();
        List<String> buList = new ArrayList<>();
        buList.add(businessUnit);

        for (DmTypeDataDTO dmTypeData: dmTypeDataList) {
            dmTypes.add(dmTypeData.getDmTypeCode());
            List<DmTypeToAprovals> dmTypeToAprovals = dmTypeData.getDmTypeToAprovals();
            if (!isNull(dmTypeToAprovals) && dmTypeToAprovals.size() > 0) {
                List<String> newApprovalKeys = dmTypeToAprovals.stream()
                        .distinct()
                        .filter(item -> !approvalKeys.contains(item.getApprovalGroup()))
                        .map(item -> item.getApprovalGroup())
                        .collect(Collectors.toList());
                approvalKeys.addAll(newApprovalKeys);
            }

            List<DmTypeToCatRel> dmTypeToCatRels = dmTypeData.getDmTypeToCatRels();
            if (!isNull(dmTypeToCatRels) && dmTypeToCatRels.size() > 0) {
                List<DmTypeToCatRel> dmCategoryCodeList = dmTypeData.getDmTypeToCatRels();
                List<String> newDmCategoryCodeKeys = dmCategoryCodeList.stream()
                        .distinct()
                        .filter(item -> !dmCategoryCodeKeys.contains(item.getDmCategory()))
                        .map(item -> item.getDmCategory())
                        .collect(Collectors.toList());
                dmCategoryCodeKeys.addAll(newDmCategoryCodeKeys);
            }
        }
        approvalsToSave = getApprovalKeysToSave(approvalKeys, businessUnit);

        if (approvalsToSave.size() > 0) {
            for(GApprGroups apprGroup: gApprGroupList) {
                if (approvalsToSave.contains(apprGroup.getApprovalGroup())) {
                    apprGroup.setBusinessUnit(businessUnit);
                    apprGroup.setGApprGroupsPk(0L);
                    gApprovalGroupsDAO.saveGAppGroups(apprGroup, true);
                }
            }
        }

        dmCategoriesToSave = getDmCategoryCodeKeysToSave(dmCategoryCodeKeys, businessUnit);

        if (dmCategoriesToSave.size() > 0) {
            for(DmCategory dmCategory: dmCategoryList) {
                if (dmCategoriesToSave.contains(dmCategory.getDmCategory())) {
                    dmCategory.setBusinessUnit(businessUnit);
                    dmCategory.setDmCategoryPk(0L);
                    dmCategoryDAO.saveOrUpdate(dmCategory);
                    DmCategoryExt ext = new DmCategoryExt(dmCategory.getDmCategoryPk(),userInfo.getLoginId(),
                            dateUtils.getCurrentDBDate(), dmCategory.getBusinessUnit());
                    dmCategoryDAO.saveOrUpdate(ext);
                    // TODO
//                    List<DmCatToAprovals> dmCatToAprovalsList = dmCategory.getDmCatToAprovalsList();
                }
            }
        }

        for (DmTypeDataDTO dmTypeData: dmTypeDataList) {
            DmType dmType = dmTypeDAO.getDmType(buList, dmTypeData.getDmTypeCode());
            if (dmType == null) {
                DmTypePageHeaderRequestDTO dmTypePageHeaderRequestDTO = prepareDmTypeSaveRequestDTO(dmTypeData, businessUnit);
                dmDocumentService.saveOrUpdateDmType(dmTypePageHeaderRequestDTO);
                dmType = dmTypeDAO.getDmType(buList, dmTypeData.getDmTypeCode());

                List<DmTypeToAprovals> dmTypeToAprovals = dmTypeData.getDmTypeToAprovals();
                saveDmTypeApprovalGroup(dmType, dmTypeToAprovals);

                List<DmTypeToCatRel> dmTypeToCatRels = dmTypeData.getDmTypeToCatRels();
                saveDmTypeToCatRel(dmType, dmTypeToCatRels);
            }
        }

    }

    private List<String> getApprovalKeysToSave(List<String> approvalKeys, String businessUnit) {
        List<String> approvalsToSave = new ArrayList<>();
        List<GApprGroups> gApprGroupsList = gApprovalGroupsDAO.getApprovalGroupsList(businessUnit, approvalKeys);

        List<String> existingApprovalKeys = gApprGroupsList.stream()
                .map(item -> item.getApprovalGroup())
                .collect(Collectors.toList());

        approvalsToSave = approvalKeys.stream()
                .filter(item -> !existingApprovalKeys.contains(item))
                .collect(Collectors.toList());

        return approvalsToSave;
    }

    private List<String> getDmCategoryCodeKeysToSave(List<String> dmCategoryCodeKeys, String businessUnit) {
        List<String> dmCategoriesToSave = new ArrayList<>();
        List<DmCategory> dmCategoryList = dmCategoryDAO.getDMCategoryList(dmCategoryCodeKeys, businessUnit);

        List<String> existingDmCategoryKeys = dmCategoryList.stream()
                .map(item -> item.getDmCategory())
                .collect(Collectors.toList());

        dmCategoriesToSave = dmCategoryCodeKeys.stream()
                .filter(item -> !existingDmCategoryKeys.contains(item))
                .collect(Collectors.toList());

        return dmCategoriesToSave;
    }

    private DmTypePageHeaderRequestDTO prepareDmTypeSaveRequestDTO(DmType dmType, String businessUnit) throws Exception{
        DmTypePageHeaderRequestDTO dmTypePageHeaderRequestDTO = new DmTypePageHeaderRequestDTO();
        BeanUtils.copyProperties(dmTypePageHeaderRequestDTO, dmType);
        dmTypePageHeaderRequestDTO.setDmTypePk(0L);
        dmTypePageHeaderRequestDTO.setBusinessUnit(businessUnit);
        dmTypePageHeaderRequestDTO.setRevisedBy(userInfo.getLoginId());
        dmTypePageHeaderRequestDTO.setRevision(1L);
        dmTypePageHeaderRequestDTO.setRevisionDate(dateUtils.getCurrentDBDate());

        return dmTypePageHeaderRequestDTO;
    }

    private void saveDmTypeApprovalGroup(DmType dmType, List<DmTypeToAprovals> dmTypeToAprovals) throws Throwable{
        DmTypeToAprovalsRequestDTO dmTypeToAprovalsRequestDTO = new DmTypeToAprovalsRequestDTO();
        for (DmTypeToAprovals dmTypeToAproval: dmTypeToAprovals){
            dmTypeToAproval.setBusinessUnit(userInfo.getBusinessUnit());
            dmTypeToAproval.setDmTypeToAprovalsPk(0L);
        }
        dmTypeToAprovalsRequestDTO.setDmTypeCode(dmType.getDmTypeCode());
        dmTypeToAprovalsRequestDTO.setDmTypeToAprovalsList(dmTypeToAprovals);
        dmDocumentService.saveOrUpdateDmTypeToApprovals(dmTypeToAprovalsRequestDTO);
    }

    private void saveDmTypeToCatRel(DmType dmType, List<DmTypeToCatRel> dmTypeToCatRels) throws Throwable{
        DmTypeToCatRelRequestDTO dmTypeToCatRelDTO = new DmTypeToCatRelRequestDTO();
        for (DmTypeToCatRel dmTypeToCatRel: dmTypeToCatRels){
            dmTypeToCatRel.setBusinessUnit(userInfo.getBusinessUnit());
            dmTypeToCatRel.setDmTypeToCatRelPk(0L);
        }
        dmTypeToCatRelDTO.setDmTypeCode(dmType.getDmTypeCode());
        dmTypeToCatRelDTO.setBusinessUnit(userInfo.getBusinessUnit());
        dmTypeToCatRelDTO.setDmTypeToCatRelList(dmTypeToCatRels);
        dmDocumentService.saveOrUpdateDmTypeToCatRel(dmTypeToCatRelDTO);
    }

}
