//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.IpType;
import com.tiptech.tipqadatamodel.dto.IPInspectRecord;
import com.tiptech.tipqadatamodel.enums.ItemMasterHoldCheck;
import com.tiptech.tipqaservices.dto.IPInspectionListDTO;
import com.tiptech.tipqaservices.dto.InspectListRequestDTO;
import com.tiptech.tipqaservices.dto.InspectListRequestForPartNumberDTO;
import com.tiptech.tipqaservices.dto.InspectListResponseDTO;
import com.tiptech.tipqaservices.dto.InspectTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.InspectionListingResponseDTO;
import com.tiptech.tipqaservices.dto.ItemMasterHoldRequestDTO;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service( value = "IPInspectionListingService" )
@Scope( "singleton" )
public class IPInspectionListingService {
    
    @Autowired
    private InspectionDAO inspectionDAO;
    
    @Autowired
    private ExportLicenseService exportLicenseSvc;
    @Autowired
    private WorkOrderDAO workOrderDAO;
    
    @Autowired
    TestInspectListService testInspectListService;
    
    @Autowired
    ItemMasterHoldService itemMasterHoldService;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private UserInfo userInfo;
    
    public InspectionListingResponseDTO getIPInspectionListingRecords ( String businessUnit, String masterBusinessUnit, String OrderNum, String operation, Integer stepOrder, Integer subStepOrder, String ipType, String[] serials ) throws Exception {
        List<String> availableSerials = null;
        if ( serials == null || serials.length == 0 ) {
            availableSerials = new ArrayList<>();
        } else {
            availableSerials = Arrays.asList( serials );
        }
        List<String> usedSerials = new ArrayList();
        
        if ( operation != null ) {
            if ( "".compareTo( operation ) == 0 ) {
                operation = null;
            }
        }
        
        List<String> businessUnits = businessUnitService.getBusinessUnitList( businessUnit );
        List<Object[]> receivingInspectionListings = inspectionDAO.getIPInspectionListingRecords( businessUnits, OrderNum, operation, stepOrder, subStepOrder, ipType, availableSerials );
        List<IPInspectionListDTO> ipList = new ArrayList( receivingInspectionListings.size() );
        for ( Object[] inspection : receivingInspectionListings ) {
            IPInspectionListDTO ipInspectionListDTO = new IPInspectionListDTO();
            ipInspectionListDTO.setSerialNum( (String) inspection[0] );
            ipInspectionListDTO.setIspn( (BigDecimal) inspection[1] );
            ipInspectionListDTO.setIpsnStatus( (String) inspection[2] );
            ipInspectionListDTO.setOperationCode( (String) inspection[3] );
            ipInspectionListDTO.setStepOrder( (BigDecimal) inspection[4] );
            ipInspectionListDTO.setStepOrderSub( (BigDecimal) inspection[5] );
            ipInspectionListDTO.setDateInsp( (Date) inspection[6] );
            ipInspectionListDTO.setStartedBy( (String) inspection[7] );
            ipInspectionListDTO.setDateCompleted( (Date) inspection[8] );
            ipInspectionListDTO.setInspBy( (String) inspection[9] );
            ipInspectionListDTO.setPartNumber( (String) inspection[10] );
            ipInspectionListDTO.setPartDesc( (String) inspection[11] );
            ipList.add( ipInspectionListDTO );
            
            usedSerials.add( (String) inspection[0] );  //Collect serials from inspections. 
        }
        
        availableSerials.removeAll( usedSerials );  //Remove all serial numbers used in inspections. 
        InspectionListingResponseDTO response = new InspectionListingResponseDTO();
        String partNumber = workOrderDAO.getGWorkOrder( OrderNum, businessUnit ).getPartNumber();
        
        ItemMasterHoldRequestDTO itemMasterHoldRequestDTO = testInspectListService.createItemMasterHoldRequest( partNumber, ItemMasterHoldCheck.COMPLETEIPINSPECTION, businessUnit, masterBusinessUnit );
        Boolean partIsOnHold = itemMasterHoldService.getItemMasterOnHold( itemMasterHoldRequestDTO ).isIsOnHold();
        response.setPartIsOnHold( partIsOnHold );
        
        response.setIpList( ipList );
        response.setAvailableSerials( availableSerials );
        
        return response;
    }
    
    public InspectListResponseDTO getIPInspectList ( InspectListRequestDTO req ) {
        InspectListResponseDTO response = new InspectListResponseDTO();
        List<String> busUnits = new ArrayList();
        busUnits.add( userInfo.getBusinessUnit() );
        if ( userInfo.getMasterBusinessUnit() != null ) {
            busUnits.add( userInfo.getMasterBusinessUnit() );
        }
        List<IPInspectRecord> ipList = inspectionDAO.getIPInspectList( busUnits, req.getWorkOrder(), req.getOperation(), req.getStepOrder(), req.getStepOrderSub(), "" );
        response.setRecords( ipList );
        
        return response;
    }
    
    public InspectListResponseDTO getIPInspectListForPartNumber ( InspectListRequestForPartNumberDTO req ) {
        InspectListResponseDTO response = new InspectListResponseDTO();
        List<String> busUnits = new ArrayList();
        busUnits.add( userInfo.getBusinessUnit() );
        if ( userInfo.getMasterBusinessUnit() != null ) {
            busUnits.add( userInfo.getMasterBusinessUnit() );
        }
        List<IPInspectRecord> ipList = inspectionDAO.getIPInspectList( busUnits, "", "", null, null, req.getPartNumber() );
        response.setRecords( ipList );
        
        return response;
    }
    
    public InspectTypeListResponseDTO getIpTypeList () {
        List<IpType> list = inspectionDAO.getIpTypes( userInfo.getBusinessUnit() );
        InspectTypeListResponseDTO response = new InspectTypeListResponseDTO();
        response.setTypes( list );
        return response;
    }
}
