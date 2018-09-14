// LINT_TAG 3BDD9EC079048C83797833677180FB9A7E52DC167E3483DF676B01DB08895960
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.dao.DefectCodesDAO;
import com.tiptech.tipqadatamodel.dao.DefectLocationDAO;
import com.tiptech.tipqadatamodel.dao.DesignAuthorityDAO;
import com.tiptech.tipqadatamodel.dao.DispositionCodesDAO;
import com.tiptech.tipqadatamodel.dao.GBinLocationCodesDAO;
import com.tiptech.tipqadatamodel.dao.GCauseCodesDAO;
import com.tiptech.tipqadatamodel.domain.GBinLocationCodes;
import com.tiptech.tipqadatamodel.domain.GCaCode;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GDefectLocation;
import com.tiptech.tipqadatamodel.domain.GDesignAuthority;
import com.tiptech.tipqadatamodel.domain.GDispCodes;
import com.tiptech.tipqadatamodel.dto.CauseCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CorrectiveActionCodeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.DefectCodeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.DefectLocationListRequestDTO;
import com.tiptech.tipqadatamodel.dto.DefectLocationListResponseDTO;
import com.tiptech.tipqadatamodel.dto.DefectLocationUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.DefectLocationUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.DesignAuthorityUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.DispositionCodeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.DispositionCodeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.BinLocationListRequestDTO;
import com.tiptech.tipqaservices.dto.BinLocationListResponseDTO;
import com.tiptech.tipqaservices.dto.BinLocationUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.BinLocationUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.CauseCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.CauseCodeUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.CauseCodeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.CorrectiveActionCodeListRequestDTO;
import com.tiptech.tipqaservices.dto.CorrectiveActionCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.CorrectiveActionCodeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.DefectCodeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.DesignAuthorityListRequestDTO;
import com.tiptech.tipqaservices.dto.DesignAuthorityListResponseDTO;
import com.tiptech.tipqaservices.dto.DesignAuthorityUpdateResponseDTO;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 *
 * @author rs
 */

@Service(value = "CommonCodeMaintService")
public class CommonCodeMaintService {
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private GBinLocationCodesDAO gBinLocationCodesDAO;
    
    @Autowired
    private GCauseCodesDAO gCauseCodesDAO;
    
    @Autowired
    private CorrectiveActionDAO correctiveActionDAO;
    
    @Autowired
    private DesignAuthorityDAO designAuthorityDAO;
    
    @Autowired
    private DefectCodesDAO defectCodesDAO;
    
    @Autowired
    private DispositionCodesDAO dispositionCodesDAO;
    
    @Autowired
    private DefectLocationDAO defectLocationDAO;
    
    public BinLocationListResponseDTO getBinLocationList(BinLocationListRequestDTO request) throws Exception{
        BinLocationListResponseDTO response = new BinLocationListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        response.setBinRecordList(gBinLocationCodesDAO.getBinLocationCodes(request.getBinLocationCode(), request.getBinLocationCodeDesc(), request.getrStatus(), businessUnits));
        return response;
    }
    
    public BinLocationUpdateResponseDTO updateSaveBinLocation(BinLocationUpdateRequestDTO request) throws Exception{
        BinLocationUpdateResponseDTO response = new BinLocationUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        GBinLocationCodes binCode = gBinLocationCodesDAO.getBinLocationCode(request.getBinRecord().getBinLocationCode(), businessUnits);
        if(binCode != null && request.getIsNew() == true){
            response.setMessage("DUPLICATE_BIN_LOCATION");
        }else{
            gBinLocationCodesDAO.updateSaveBinLocation(request.getBinRecord(),request.getIsNew());
            response.setBinRecord(gBinLocationCodesDAO.getBinLocationCode(request.getBinRecord().getBinLocationCode(), businessUnits));
        }
        
        return response;
    }
    
    public CauseCodeListResponseDTO getCauseCodeList(CauseCodeListRequestDTO request) throws Exception{
        CauseCodeListResponseDTO response = new CauseCodeListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        response.setCauseRecordList(gCauseCodesDAO.getCmCauseCodeList(request.getCauseCodeQuery(), request.getrStatus(), businessUnits));
        return response;
    }
    
    public CauseCodeUpdateResponseDTO updateSaveCauseCode(CauseCodeUpdateRequestDTO request) throws Exception{
        CauseCodeUpdateResponseDTO response = new CauseCodeUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        GCauseCodes causeCode = gCauseCodesDAO.getCauseCode(request.getCauseRecord().getCauseCode(), businessUnits);
        if(causeCode != null && request.getIsNew() == true){
            response.setMessage("DUPLICATE_CAUSE_CODE");
        }else{
            gCauseCodesDAO.updateSaveCauseCode(request.getCauseRecord(), request.getIsNew());
            response.setCauseRecord(gCauseCodesDAO.getCauseCode(request.getCauseRecord().getCauseCode(), businessUnits));
        }
        
        return response;
    }
    
