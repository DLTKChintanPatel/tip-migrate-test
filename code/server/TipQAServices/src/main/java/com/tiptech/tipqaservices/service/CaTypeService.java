// LINT_TAG 8D816286A8619A6B89ADE94AA2EDD23FFF6DE81A4989C85C9EC75561AC5CFBEB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.CaApprovals;
import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.domain.CaTypeCaCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeCategoryCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeCcCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeDefectLocationRel;
import com.tiptech.tipqadatamodel.dto.CaTypeCategoryCdRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeCauseCdRelDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeCorrectCdRelDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeDefectLocRelDTO;
import com.tiptech.tipqaservices.dto.CaTypeApprGroupRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeApprGroupRelRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeApprGroupRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeApprGroupRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeCategoryCdRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeCategoryCdRelRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeCategoryCdRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeCategoryCdRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeCauseCdRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeCauseCdRelRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeCauseCdRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeCauseCdRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeCorrectCdRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeCorrectCdRelRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeCorrectCdRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeCorrectCdRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeDefectLocRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeDefectLocRelRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeDefectLocRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeDefectLocRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeUpdateSaveResponseDTO;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Dhaivat
 */
@Service(value = "CaTypeService")
@Scope("singleton")
public class CaTypeService {

    final static Logger logger = LogManager.getLogger(CaTypeService.class);

    @Autowired
    private CaTypeDAO caTypeDAO;
    
    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private BusinessUnitService businessUnitService;

    public CaTypeListResponseDTO getCaTypeList(CaTypeRequestDTO request) {
        CaTypeListResponseDTO response = new CaTypeListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<CaType> caTypeList = caTypeDAO.getCaTypeList(request.getType(), businessUnitList);
        response.setCaTypeList(caTypeList);
        return response;
    }

    public CaTypeUpdateSaveResponseDTO updateSaveCaTypeRecord(CaTypeUpdateSaveRequestDTO request) {
        CaTypeUpdateSaveResponseDTO response = new CaTypeUpdateSaveResponseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        CaType caTypeRecord = caTypeDAO.getCaType(businessUnits, request.getCaTypeRecord().getType());
        CaType newCaTypeRecord = new CaType();
        if(request.isIsNew()) {
            if(!isNull(caTypeRecord)) {
                response.setMessage("DUPLICATE_CA_TYPE");
                return response;
            }
        } else if (!isNull(caTypeRecord)) {
            BeanUtils.copyProperties(caTypeRecord, newCaTypeRecord);
        } else {
            response.setMessage("CA_TYPE_NOT_FOUND");
            return response;
        }
        String[] excluded = {"caTypePk", "businessUnit", "typeRev", "revDate", "whoModified"};
        BeanUtils.copyProperties(request.getCaTypeRecord(), newCaTypeRecord, excluded);
        newCaTypeRecord.setTypeRev(newCaTypeRecord.getTypeRev() + 1);
        newCaTypeRecord.setRevDate(utilDAO.getDBCurrentDate());
        newCaTypeRecord.setWhoModified(userInfo.getLoginId());
        caTypeDAO.updateSaveCaTypeRecord(newCaTypeRecord, request.isIsNew());
        caTypeRecord = caTypeDAO.getCaType(businessUnits, request.getCaTypeRecord().getType());
        response.setCaTypeRecord(caTypeRecord);
        return response;
    }

    public BaseDTO deleteCaTypeRecord(CaTypeRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        CaType caTypeRecord = caTypeDAO.getCaType(businessUnits, request.getType());
        if (!isNull(caTypeRecord)) {
            caTypeDAO.deleteCaTypeRecord(caTypeRecord.getType(), caTypeRecord.getBusinessUnit());
        } else {
            response.setMessage("CA_TYPE_NOT_FOUND");
        }

        return response;
    }
    
    public CaTypeApprGroupRelListResponseDTO getCaTypeApprGroupRelList(CaTypeRequestDTO request) {
        CaTypeApprGroupRelListResponseDTO response = new CaTypeApprGroupRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<CaTypeApprGroupRelDTO> caTypeApprGroupRelList = caTypeDAO.getCaTypeApprGroupRelList(request.getType(), businessUnitList);
        response.setCaTypeApprGroupRelList(caTypeApprGroupRelList);
        return response;
    }

