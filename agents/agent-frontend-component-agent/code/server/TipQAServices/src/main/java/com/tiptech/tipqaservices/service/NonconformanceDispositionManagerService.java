// LINT_TAG 49A6EEAAA0761421EDFAE05CA2B88119A8F857E64C03D3B7C9E5062B9120BD08
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.DispositionCodesDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDispositionManagerDAO;
import com.tiptech.tipqadatamodel.domain.GDispCodes;
import com.tiptech.tipqadatamodel.domain.NcDispManager;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.domain.NcDispManagerHist;
import com.tiptech.tipqadatamodel.domain.NcPwadmin;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.DispositionManagerResponseDTO;
import com.tiptech.tipqaservices.dto.NcDispositionManagerSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.DispositionManagerRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceDispositionManagerDTO;
import com.tiptech.tipqaservices.dto.NonconformanceGetRequestDTO;
import com.tiptech.tipqaservices.util.DebugUtility;
import java.util.ArrayList;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;
import org.springframework.beans.BeanUtils;
import org.springframework.context.annotation.Scope;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service(value = "NonconformanceDispositionManagerService")
@Scope("singleton")
public class NonconformanceDispositionManagerService {
  
    @Autowired
    private NonconformanceDispositionManagerDAO nonconformanceDispositionManagerDAO;

    @Autowired
    private NonconformanceDAO nonconformanceDAO;

    @Autowired
    private DispositionCodesDAO dispositionCodesDAO;
    
    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    private BusinessUnitService businessUnitService;
    
    public List<NonconformanceDispositionManagerDTO> getDispositionManagerData(NonconformanceGetRequestDTO aRequest) throws Exception {
        if (isNull(aRequest)){
            throw new IllegalArgumentException(DebugUtility.objToString(aRequest, NonconformanceGetRequestDTO.class));
        }
        
        List<NonconformanceDispositionManagerDTO> response = new ArrayList();
        List<NcDispManager> dispositionManager = nonconformanceDispositionManagerDAO.getDispositionManager(aRequest.getNcsn(), aRequest.getBusinessUnit());
        
        for (NcDispManager dispManager: dispositionManager) {
            NonconformanceDispositionManagerDTO dto = new NonconformanceDispositionManagerDTO();
            BeanUtils.copyProperties(dispManager, dto, PropertyHelper.getNullPropertyNames(dispManager));
            response.add(dto);  
        }
        
        return response;
    }
    
    public List<NonconformanceDispositionManagerDTO> getDispositionManagerAuditData(NonconformanceGetRequestDTO aRequest) throws Exception {
        if (isNull(aRequest)){
            throw new IllegalArgumentException(DebugUtility.objToString(aRequest, NonconformanceGetRequestDTO.class));
        }
        
        List<NonconformanceDispositionManagerDTO> response = new ArrayList();
        List<NcDispManagerHist> dispositionManagerAudit = nonconformanceDispositionManagerDAO.getDispositionManagerAudit(aRequest.getNcsn(), aRequest.getBusinessUnit());
        
        for (NcDispManagerHist dispManagerAudit: dispositionManagerAudit) {
            NonconformanceDispositionManagerDTO dto = new NonconformanceDispositionManagerDTO();
            BeanUtils.copyProperties(dispManagerAudit, dto, PropertyHelper.getNullPropertyNames(dispManagerAudit));
            response.add(dto);  
        }
        
        return response;
    }
    
    public List<NonconformanceDispositionManagerDTO> insertDispositionManagerData(NcDispositionManagerSaveRequestDTO aRequest) throws Exception {
        if (isNull(aRequest)){
            throw new IllegalArgumentException(DebugUtility.objToString(aRequest, NcDispositionManagerSaveRequestDTO.class));
        }
        
        List<NonconformanceDispositionManagerDTO> response = new ArrayList();
        Long ncsn = aRequest.getNcsn();
        String ncLetter = aRequest.getNcLetter();
        String ncLine = aRequest.getNcLine();
        String businessUnit = aRequest.getBusinessUnit();
        String actionComplete = aRequest.getActionComplete();
        String inspectionComplete = aRequest.getInspectionComplete();
        Long revision = aRequest.getRevision();
        Long attachmentGrpActionNeeded = aRequest.getAttachmentGrpActionNeeded();
        Long attachmentGrpActionTaken = aRequest.getAttachmentGrpActionTaken();
        String whoModified = aRequest.getWhoModified();
        String disposition = aRequest.getDisposition();
        String taskCode = aRequest.getTaskCode();
        Long lineNumber = aRequest.getLineNumber();
        List<NcDispManager> dispositionManager = nonconformanceDispositionManagerDAO.insertDispositionManager(ncsn, ncLetter, ncLine, businessUnit, actionComplete, inspectionComplete, revision, attachmentGrpActionNeeded, attachmentGrpActionTaken, whoModified, disposition, taskCode, lineNumber);
        
        for (NcDispManager dispManager: dispositionManager) {
            NonconformanceDispositionManagerDTO dto = new NonconformanceDispositionManagerDTO();
            BeanUtils.copyProperties(dispManager, dto, PropertyHelper.getNullPropertyNames(dispManager));
            response.add(dto);  
        }
        
        return response;
    }
    