    public CorrectiveActionCodeListResponseDTO getCorrectiveActionCodeList(CorrectiveActionCodeListRequestDTO request){
        CorrectiveActionCodeListResponseDTO response = new CorrectiveActionCodeListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        response.setCorrectiveRecordList(correctiveActionDAO.getCorrectiveActionCodeList(request.getCorrectCode(), request.getCorrectLongDesc(), request.getNcTrace(), request.getCaTrace(), request.getChTrace(), request.getAppliesToFracas(), request.getAppliesToSpr(), request.getrStatus(), businessUnits));
        return response;
    }
    
    public CorrectiveActionCodeUpdateResponseDTO updateSaveCorrectiveActionCode(CorrectiveActionCodeUpdateRequestDTO request) throws Exception{
        CorrectiveActionCodeUpdateResponseDTO response = new CorrectiveActionCodeUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        GCaCode correctiveActionCode = correctiveActionDAO.getCorrectiveActionCode(request.getCorrectiveRecord().getCorrectCode(), businessUnits);
        if(correctiveActionCode != null && request.isIsNew()== true){
            response.setMessage("DUPLICATE_CORRECTIVE_ACTION_CODE");
        }else{
            correctiveActionDAO.updateSaveCorrectiveActionCode(request.getCorrectiveRecord(), request.isIsNew());
            response.setCorrectiveRecord(correctiveActionDAO.getCorrectiveActionCode(request.getCorrectiveRecord().getCorrectCode(), businessUnits));
        }
        
        return response;
    }
    
    public DesignAuthorityListResponseDTO getDesignAuthorityList(DesignAuthorityListRequestDTO request){
        DesignAuthorityListResponseDTO response = new DesignAuthorityListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        response.setDesignAuthorityList(designAuthorityDAO.getBinLocationCodes(request.getDesignAuthority(), request.getDescription(), request.getrStatus(), businessUnits));
        return response;
    }
    
    public DesignAuthorityUpdateResponseDTO updateSaveDesignAuthority(DesignAuthorityUpdateRequestDTO request) throws Exception{
        DesignAuthorityUpdateResponseDTO response = new DesignAuthorityUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        GDesignAuthority designAuthority = designAuthorityDAO.getDesignAuthorityCode(request.getDesignRecord().getDesignAuthority(), businessUnits);
        if(designAuthority != null && request.isIsNew()== true){
            response.setMessage("DUPLICATE_DESIGN_AUTHORITY");
        }else{
            designAuthorityDAO.updateSaveDesignAuthority(request.getDesignRecord(), request.isIsNew());
            response.setDesignRecord(designAuthorityDAO.getDesignAuthorityCode(request.getDesignRecord().getDesignAuthority(), businessUnits));
        }
        
        return response;
    }
    
    public DefectCodeUpdateResponseDTO updateSaveDefectCode(DefectCodeUpdateRequestDTO request) throws Exception{
        DefectCodeUpdateResponseDTO response = new DefectCodeUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        GDefectCodes defectCode = defectCodesDAO.getDefectCode(request.getDefectRecord().getDefectCode(), businessUnits);
        if(defectCode != null && request.isIsNew()== true){
            response.setMessage("DUPLICATE_DEFECT_CODE");
        }else{
           defectCodesDAO.updateSaveDefectCode(request.getDefectRecord(), request.isIsNew());
           response.setDefectRecord(defectCodesDAO.getDefectCode(request.getDefectRecord().getDefectCode(), businessUnits));
        }
        return response;
    }
    
    public DispositionCodeUpdateResponseDTO updateSaveDispositionCode(DispositionCodeUpdateRequestDTO request) throws Exception{
        DispositionCodeUpdateResponseDTO response = new DispositionCodeUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        GDispCodes dispositionCode = dispositionCodesDAO.getDisposition(request.getDispositionRecord().getDisCode(), businessUnits);
         if(dispositionCode != null && request.isIsNew()== true){
            response.setMessage("DUPLICATE_DEFECT_CODE");
        }else{
             dispositionCodesDAO.updateSaveDispositionCode(request.getDispositionRecord(),request.isIsNew());
             response.setDispositionRecord(dispositionCodesDAO.getDisposition(request.getDispositionRecord().getDisCode(), businessUnits));
        }
        return response;
    }
    
    public DefectLocationUpdateResponseDTO updateSaveDefectLocation(DefectLocationUpdateRequestDTO request) throws Exception{
        DefectLocationUpdateResponseDTO response = new DefectLocationUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        GDefectLocation defectLocation = defectLocationDAO.getDefectLocation(businessUnits, request.getDefectRecord().getDefectLocation());
        if(defectLocation != null && request.isIsNew()== true){
            response.setMessage("DUPLICATE_DEFECT_LOCATION");
        }else{
             defectLocationDAO.updateSaveDefectLocation(request.getDefectRecord(),request.isIsNew());
             response.setDefectRecord(defectLocationDAO.getDefectLocation(businessUnits, request.getDefectRecord().getDefectLocation()));
        }
        return response;
    }
    
    public DefectLocationListResponseDTO getDefectLocationList(DefectLocationListRequestDTO request){
        DefectLocationListResponseDTO response = new DefectLocationListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        response.setDefectRecordList(defectLocationDAO.getDefectLocationList(businessUnits, request.getrStatus(), request.getDefectLocation()));
        return response;
    }
    
}
