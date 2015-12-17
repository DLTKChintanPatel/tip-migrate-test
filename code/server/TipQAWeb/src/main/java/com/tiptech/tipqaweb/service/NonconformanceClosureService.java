//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceClosureDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceTaskDAO;
import com.tiptech.tipqadatamodel.domain.NcPwadmin;
import com.tiptech.tipqadatamodel.domain.NcSerialMaster;
import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.NCLetterDTO;
import com.tiptech.tipqadatamodel.dto.NCTypeDTO;
import com.tiptech.tipqaweb.dto.NonconformCloseRequestDTO;
import com.tiptech.tipqaweb.dto.NonconformCloseResponseDTO;
import com.tiptech.tipqaweb.dto.NonconformCloseSaveRequestDTO;
import com.tiptech.tipqaweb.dto.NonconformCloseSaveResponseDTO;
import com.tiptech.tipqaweb.dto.NonconformProcessToCloseRequestDTO;
import com.tiptech.tipqaweb.dto.NonconformProcessToCloseResponseDTO;
import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;


@Service
@Scope("singleton")
public class NonconformanceClosureService {
    
    @Autowired
    private NonconformanceClosureDAO nonconformanceClosureDAO;
    
    @Autowired
    private NcTypeDAO ncTypeDAO;
    
    @Autowired
    NonconformanceTaskDAO nonconformanceTaskDAO;
    
    @Autowired
    MemosDAO memosDAO;
    
    public NonconformCloseResponseDTO getNonconformanceClosureInfo(NonconformCloseRequestDTO request) throws Exception{
        String businessUnit = request.getBusinessUnit();
        String masterBusinessUnit = request.getMasterBusinessUnit();
        String loginId = request.getLoginId();
        String ncNumber = request.getNcNumber();
        Long ncsn = request.getNcsn();
        //DAO expects null, not empty strings:
        if ("".equals(businessUnit)) businessUnit = null;
        if ("".equals(masterBusinessUnit)) masterBusinessUnit = null;
        if ("".equals(loginId)) loginId = null;
        if ("".equals(ncNumber)) ncNumber = null;
        NonconformCloseResponseDTO response = new NonconformCloseResponseDTO();
        Nonconform nonconform = nonconformanceClosureDAO.getNonconformanceInfo(businessUnit, ncNumber);
        if (ncsn == null) ncsn = nonconform.getNcsn();
        pushHeaderInfoToResponse(nonconform, response);
        List<NCLetterDTO> ncLetters = nonconformanceClosureDAO.getNonconformanceLetterInfo(businessUnit, masterBusinessUnit, ncsn);
        for (NCLetterDTO ncLetter : ncLetters){
            nonconformanceClosureDAO.populateNCLetterSerials(businessUnit, ncsn, ncLetter);
        }
        response.setNcLineLetters(ncLetters);
        response.setHighestLetter(nonconformanceClosureDAO.getHighestLetter(ncLetters));
        NcType ncType = ncTypeDAO.getNcType(ncNumber,0,businessUnit);
        response.setNcType(new NCTypeDTO(ncType));
        response.setSecApprGroups(nonconformanceTaskDAO.getUsersApprGrps(businessUnit, loginId));
        List<NcSerialMaster> ncSerialMasters = nonconformanceClosureDAO.getNcSerialMasters(ncsn, businessUnit);
        List<String> serialNumbers = new ArrayList();
        for (NcSerialMaster ncSerialMaster : ncSerialMasters){
            serialNumbers.add(ncSerialMaster.getSn());
        }
        response.setSerialNumbers(serialNumbers);
        NcPwadmin pwAdminSecurity = nonconformanceClosureDAO.getPWAdminSecurity(businessUnit, request.getSecurityGroups());
        response.setAllowEditKeyTaskData(pwAdminSecurity.getAllowEditKeyTaskData());
        response.setAllowDocumentCreation(pwAdminSecurity.getAllowDocumentCreation());
        response.setAlwReassign(pwAdminSecurity.getAlwReassign());
        response.setAllowProcWcl(pwAdminSecurity.getAllowProcWcl());
        return response;
    }
    