    public CaTypeApprGroupRelUpdateSaveResponseDTO updateSaveCaApprGroupRelRecord(CaTypeApprGroupRelUpdateSaveRequestDTO request) {
        CaTypeApprGroupRelUpdateSaveResponseDTO response = new CaTypeApprGroupRelUpdateSaveResponseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        CaApprovals newCaApprovalsRecord = new CaApprovals();
        String[] excluded = {"businessUnit", "dateModified", "whoModified", "groupDesc"};
        BeanUtils.copyProperties(request.getCaTypeApprGroupRelRecord(), newCaApprovalsRecord, excluded);
        if(request.isIsNew()) {
            newCaApprovalsRecord.setCaApprovalsPk(0);
            newCaApprovalsRecord.setBusinessUnit(request.getBusinessUnit());
            if(caTypeDAO.getCaTypeApprGroupRel(request.getCaTypeApprGroupRelRecord().getCaType(), request.getCaTypeApprGroupRelRecord().getGroupId(), businessUnits) != null) {
                response.setMessage("DUPLICATE_CA_TYPE_TO_APPR_GROUP_REL");
                return response;
            }
        } else {
            if(!caTypeDAO.verifyCaTypeApprGroupRelRecord(newCaApprovalsRecord)) {
                response.setMessage("CA_TYPE_APPR_GROUP_REL_NOT_FOUND");
                return response;
            }
        }
        newCaApprovalsRecord.setDateModified(utilDAO.getDBCurrentDate());
        newCaApprovalsRecord.setWhoModified(userInfo.getLoginId());
        caTypeDAO.updateSaveCaTypeApprGroupRelRecord(newCaApprovalsRecord, request.isIsNew());
        CaTypeApprGroupRelDTO dto = caTypeDAO.getCaTypeApprGroupRel(request.getCaTypeApprGroupRelRecord().getCaType(), request.getCaTypeApprGroupRelRecord().getGroupId(), businessUnits);
        response.setCaTypeApprGroupRelRecord(dto);
        return response;
    }

    public BaseDTO deleteCaTypeApprGroupRelRecord(CaTypeApprGroupRelRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        CaTypeApprGroupRelDTO dto = caTypeDAO.getCaTypeApprGroupRel(request.getCaType(), request.getGroupId(), businessUnits);
        if (!isNull(dto)) {
            caTypeDAO.deleteCaTypeApprGroupRelRecord(dto.getCaType(), dto.getGroupId(), dto.getBusinessUnit());
        } else {
            response.setMessage("CA_TYPE_APPR_GROUP_REL_NOT_FOUND");
        }

        return response;
    }

    public CaTypeCategoryCdRelListResponseDTO getCaTypeCategoryCdRelList(CaTypeRequestDTO request) {
        CaTypeCategoryCdRelListResponseDTO response = new CaTypeCategoryCdRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<CaTypeCategoryCdRelDTO> caTypeCategoryCdRelList = caTypeDAO.getCaTypeCategoryCdRelList(request.getType(), businessUnitList);
        response.setCaTypeCategoryCdRelList(caTypeCategoryCdRelList);
        return response;
    }
    
    public CaTypeCategoryCdRelUpdateSaveResponseDTO updateSaveCaTypeCategoryCdRelRecord(CaTypeCategoryCdRelUpdateSaveRequestDTO request) {
        CaTypeCategoryCdRelUpdateSaveResponseDTO response = new CaTypeCategoryCdRelUpdateSaveResponseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        CaTypeCategoryCdRel newCaTypeCategoryCdRelRecord = new CaTypeCategoryCdRel();
        String[] excluded = {"businessUnit", "categoryDesc"};
        BeanUtils.copyProperties(request.getCaTypeCategoryCdRelRecord(), newCaTypeCategoryCdRelRecord, excluded);
        if(request.isIsNew()) {
            newCaTypeCategoryCdRelRecord.setCaTypeCategoryCdRelPk(0);
            newCaTypeCategoryCdRelRecord.setBusinessUnit(request.getBusinessUnit());
            if(caTypeDAO.getCaTypeCategoryCdRel(request.getCaTypeCategoryCdRelRecord().getCaType(), request.getCaTypeCategoryCdRelRecord().getCaCategory(), businessUnits) != null) {
                response.setMessage("DUPLICATE_CA_TYPE_TO_CATEGORY_CD_REL");
                return response;
            }
        } else {
            if(!caTypeDAO.verifyCaTypeCategoryCdRelRecord(newCaTypeCategoryCdRelRecord)) {
                response.setMessage("CA_TYPE_CATEGORY_CD_REL_NOT_FOUND");
                return response;
            }
        }
        caTypeDAO.updateSaveCaTypeCategoryCdRelRecord(newCaTypeCategoryCdRelRecord, request.isIsNew());
        CaTypeCategoryCdRelDTO dto = caTypeDAO.getCaTypeCategoryCdRel(request.getCaTypeCategoryCdRelRecord().getCaType(), request.getCaTypeCategoryCdRelRecord().getCaCategory(), businessUnits);
        response.setCaTypeCategoryCdRelRecord(dto);
        return response;
    }

