/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.ShopFloorDAO;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.SFEInstructionDTO;
import com.tiptech.tipqadatamodel.dto.SFEInstructionDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFETraceableItemDTO;
import com.tiptech.tipqadatamodel.dto.SFEWorkOrderDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.QueryRequestDTO;
import com.tiptech.tipqaservices.dto.SFEInstructionDataResponseDTO;
import com.tiptech.tipqaservices.dto.SFETraceableItemListResponseDTO;
import com.tiptech.tipqaservices.dto.SFEWorkOrderListResponseDTO;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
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
        
        List<SnSpecInstructions> instructions = shopFloorDAO.getSpecificInstructions(req, buList);
        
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
}