    public DispositionManagerResponseDTO saveDispositionManagerData(DispositionManagerRequestDTO aRequest) throws Exception {
        if (isNull(aRequest)){
            throw new IllegalArgumentException(DebugUtility.objToString(aRequest, DispositionManagerRequestDTO.class));
        }

        DispositionManagerResponseDTO response = new DispositionManagerResponseDTO();
        List<NonconformanceDispositionManagerDTO> dispositionManagerList = new ArrayList();
        String businessUnit = aRequest.getBusinessUnit();

        NcDispManager fetchedDispositionManager = null;
        if (!isNullorEmpty(aRequest.getNcLetter()) && !isNullorEmpty(aRequest.getNcLine())) {
            fetchedDispositionManager = nonconformanceDispositionManagerDAO.getDispositionManagerRecord(aRequest);
        }

        if (!isNullorEmpty(aRequest.getDisposition()) &&
                (fetchedDispositionManager == null || isNullorEmpty(fetchedDispositionManager.getDisposition()) ||
                (!isNullorEmpty(fetchedDispositionManager.getDisposition())) &&
                        !aRequest.getDisposition().equals(fetchedDispositionManager.getDisposition()))) {
            List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(businessUnit);
            GDispCodes gDispositionCode = dispositionCodesDAO.getActiveDisposition(aRequest.getDisposition(), businessUnitList);
            if (gDispositionCode != null && "T".equals(gDispositionCode.getForceFailChain())) {
                List<NcPwadmin> ncPwadmins = nonconformanceDAO.getNcPwadmins(aRequest.getLoginId(), businessUnit);
                NcPwadmin ncPwadmin = PropertyHelper.consolidateSecurityProperties(ncPwadmins, NcPwadmin.class);
                if (!"F".equals(ncPwadmin.getAllowDocumentCreation())) {
                    response.setMessage("FORCE_TO_CREATE_CHILD_NC");
                }
            }
        }

        Long actionNeededMtsn = aRequest.getActionNeededMtsn() == null ? 0L: aRequest.getActionNeededMtsn(); 
        Long actionTakenMtsn = aRequest.getActionTakenMtsn() == null ? 0L : aRequest.getActionTakenMtsn();
        if ("T".equals(aRequest.getIsActionNeededTextRevised())) {
            actionNeededMtsn = memosDAO.updateMemo("NC", aRequest.getActionNeededText(), businessUnit, 0L);
        }
        if ("T".equals(aRequest.getIsActionTakenTextRevised())) {
            actionTakenMtsn = memosDAO.updateMemo("NC", aRequest.getActionTakenText(), businessUnit, 0L);
        }
        aRequest.setActionNeededMtsn(actionNeededMtsn);
        aRequest.setActionTakenMtsn(actionTakenMtsn);
        List<NcDispManager> dispositionManager = nonconformanceDispositionManagerDAO.saveDispositionManager(aRequest);
                
        for (NcDispManager dispManager: dispositionManager) {
            NonconformanceDispositionManagerDTO dto = new NonconformanceDispositionManagerDTO();
            BeanUtils.copyProperties(dispManager, dto, PropertyHelper.getNullPropertyNames(dispManager));
            dispositionManagerList.add(dto);
        }

        response.setDispositionManagerList(dispositionManagerList);
        
        return response;
    }
    
    public List<NonconformanceDispositionManagerDTO> updateDispositionLine(NcDispositionManagerSaveRequestDTO aRequest) throws Exception {
        if (isNull(aRequest)){
            throw new IllegalArgumentException(DebugUtility.objToString(aRequest, NcDispositionManagerSaveRequestDTO.class));
        }
        
        List<NonconformanceDispositionManagerDTO> response = new ArrayList();
        Long ncsn = aRequest.getNcsn();
        String ncLetter = aRequest.getNcLetter();
        String ncLine = aRequest.getNcLine();
        String businessUnit = aRequest.getBusinessUnit();
        String actionComplete = aRequest.getActionComplete();
        String inspectionComplete = aRequest.getInspectionComplete();
        Long revision = aRequest.getRevision();
        Long attachmentGrpActionNeeded = aRequest.getAttachmentGrpActionNeeded();
        Long attachmentGrpActionTaken = aRequest.getAttachmentGrpActionTaken();
        String whoModified = aRequest.getWhoModified();
        Long lineNumber = aRequest.getLineNumber();
        String taskCode = aRequest.getTaskCode();
        String disposition = aRequest.getDisposition();
        
        List<NcDispManager> dispositionManager = nonconformanceDispositionManagerDAO.updateDispositionLine(ncsn, ncLetter, ncLine, businessUnit, actionComplete, inspectionComplete, revision, attachmentGrpActionNeeded, attachmentGrpActionTaken, whoModified, lineNumber, taskCode, disposition);
        
        for (NcDispManager dispManager: dispositionManager) {
            NonconformanceDispositionManagerDTO dto = new NonconformanceDispositionManagerDTO();
            BeanUtils.copyProperties(dispManager, dto, PropertyHelper.getNullPropertyNames(dispManager));
            response.add(dto);  
        }
        
        return response;
    }
    
    public boolean insertDisposition(NcDispositionManagerSaveRequestDTO aRequest) throws Exception {
        if (isNull(aRequest)){
            throw new IllegalArgumentException(DebugUtility.objToString(aRequest, NcDispositionManagerSaveRequestDTO.class));
        }
        
        Long ncsn = aRequest.getNcsn();
        String ncLetter = aRequest.getNcLetter();
        Long lineNumber = aRequest.getLineNumber();
        String businessUnit = aRequest.getBusinessUnit();
        String disposition = aRequest.getDisposition();
        Long ncTransactSn = aRequest.getNcTransactSn();
        String whoModified = aRequest.getWhoModified();
        Long ncLetterOrd = aRequest.getNcLetterOrd();
        
        nonconformanceDispositionManagerDAO.insertDisposition(ncsn, ncLetter, lineNumber, businessUnit, disposition, ncTransactSn, whoModified, ncLetterOrd);
        return true;               
    }
}
                