/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.GBusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.ShopFloorDAO;
import com.tiptech.tipqadatamodel.domain.SfePwadmin;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcSecurityGroup;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.SfeClock;
import com.tiptech.tipqadatamodel.dto.BaseDTO;import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.SFETraceableItemDTO;
import com.tiptech.tipqadatamodel.dto.SFEWorkOrderDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.dto.sfeClockRequestDTO;
import com.tiptech.tipqadatamodel.dto.sfeClockResponseDTO;
import com.tiptech.tipqadatamodel.dto.sfePwAdminResponseDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.QueryRequestDTO;
import com.tiptech.tipqaservices.dto.SFETraceableItemListResponseDTO;
import com.tiptech.tipqaservices.dto.SFEWorkOrderListResponseDTO;
import com.tiptech.tipqaservices.dto.SupervisorAuthenticateRequestDTO;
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
    private BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    private GSetupDAO gSetupDAO;
    
    @Autowired
    private UserService userService;

    @Autowired
    private UserInfo userInfo;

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
    
}