    public BaseDTO deleteCaTypeCategoryCdRelRecord(CaTypeCategoryCdRelRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        CaTypeCategoryCdRelDTO dto = caTypeDAO.getCaTypeCategoryCdRel(request.getCaType(), request.getCaCategory(), businessUnits);
        if (!isNull(dto)) {
            caTypeDAO.deleteCaTypeCategoryCdRelRecord(dto.getCaType(), dto.getCaCategory(), dto.getBusinessUnit());
        } else {
            response.setMessage("CA_TYPE_CATEGORY_CD_REL_NOT_FOUND");
        }

        return response;
    }
    
    public CaTypeCauseCdRelListResponseDTO getCaTypeCauseCdRelList(CaTypeRequestDTO request) {
        CaTypeCauseCdRelListResponseDTO response = new CaTypeCauseCdRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<CaTypeCauseCdRelDTO> caTypeCauseCdRelList = caTypeDAO.getCaTypeCauseCdRelList(request.getType(), businessUnitList);
        response.setCaTypeCauseCdRelList(caTypeCauseCdRelList);
        return response;
    }
    
    public CaTypeCauseCdRelUpdateSaveResponseDTO updateSaveCaTypeCauseCdRelRecord(CaTypeCauseCdRelUpdateSaveRequestDTO request) {
        CaTypeCauseCdRelUpdateSaveResponseDTO response = new CaTypeCauseCdRelUpdateSaveResponseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        CaTypeCcCdRel newCaTypeCauseCdRelRecord = new CaTypeCcCdRel();
        String[] excluded = {"businessUnit", "causeLongDesc"};
        BeanUtils.copyProperties(request.getCaTypeCauseCdRelRecord(), newCaTypeCauseCdRelRecord, excluded);
        if(request.isIsNew()) {
            newCaTypeCauseCdRelRecord.setCaTypeCcCdRelPk(0);
            newCaTypeCauseCdRelRecord.setBusinessUnit(request.getBusinessUnit());
            if(caTypeDAO.getCaTypeCauseCdRel(request.getCaTypeCauseCdRelRecord().getCaType(), request.getCaTypeCauseCdRelRecord().getCauseCode(), businessUnits) != null) {
                response.setMessage("DUPLICATE_CA_TYPE_TO_CAUSE_CD_REL");
                return response;
            }
        } else {
            if(!caTypeDAO.verifyCaTypeCauseCdRelRecord(newCaTypeCauseCdRelRecord)) {
                response.setMessage("CA_TYPE_CAUSE_CD_REL_NOT_FOUND");
                return response;
            }
        }
        caTypeDAO.updateSaveCaTypeCauseCdRelRecord(newCaTypeCauseCdRelRecord, request.isIsNew());
        CaTypeCauseCdRelDTO dto = caTypeDAO.getCaTypeCauseCdRel(request.getCaTypeCauseCdRelRecord().getCaType(), request.getCaTypeCauseCdRelRecord().getCauseCode(), businessUnits);
        response.setCaTypeCauseCdRelRecord(dto);
        return response;
    }

    public BaseDTO deleteCaTypeCauseCdRelRecord(CaTypeCauseCdRelRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        CaTypeCauseCdRelDTO dto = caTypeDAO.getCaTypeCauseCdRel(request.getCaType(), request.getCauseCode(), businessUnits);
        if (!isNull(dto)) {
            caTypeDAO.deleteCaTypeCauseCdRelRecord(dto.getCaType(), dto.getCauseCode(), dto.getBusinessUnit());
        } else {
            response.setMessage("CA_TYPE_CAUSE_CD_REL_NOT_FOUND");
        }

        return response;
    }
    
    public CaTypeCorrectCdRelListResponseDTO getCaTypeCorrectCdRelList(CaTypeRequestDTO request) {
        CaTypeCorrectCdRelListResponseDTO response = new CaTypeCorrectCdRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<CaTypeCorrectCdRelDTO> caTypeCorrectCdRelList = caTypeDAO.getCaTypeCorrectCdRelList(request.getType(), businessUnitList);
        response.setCaTypeCorrectCdRelList(caTypeCorrectCdRelList);
        return response;
    }
    
