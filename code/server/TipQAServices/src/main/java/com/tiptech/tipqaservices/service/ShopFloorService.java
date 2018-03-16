/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.GBusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.GSerialAssignDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.ShopFloorDAO;
import com.tiptech.tipqadatamodel.domain.SfePwadmin;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcSecurityGroup;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.dto.AssignedSerialNumberForWorkOrderResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.domain.SfeClock;
import com.tiptech.tipqadatamodel.dto.BaseDTO;import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.domain.SnTransHist;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEInstructionDTO;
import com.tiptech.tipqadatamodel.dto.SFEInstructionDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEOperationNotesRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEOperationNotesResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFETraceableItemDTO;
import com.tiptech.tipqadatamodel.dto.SFEUpdateOperationNotesRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEWorkOrderDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.dto.sfeClockRequestDTO;
import com.tiptech.tipqadatamodel.dto.sfeClockResponseDTO;
import com.tiptech.tipqadatamodel.dto.sfePwAdminResponseDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.QueryRequestDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.SFEInstructionDataResponseDTO;
import com.tiptech.tipqaservices.dto.SFETraceableItemListResponseDTO;
import com.tiptech.tipqaservices.dto.SFEWorkOrderListResponseDTO;
import com.tiptech.tipqaservices.dto.SupervisorAuthenticateRequestDTO;
import com.tiptech.tipqaservices.dto.WorkOrderSerialsRequestDTO;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Paul
 */
@Service( value = "ShopFloorService" )
@Scope( "singleton" )
public class ShopFloorService {

    final static Logger logger = LogManager.getLogger( ShopFloorService.class );

    @Autowired
    private ExportLicenseService exportLicenseSvc;

    @Autowired
    private QueryService queryService;

    @Autowired
    private ShopFloorDAO shopFloorDAO;
    
    @Autowired
    private SecurityDAO securityDAO;
    
    @Autowired
    private GSerialAssignDAO gSerialAssignDAO;
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private GSetupDAO gSetupDAO;
    
    @Autowired
    private UserService userService;

    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private MemoService memoService;
    
    @Autowired
    private AttachmentsService attachmentsService;

    public SFEWorkOrderListResponseDTO getWorkOrderList ( QueryRequestDTO req ) throws Exception {

        String customer = userInfo.getRestrictCustomer();
        List<String> buList = new ArrayList<>();
        buList.add( userInfo.getBusinessUnit() );
        if ( userInfo.getMasterBusinessUnit() != null ) {
            buList.add( userInfo.getMasterBusinessUnit() );
        }
        QueryOptionsDTO qOptions = queryService.processQuery( req.getQueryType(), req.getConditions() );

        List<SFEWorkOrderDTO> res = shopFloorDAO.getWorkOrderList( buList, customer, qOptions );

        List<SFEWorkOrderDTO> pass = new ArrayList<>();

        for ( SFEWorkOrderDTO rec : res ) {
            if ( !exportLicenseSvc.exportRestricted( rec.getPartNumber(), "", Boolean.TRUE ) ) {
                pass.add( rec );
            }
        }

        // TODO handle project control here??
        
        // Done, send the result
        SFEWorkOrderListResponseDTO response = new SFEWorkOrderListResponseDTO();
        response.setList( pass );

        return response;
    }

    public SFETraceableItemListResponseDTO getTraceableItemList ( QueryRequestDTO req ) {
        String customer = userInfo.getRestrictCustomer();
        List<String> buList = new ArrayList<>();
        buList.add( userInfo.getBusinessUnit() );
        if ( userInfo.getMasterBusinessUnit() != null ) {
            buList.add( userInfo.getMasterBusinessUnit() );
        }
        QueryOptionsDTO qOptions = queryService.processQuery( req.getQueryType(), req.getConditions() );
        
        List<SFETraceableItemDTO> res = shopFloorDAO.getTraceableItemList( buList, customer, qOptions );

        List<SFETraceableItemDTO> pass = new ArrayList<>();

        for ( SFETraceableItemDTO rec : res ) {
            if ( !exportLicenseSvc.exportRestricted( rec.getPartNumber(), "", Boolean.TRUE ) ) {
                pass.add( rec );
            }
        }

        // TODO handle project control here??
        
        // Done, send the result
        SFETraceableItemListResponseDTO response = new SFETraceableItemListResponseDTO();
        response.setList( pass );

        return response;
    }