    public NonconformCloseSaveResponseDTO incrementCloseSave(NonconformCloseSaveRequestDTO request) throws Exception{
        long ncLineClsPk = request.getNcLineClsPk();
        long ncsn = request.getNcsn();
        String businessUnit = request.getBusinessUnit();
        String closureText = request.getClosureText();
        String isTextRevised = request.getIsTextRevised(); 
        String loginId = request.getLoginId();
        long revision = request.getRevision();
        long closeMtsn = request.getCloseMtsn();
        long attachmentGrp = request.getAttachmentGrp();
        NonconformCloseSaveResponseDTO response = new NonconformCloseSaveResponseDTO();
        //DAO expects null, not empty strings:
        if ("".equals(businessUnit)) businessUnit = null;
        if ("".equals(closureText)) closureText = null;
        if ("".equals(isTextRevised)) isTextRevised = null;
        if ("".equals(loginId)) loginId = null;
        if ("T".equals(isTextRevised)){
            response.setCloseMtsn(memosDAO.updateMemo("NC", closureText, businessUnit, closeMtsn));
        }
        response.setRevision(revision+1);
        boolean result = nonconformanceClosureDAO.updateNCLineCls(ncLineClsPk, closeMtsn, isTextRevised, revision, loginId, attachmentGrp);
        if (!result){
            response.setMessage("Memo failed to update.");
        }
        return response;
    }
    
    public NonconformProcessToCloseResponseDTO processToClose(NonconformProcessToCloseRequestDTO request){
        return null;
    }
    
    private void pushHeaderInfoToResponse(Nonconform nonconform, NonconformCloseResponseDTO response) throws Exception{
        response.setNcnumber(nonconform.getNcnumber());
        response.setNonconformPk(nonconform.getNonconformPk());
        response.setNcsn(nonconform.getNcsn());
        response.setNcPn(nonconform.getNcPn());
        response.setNcStatus(nonconform.getNcStatus());
        response.setNcWhoResp(nonconform.getNcWhoResp());
        response.setNcSummary(nonconform.getNcSummary());
        response.setNcInspector(nonconform.getNcInspector());
        response.setNcQtyNc(nonconform.getNcQtyNc());
        response.setNcLotQty(nonconform.getNcLotQty());
        response.setNcQtyInsp(nonconform.getNcQtyInsp());
        response.setOperationCode(nonconform.getOperationCode());
        response.setStepOrder(nonconform.getStepOrder());
        response.setStepOrderSub(nonconform.getStepOrderSub());
        response.setNcCommodity(nonconform.getNcCommodity());
        response.setNcPartCriticality(nonconform.getNcPartCriticality());
        response.setNcLocation(nonconform.getNcLocation());
        response.setWorkOrder(nonconform.getWorkOrder());
        response.setNcFactoryCode(nonconform.getNcFactoryCode());
        response.setNcProgramcode(nonconform.getNcProgramcode());
        response.setBusinessUnit(nonconform.getBusinessUnit());
        response.setWhoModified(nonconform.getWhoModified());
        response.setDateModified(nonconform.getDateModified());
        response.setNextEscDate(nonconform.getNextEscDate());
        response.setLastEscLoginid(nonconform.getLastEscLoginid());
        response.setRevision(nonconform.getRevision());
        response.setTaskPlanComplete(nonconform.getTaskPlanComplete());
        response.setNcLotControlled(nonconform.getNcLotControlled());
        response.setEscsn(nonconform.getEscsn());
        response.setNcDeptResp(nonconform.getNcDeptResp());
        response.setModLinkFrom(nonconform.getModLinkFrom());
        response.setModLInkSN(nonconform.getModLinkSn());
    }
}