    public CaTypeCorrectCdRelUpdateSaveResponseDTO updateSaveCaTypeCorrectCdRelRecord(CaTypeCorrectCdRelUpdateSaveRequestDTO request) {
        CaTypeCorrectCdRelUpdateSaveResponseDTO response = new CaTypeCorrectCdRelUpdateSaveResponseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        CaTypeCaCdRel newCaTypeCorrectCdRelRecord = new CaTypeCaCdRel();
        String[] excluded = {"businessUnit", "correctLongDesc"};
        BeanUtils.copyProperties(request.getCaTypeCorrectCdRelRecord(), newCaTypeCorrectCdRelRecord, excluded);
        if(request.isIsNew()) {
            newCaTypeCorrectCdRelRecord.setCaTypeCaCdRelPk(0);
            newCaTypeCorrectCdRelRecord.setBusinessUnit(request.getBusinessUnit());
            if(caTypeDAO.getCaTypeCorrectCdRel(request.getCaTypeCorrectCdRelRecord().getCaType(), request.getCaTypeCorrectCdRelRecord().getCorrectCode(), businessUnits) != null) {
                response.setMessage("DUPLICATE_CA_TYPE_TO_CORRECT_CD_REL");
                return response;
            }
        } else {
            if(!caTypeDAO.verifyCaTypeCorrectCdRelRecord(newCaTypeCorrectCdRelRecord)) {
                response.setMessage("CA_TYPE_CORRECT_CD_REL_NOT_FOUND");
                return response;
            }
        }
        caTypeDAO.updateSaveCaTypeCorrectCdRelRecord(newCaTypeCorrectCdRelRecord, request.isIsNew());
        CaTypeCorrectCdRelDTO dto = caTypeDAO.getCaTypeCorrectCdRel(request.getCaTypeCorrectCdRelRecord().getCaType(), request.getCaTypeCorrectCdRelRecord().getCorrectCode(), businessUnits);
        response.setCaTypeCorrectCdRelRecord(dto);
        return response;
    }

    public BaseDTO deleteCaTypeCorrectCdRelRecord(CaTypeCorrectCdRelRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        CaTypeCorrectCdRelDTO dto = caTypeDAO.getCaTypeCorrectCdRel(request.getCaType(), request.getCorrectCode(), businessUnits);
        if (!isNull(dto)) {
            caTypeDAO.deleteCaTypeCorrectCdRelRecord(dto.getCaType(), dto.getCorrectCode(), dto.getBusinessUnit());
        } else {
            response.setMessage("CA_TYPE_CORRECT_CD_REL_NOT_FOUND");
        }

        return response;
    }
    
    public CaTypeDefectLocRelListResponseDTO getCaTypeDefectLocRelList(CaTypeRequestDTO request) {
        CaTypeDefectLocRelListResponseDTO response = new CaTypeDefectLocRelListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<CaTypeDefectLocRelDTO> caTypeDefectLocRelList = caTypeDAO.getCaTypeDefectLocRelList(request.getType(), businessUnitList);
        response.setCaTypeDefectLocRelList(caTypeDefectLocRelList);
        return response;
    }
    
    public CaTypeDefectLocRelUpdateSaveResponseDTO updateSaveCaTypeDefectLocRelRecord(CaTypeDefectLocRelUpdateSaveRequestDTO request) {
        CaTypeDefectLocRelUpdateSaveResponseDTO response = new CaTypeDefectLocRelUpdateSaveResponseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        CaTypeDefectLocationRel newCaTypeDefectLocRelRecord = new CaTypeDefectLocationRel();
        String[] excluded = {"businessUnit", "defectLocDesc"};
        BeanUtils.copyProperties(request.getCaTypeDefectLocRelRecord(), newCaTypeDefectLocRelRecord, excluded);
        if(request.isIsNew()) {
            newCaTypeDefectLocRelRecord.setCaTypeDefectLocRelPk(0);
            newCaTypeDefectLocRelRecord.setBusinessUnit(request.getBusinessUnit());
            if(caTypeDAO.getCaTypeDefectLocRel(request.getCaTypeDefectLocRelRecord().getCaType(), request.getCaTypeDefectLocRelRecord().getDefectLocation(), businessUnits) != null) {
                response.setMessage("DUPLICATE_CA_TYPE_TO_DEFECT_LOC_REL");
                return response;
            }
        } else {
            if(!caTypeDAO.verifyCaTypeDefectLocRelRecord(newCaTypeDefectLocRelRecord)) {
                response.setMessage("CA_TYPE_DEFECT_LOC_REL_NOT_FOUND");
                return response;
            }
        }
        caTypeDAO.updateSaveCaTypeDefectLocRelRecord(newCaTypeDefectLocRelRecord, request.isIsNew());
        CaTypeDefectLocRelDTO dto = caTypeDAO.getCaTypeDefectLocRel(request.getCaTypeDefectLocRelRecord().getCaType(), request.getCaTypeDefectLocRelRecord().getDefectLocation(), businessUnits);
        response.setCaTypeDefectLocRelRecord(dto);
        return response;
    }

    public BaseDTO deleteCaTypeDefectLocRelRecord(CaTypeDefectLocRelRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        CaTypeDefectLocRelDTO dto = caTypeDAO.getCaTypeDefectLocRel(request.getCaType(), request.getDefectLocation(), businessUnits);
        if (!isNull(dto)) {
            caTypeDAO.deleteCaTypeDefectLocRelRecord(dto.getCaType(), dto.getDefectLocation(), dto.getBusinessUnit());
        } else {
            response.setMessage("CA_TYPE_DEFECT_LOC_REL_NOT_FOUND");
        }

        return response;
    }
}