    public SFEInstructionDataResponseDTO getInstructionData(SFEInstructionDataRequestDTO req) throws SQLException{
        SFEInstructionDataResponseDTO response = new SFEInstructionDataResponseDTO();
    
        List<String> buList = new ArrayList<>();
        buList.add( userInfo.getBusinessUnit() );
        if ( userInfo.getMasterBusinessUnit() != null ) {
            buList.add( userInfo.getMasterBusinessUnit() );
        }
        
        //looks for existing history to determine memo notes at started instance
        List<SnTransHist> transHist = shopFloorDAO.getSnIdentHist(req);
        List<SnSpecInstructions> instructions = new ArrayList<>();
        if(transHist.size() > 0){
            instructions = shopFloorDAO.getSpecificInstructionsInstRel(transHist.get(0), req.getBusinessUnit());
        }else{
            instructions = shopFloorDAO.getSpecificInstructions(req, buList);
        }
        
        
        
        for (SnSpecInstructions temp : instructions){
            
            SFEInstructionDTO inst = new SFEInstructionDTO();
            inst.setAttachmentGrp(temp.getAttachmentGrp());
            inst.setAttachmentGrpBusinessUnit(temp.getBusinessUnit());
            
            
            if(temp.getAttachmentGrpViewable() != 0){
                AttachmentRequestDTO attReq = new AttachmentRequestDTO();
                attReq.setAtRev(0);
                attReq.setAtSn(0);
                attReq.setAttachmentGrp(temp.getAttachmentGrpViewable());
                attReq.setBusinessUnit(userInfo.getBusinessUnit());
                attReq.setModuleType("SN");
                attReq.setrStatus("A");
                inst.setAttatchment(attachmentsService.getAttachment(attReq));
            }
            
            if(temp.getSpecInstMtsn() != null && temp.getSpecInstMtsn() > 0){
                MemoRequestDTO memoReq = new MemoRequestDTO();
                memoReq.setModuleType("SN");
                memoReq.setMtsn(temp.getSpecInstMtsn());
                memoReq.setrStatus("A");
                memoReq.setBusinessUnit(userInfo.getBusinessUnit());
                inst.setMemoText(memoService.getMemoText(memoReq , temp.getBusinessUnit()).getText());
            }
            
            response.setInstructionData(inst);
        }
        
        
        return response;
    }

    public BaseDTO validateSupervisor(SupervisorAuthenticateRequestDTO req) throws SQLException, Exception{
        BaseDTO response = new BaseDTO();
        AcIds acIds = businessUnitDAO.getAcIds(req.getLoginId());
        if(!isNull(acIds)){
            if(!"A".equals(acIds.getRStatus()) || !userService.validate(req.getLoginId(), req.getPassword(), acIds)){
                response.setMessage("INVALID_LOGIN_PASS");
                businessUnitDAO.setLoginSuccess(req.getLoginId(), false);
                return response;
            }


            GSetup gSetup = gSetupDAO.getGSetup();
            if (gSetup.getLockLoginCount() > 0L && acIds.getFailedLogins() >= gSetup.getLockLoginCount()) {
                response.setMessage("CONTACT_SYSTEM_ADMIN");
                return response;
            } 

    //        List<AcSecurityGroup> securityGroups = securityDAO.getSecurityGroups(req.getLoginId(), userInfo.getBusinessUnit());
    //        AcSecurityGroup consolidatedSecurityGroup = PropertyHelper.consolidateSecurityProperties(securityGroups, AcSecurityGroup.class);
            // Check here "Allow user to perform Supervisor Override" parameter (this paramter needs to be added in later web scrum: 3/12/2018) 
            businessUnitDAO.setLoginSuccess(req.getLoginId(), true); // need to update table on successful login
        }
        else{
            response.setMessage("INVALID_LOGIN_PASS");
        }

        return response;
    }
    
    public sfeClockResponseDTO getsfeClock(sfeClockRequestDTO req) throws Exception{
        
        List<SfeClock> sfeClockList = shopFloorDAO.getSfeClock(req.getWorkOrder(), req.getBusinessUnit());
        sfeClockResponseDTO response = new sfeClockResponseDTO();
        response.setSfeClockList(sfeClockList);
        return response;
    }

    public sfePwAdminResponseDTO getPwAdmin(pwAdminRequestDTO req) throws Exception{
        
        SfePwadmin sfePwadmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), req.getBusinessUnit(), SfePwadmin.class);
        sfePwAdminResponseDTO response = new sfePwAdminResponseDTO();
        response.setSfePwAdmin(sfePwadmin);
        return response;
    }
    
    
    public AssignedSerialNumberForWorkOrderResponseDTO getAssignedSerialNumberForWO(WorkOrderSerialsRequestDTO request){
        AssignedSerialNumberForWorkOrderResponseDTO response = null;
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        response = gSerialAssignDAO.getAssignedSerialNumberForWO(buList, request.getBusinessUnit(), request.getWoOrder());
        return response;
    }
    
    public SFEOperationNotesResponseDTO getOperationNotes(SFEOperationNotesRequestDTO req){
        SFEOperationNotesResponseDTO response = new SFEOperationNotesResponseDTO();
        GWorkOrderOperationSteps operationSteps = shopFloorDAO.getOperationSteps(req.getStepSn(), req.getBusinessUnit());
        MemoRequestDTO memoReq = new MemoRequestDTO();
        memoReq.setModuleType("G");
        memoReq.setMtsn(operationSteps.getStepOrderMtsn());
        memoReq.setrStatus("A");
        memoReq.setBusinessUnit(userInfo.getBusinessUnit());
        response.setText(memoService.getMemoText(memoReq , req.getBusinessUnit()).getText());
        
        return response;
    }
    
    public SFEOperationNotesResponseDTO updateOperationNotes(SFEUpdateOperationNotesRequestDTO req){
        
        SFEOperationNotesResponseDTO response = new SFEOperationNotesResponseDTO();
        GWorkOrderOperationSteps operationSteps = shopFloorDAO.getOperationSteps(req.getStepSn(), req.getBusinessUnit());
        long stepOrderSn = memoService.saveMemo("G", userInfo.getBusinessUnit(), req.getText(), operationSteps.getStepOrderMtsn());
        shopFloorDAO.updateOperationStepsStepSN(req.getStepSn(), stepOrderSn, req.getBusinessUnit());
        SFEOperationNotesRequestDTO ret = new SFEOperationNotesRequestDTO();
        ret.setStepSn(req.getStepSn());
        ret.setBusinessUnit(req.getBusinessUnit());
        response = getOperationNotes(ret);

        return response;
    }
    
}
