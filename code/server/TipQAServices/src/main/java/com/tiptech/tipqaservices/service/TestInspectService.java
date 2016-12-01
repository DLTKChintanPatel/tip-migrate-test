package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dao.DefectCodesDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.OperationCustomPopupDAO;
import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.dao.SerialReworkOrScrapDAO;
import com.tiptech.tipqadatamodel.dao.SnSetupDAO;
import com.tiptech.tipqadatamodel.dao.SnSpecInstDAO;
import com.tiptech.tipqadatamodel.dao.StandardRemarkDAO;
import com.tiptech.tipqadatamodel.dao.TestInspectDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.SnRefDesignatorDTO;
import com.tiptech.tipqadatamodel.dto.SupplierSiteDTO;
import com.tiptech.tipqaservices.dto.ComponentPartFromBOMRequestDTO;
import com.tiptech.tipqaservices.dto.ComponentPartFromBOMResponseDTO;
import com.tiptech.tipqaservices.dto.ComponentRefDesFromBOMRequestDTO;
import com.tiptech.tipqaservices.dto.ComponentRefDesFromBOMResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.SerialReworkScrapRequestDTO;
import com.tiptech.tipqaservices.dto.SerialReworkScrapResponseDTO;
import com.tiptech.tipqaservices.dto.SpecInstructionsDTO;
import com.tiptech.tipqaservices.dto.SupplierFromReceiverRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierFromReceiverResponseDTO;
import com.tiptech.tipqaservices.dto.TestInspectCreateSetupRequestDTO;
import com.tiptech.tipqaservices.dto.TestInspectCreateSetupResponseDTO;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class TestInspectService {  

    @Autowired    
    SnSetupDAO snSetupDAO;
    
    @Autowired    
    OperationDAO operationDAO;
    
    @Autowired    
    WorkOrderDAO workOrderDAO;
    
    @Autowired    
    DefectCodesDAO defectCodesDAO;
    
    @Autowired    
    ItemDAO itemDAO;
    
    @Autowired
    AttachmentsDAO attachmentsDAO;
    
    @Autowired
    StandardRemarkDAO standardRemarkDAO;
    
    @Autowired 
    OperationCustomPopupDAO operationCustomPopupDAO;
    
    @Autowired
    SnSpecInstDAO snSpecInstDAO;
    
    @Autowired
    SerialReworkOrScrapDAO serialReworkOrScrapDAO;
    
    @Autowired
    TestInspectDAO testInspectDAO;
    
    @Autowired
    MemoService memoService;
    
    @Autowired
    UserService userService;
    
    final static Logger logger = LogManager.getLogger(TestInspectService.class);  
    
    public TestInspectCreateSetupResponseDTO getTestInspectSetup(TestInspectCreateSetupRequestDTO requestDTO) throws Exception{
        TestInspectCreateSetupResponseDTO responseDTO = new TestInspectCreateSetupResponseDTO();
        
        responseDTO.setSnSetup(snSetupDAO.getSnSetup(requestDTO.getBusinessUnit()));
        responseDTO.setOperation(operationDAO.getOperation(requestDTO.getOperationCode(), requestDTO.getBusinessUnit(), requestDTO.getMasterBusinessUnit()));
        responseDTO.setgWorkOrders(workOrderDAO.getGWorkOrder(requestDTO.getWorkOrder(), requestDTO.getBusinessUnit()));
        responseDTO.setDefectCodeList(defectCodesDAO.getDefectCodesSN(responseDTO.getSnSetup()));

        if("T".equals(responseDTO.getSnSetup().getShowItemMasterPartRev()) && responseDTO.getgWorkOrders().getPartNumber() != null){
            GItemMaster itemMaster = itemDAO.getItemMaster(responseDTO.getgWorkOrders().getPartNumber(), requestDTO.getBusinessUnit(), requestDTO.getMasterBusinessUnit());
            responseDTO.setItemMasterPartRev(itemMaster.getPartRevision());
        }

        if("T".equals(responseDTO.getSnSetup().getUsingSpecInstructions())){
            createSpecialInstructions(requestDTO, responseDTO);
        }
        
        if("Custom T/I Pop Up".equals(responseDTO.getOperation().getSnPopupType())){
            responseDTO.setOperationCustomPopup(operationCustomPopupDAO.getOperationCustomPopup(requestDTO.getOperationCode(), requestDTO.getBusinessUnit()));
        }
        
        responseDTO.setStandardRemarksList(standardRemarkDAO.getStandardRemarks(requestDTO.getBusinessUnit(), requestDTO.getMasterBusinessUnit(), "SN"));
        
        responseDTO.setSkillsToEmpList(userService.getGSkillsToEmpList(requestDTO.getLoginId(), requestDTO.getBusinessUnit()));
        
        return responseDTO;
    }

    private void createSpecialInstructions(TestInspectCreateSetupRequestDTO requestDTO, TestInspectCreateSetupResponseDTO responseDTO) throws SQLException {
        List<SnSpecInstructions> specInstList = snSpecInstDAO.getSpecInstructions(requestDTO.getWorkOrder(), responseDTO.getSnSetup().getSubstWorkOrder(), responseDTO.getgWorkOrders().getPartNumber(), responseDTO.getSnSetup().getSubstPartNumber(), requestDTO.getOperationCode(), responseDTO.getgWorkOrders().getPartRevision(), responseDTO.getSnSetup().getSubstPartRevSpecInst(), requestDTO.getStepOrder(), requestDTO.getSubStepOrder(), requestDTO.getBusinessUnit());
        boolean attachmentGrpFound = false;
        boolean attachmentGrpViewableFound = false;
        responseDTO.setSnSpecialInstructionText("");
        for(SnSpecInstructions snSpecInstructions : specInstList){

            SpecInstructionsDTO specInst = new SpecInstructionsDTO();
            specInst.setSpecInstSn(snSpecInstructions.getSpecInstSn());
            specInst.setSpecInstRev(snSpecInstructions.getSpecInstRev());
            responseDTO.getSpecialInstructions().add(specInst);

            MemoRequestDTO memoReq = createMemoRequest(snSpecInstructions); 

            MemoResponseDTO memo = memoService.getMemoText(memoReq, requestDTO.getBusinessUnit());
            responseDTO.setSnSpecialInstructionText(responseDTO.getSnSpecialInstructionText() + memo.getText() + "\n");

            if(snSpecInstructions.getAttachmentGrp() > 0 && !attachmentGrpFound){
                attachmentGrpFound = true;
                responseDTO.setAttachmentGrp((Long) snSpecInstructions.getAttachmentGrp());
            }

            if(snSpecInstructions.getAttachmentGrpViewable() > 0 && !attachmentGrpViewableFound){
                attachmentGrpViewableFound = true;
                responseDTO.setAttachmentGrpViewable((Long) snSpecInstructions.getAttachmentGrpViewable());
                AttachmentResponseDTO attachmentResponseDTO = createAttachment(requestDTO, responseDTO);
                if(attachmentResponseDTO != null){
                    responseDTO.setAttachment(attachmentResponseDTO.getAttachment());
                }
            }
        }            
    }

    private MemoRequestDTO createMemoRequest(SnSpecInstructions snSpecInstructions) {
        MemoRequestDTO memoReq = new MemoRequestDTO();
        memoReq.setModuleType("SN");
        memoReq.setMtsn(snSpecInstructions.getSpecInstMtsn());
        memoReq.setrStatus("A");
        return memoReq;
    }

    private AttachmentResponseDTO createAttachment(TestInspectCreateSetupRequestDTO requestDTO, TestInspectCreateSetupResponseDTO responseDTO) throws SQLException{
        AttachmentRequestDTO tempRequest = new AttachmentRequestDTO();
        tempRequest.setModuleType("SN");
        if(responseDTO.getAttachmentGrpViewable() != null){
            tempRequest.setAttachmentGrp(responseDTO.getAttachmentGrpViewable());
        }
        tempRequest.setBusinessUnit(requestDTO.getBusinessUnit());
        tempRequest.setrStatus(responseDTO.getgWorkOrders().getRStatus());
            List<AttachmentResponseDTO> attachList;
            attachList = attachmentsDAO.getAttachmentList(tempRequest);
            if(attachList.size() > 0){
                tempRequest.setAtSn(attachList.get(0).getAtSn());
                tempRequest.setAtRev(attachList.get(0).getAtRev());
            }
            AttachmentResponseDTO tempAttach = attachmentsDAO.getAttachment(tempRequest);
            return tempAttach;
    }
    
    public SerialReworkScrapResponseDTO getSerialReworkOrScrap(SerialReworkScrapRequestDTO requestDTO){
        SerialReworkScrapResponseDTO responseDTO = new SerialReworkScrapResponseDTO();
        setReworkAndScrappedResponse(requestDTO, responseDTO);
        return responseDTO;
    }
    
    public void setReworkAndScrappedResponse(SerialReworkScrapRequestDTO requestDTO, SerialReworkScrapResponseDTO responseDTO){
        SnSetup snSetup = snSetupDAO.getSnSetup(requestDTO.getBusinessUnit());
        boolean rework = false;
        boolean scrapped = false;
        for(String serialNum : requestDTO.getSerialNums()){
            if(!rework){
                rework = serialReworkOrScrapDAO.getSerialIsRework(requestDTO.getOperation(), requestDTO.getBusinessUnit(), requestDTO.getPartNumber(), serialNum, requestDTO.getStepOrder(), requestDTO.getStepOrderSub());
                responseDTO.setRework(rework);
            }
            if(!scrapped){
                scrapped = serialReworkOrScrapDAO.getSerialIsScrapped(snSetup.getDfltScrapOpCode(), requestDTO.getBusinessUnit(), requestDTO.getPartNumber(), serialNum, snSetup.getSnUniqueOrSnPn());
                responseDTO.setScrapped(scrapped);
            }
            if(rework && scrapped){
                return;
            }
        }
        
    }
    
    public ComponentRefDesFromBOMResponseDTO getComponentRefDesFromBOM(ComponentRefDesFromBOMRequestDTO requestDTO) {
        List<String> list = new ArrayList<>();
        ComponentRefDesFromBOMResponseDTO response = new ComponentRefDesFromBOMResponseDTO();
        list = getRefDesigList(requestDTO.getPartNumber(), requestDTO.getComponent(), requestDTO.getBusinessUnit(), list, 0);
        if(list != null){
            for(String refDesignator : list){
                SnRefDesignatorDTO dto = new SnRefDesignatorDTO();
                dto.setLlPartNumber(requestDTO.getPartNumber());
                dto.setLlRefDesignator(refDesignator);
                response.getSnRefDesignators().add(dto);
            }
        }
        return response;
    }
    
    public List<String> getRefDesigList(String partNumber, String component, String businessUnit, List<String> refDesigArray, int depth) {
        List<SnRefDesignatorDTO> result = testInspectDAO.getRefDesignatorList(partNumber, businessUnit);
        // Add all new unique Ref Designator for this level
        for(SnRefDesignatorDTO record : result){
            if (record.getLlPartNumber().equals(component) && record.getLlRefDesignator() != null && (!"".equals(record.getLlRefDesignator()))) {
                if (!refDesigArray.contains(record.getLlRefDesignator())) {
                    refDesigArray.add(record.getLlRefDesignator());
                }
            }
        }
        // now recurse for this level, looking for more Ref Designators
        for(SnRefDesignatorDTO record : result){
            if(!record.getLlPartNumber().equals(partNumber)){
                refDesigArray = getRefDesigList(record.getLlPartNumber(), component, businessUnit, refDesigArray, depth + 1);
            }
        }
        return refDesigArray;
    }
    
    public ComponentPartFromBOMResponseDTO getComponentPartFromBOM (ComponentPartFromBOMRequestDTO request){
        ComponentPartFromBOMResponseDTO response = new ComponentPartFromBOMResponseDTO();
        if ("".compareTo(request.getPartRev()) == 0) {
            request.setPartRev(testInspectDAO.getWOPartRev(request.getSerialnum(), request.getPartNumber(), request.getBusinessUnit()));
        }
        response.setComponentParts(testInspectDAO.getSnBomLowerComponents(request.getPartNumber(), request.getBusinessUnit(), request.getPartRev(), request.getRefDesignator()));
        return response;
    }

    public SupplierFromReceiverResponseDTO getSupplierFromReceiver(SupplierFromReceiverRequestDTO requestDTO) {
        SupplierFromReceiverResponseDTO response = new SupplierFromReceiverResponseDTO();

        SupplierSiteDTO resultDTO = testInspectDAO.getSupplierFromReceiver(requestDTO.getSerialnum(), requestDTO.getPartNumber(), requestDTO.getBusinessUnit());
        if (resultDTO != null) {
            response.setSupplier(resultDTO.getSupplier());
            response.setSiteCode(resultDTO.getSiteCode());
        };
        return response;
    }
}
