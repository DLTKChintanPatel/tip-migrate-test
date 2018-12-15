// LINT_TAG 72893CD6DDFD4910E4D10775E2F1E7F44E5932B095B5C2D59386824526588E39
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.dao.CountryCodeDAO;
import com.tiptech.tipqadatamodel.dao.CustomerDAO;
import com.tiptech.tipqadatamodel.dao.DefectCodesDAO;
import com.tiptech.tipqadatamodel.dao.DefectLocationDAO;
import com.tiptech.tipqadatamodel.dao.DepartmentDAO;
import com.tiptech.tipqadatamodel.dao.DesignAuthorityDAO;
import com.tiptech.tipqadatamodel.dao.DispositionCodesDAO;
import com.tiptech.tipqadatamodel.dao.FactoryDAO;
import com.tiptech.tipqadatamodel.dao.GActionCodeDAO;
import com.tiptech.tipqadatamodel.dao.GBinLocationCodesDAO;
import com.tiptech.tipqadatamodel.dao.GCauseCodesDAO;
import com.tiptech.tipqadatamodel.dao.GClauseCodeDAO;
import com.tiptech.tipqadatamodel.dao.GCommCodeDAO;
import com.tiptech.tipqadatamodel.dao.GComplaintCodeDAO;
import com.tiptech.tipqadatamodel.dao.GFindingCodeDAO;
import com.tiptech.tipqadatamodel.dao.GInspSkillLevelDAO;
import com.tiptech.tipqadatamodel.dao.GPartGroupDAO;
import com.tiptech.tipqadatamodel.dao.GLocationCodeDAO;
import com.tiptech.tipqadatamodel.dao.GOperationStatusDAO;
import com.tiptech.tipqadatamodel.dao.GtCategoryDAO;
import com.tiptech.tipqadatamodel.dao.GtCommCodeDAO;
import com.tiptech.tipqadatamodel.dao.GtCommCritDAO;
import com.tiptech.tipqadatamodel.dao.GtFedSupplyClassDAO;
import com.tiptech.tipqadatamodel.dao.GtFedSupplyCodeDAO;
import com.tiptech.tipqadatamodel.dao.GtIndustrialSecClassDAO;

import com.tiptech.tipqadatamodel.dao.GtIntervalDAO;
import com.tiptech.tipqadatamodel.dao.GtLocationDAO;
import com.tiptech.tipqadatamodel.dao.GtRepairCdDAO;
import com.tiptech.tipqadatamodel.dao.GtStatusDAO;
import com.tiptech.tipqadatamodel.dao.GtStockRoomDAO;
import com.tiptech.tipqadatamodel.dao.GtToolClassDAO;
import com.tiptech.tipqadatamodel.dao.GtToolCriticalityDAO;
import com.tiptech.tipqadatamodel.dao.GtToolLimitationsDAO;
import com.tiptech.tipqadatamodel.dao.IpTypeDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceTaskDAO;
import com.tiptech.tipqadatamodel.dao.PartCriticalityDAO;
import com.tiptech.tipqadatamodel.dao.ProgramDAO;
import com.tiptech.tipqadatamodel.dao.StandardClosureDAO;
import com.tiptech.tipqadatamodel.dao.StandardDispDAO;
import com.tiptech.tipqadatamodel.dao.SubscriptionDAO;
import com.tiptech.tipqadatamodel.dao.WarehouseDAO;
import com.tiptech.tipqadatamodel.dao.WorkCenterDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.CodeMaintenanceDepartmentListResponseDTO;
import com.tiptech.tipqadatamodel.domain.CodeMaintenanceSubscriptionIdentifierRequestDTO;
import com.tiptech.tipqadatamodel.domain.CodeMaintenanceSubscriptionIdentifierResponseDTO;
import com.tiptech.tipqadatamodel.domain.CodeMaintenanceWorkShiftRequestDTO;
import com.tiptech.tipqadatamodel.domain.CodeMaintenanceWorkShiftResponseDTO;
import com.tiptech.tipqadatamodel.domain.AcPersonnelTitle;
import com.tiptech.tipqadatamodel.domain.GActionCodes;
import com.tiptech.tipqadatamodel.domain.GBinLocationCodes;
import com.tiptech.tipqadatamodel.domain.GCaCode;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.domain.GClauseCode;
import com.tiptech.tipqadatamodel.domain.GCommCode;
import com.tiptech.tipqadatamodel.domain.GCommCodeToClauseRel;
import com.tiptech.tipqadatamodel.domain.GCommCodeToLoginRel;
import com.tiptech.tipqadatamodel.domain.GComplaintCode;
import com.tiptech.tipqadatamodel.domain.GCountryCode;
import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.domain.GCustomerParts;
import com.tiptech.tipqadatamodel.domain.GCustomerSiteContacts;
import com.tiptech.tipqadatamodel.domain.GCustomerSites;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GDefectLocation;
import com.tiptech.tipqadatamodel.domain.GDepartments;
import com.tiptech.tipqadatamodel.domain.GDesignAuthority;
import com.tiptech.tipqadatamodel.domain.GDispCodes;
import com.tiptech.tipqadatamodel.domain.GFactoryCode;
import com.tiptech.tipqadatamodel.domain.GFindingCodes;
import com.tiptech.tipqadatamodel.domain.GInspSkillLevel;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GPartGroup;
import com.tiptech.tipqadatamodel.domain.GPartGroupToClauseRel;
import com.tiptech.tipqadatamodel.domain.GLocToBinLocRel;
import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import com.tiptech.tipqadatamodel.domain.GPartCriticality;
import com.tiptech.tipqadatamodel.domain.GProgramCode;
import com.tiptech.tipqadatamodel.domain.GStandardClosure;
import com.tiptech.tipqadatamodel.domain.GStandardDisp;
import com.tiptech.tipqadatamodel.domain.GSubscriptionIdent;
import com.tiptech.tipqadatamodel.domain.GWarehouse;
import com.tiptech.tipqadatamodel.domain.GWorkCenter;
import com.tiptech.tipqadatamodel.domain.GWorkOrderType;
import com.tiptech.tipqadatamodel.domain.GtCategory;
import com.tiptech.tipqadatamodel.domain.GtCommCode;
import com.tiptech.tipqadatamodel.domain.GtCommCrit;
import com.tiptech.tipqadatamodel.domain.GtFedSupplyClass;
import com.tiptech.tipqadatamodel.domain.GtFedSupplyCode;
import com.tiptech.tipqadatamodel.domain.GtIndustrialSecClass;
import com.tiptech.tipqadatamodel.domain.GtInterval;
import com.tiptech.tipqadatamodel.domain.GtLocation;
import com.tiptech.tipqadatamodel.domain.GtRepairCd;
import com.tiptech.tipqadatamodel.domain.GtStatus;
import com.tiptech.tipqadatamodel.domain.GtStockRoom;
import com.tiptech.tipqadatamodel.domain.GtToolClass;
import com.tiptech.tipqadatamodel.domain.GtToolCriticality;
import com.tiptech.tipqadatamodel.domain.GtToolLimitations;
import com.tiptech.tipqadatamodel.domain.IpType;
import com.tiptech.tipqadatamodel.domain.NcTaskCode;
import com.tiptech.tipqadatamodel.domain.SaveCodeMaintenanceDepartmentListRequestDTO;
import com.tiptech.tipqadatamodel.domain.SaveCodeMaintenanceDepartmentListResponseDTO;
import com.tiptech.tipqadatamodel.domain.SaveCodeMaintenanceSubscriptionIdentRequestDTO;
import com.tiptech.tipqadatamodel.domain.SaveCodeMaintenanceSubscriptionIdentResponseDTO;
import com.tiptech.tipqadatamodel.domain.SaveCodeMaintenanceWorkShiftRequestDTO;
import com.tiptech.tipqadatamodel.domain.SaveCodeMaintenanceWorkShiftResponseDTO;
import com.tiptech.tipqadatamodel.domain.TmWorkShift;
import com.tiptech.tipqadatamodel.dto.ActionCodeDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ActionCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ActionCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.AssetLimitationRequestDTO;
import com.tiptech.tipqadatamodel.dto.AssetStatusRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CauseCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ClauseCodeDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ClauseCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ClauseCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CodeMaintenanceDepartmentListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CommCodeClauseCodeRelationListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CommCodeClauseCodeRelationListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CommCodeClauseCodeRelationUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.CommCodeClauseCodeRelationUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.CommCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CommCodeLoginIdRelationListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CommCodeLoginIdRelationListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CommCodeLoginIdRelationUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.CommCodeLoginIdRelationUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.CommCodeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.CommCodeUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.ComplaintCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ComplaintCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ComplaintCodeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ComplaintCodeUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.CorrectiveActionCodeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomerMasterDeleteAddressRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomerMasterDeleteContactRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomerMasterDeletePartNumberRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomerMasterInactivateCustomerRequestDTO;
import com.tiptech.tipqadatamodel.dto.InactiveOrActiveCustomerResponseDTO;
import com.tiptech.tipqadatamodel.dto.CustomerMasterQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomerMasterQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.CustomerMasterSaveAddressRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomerMasterSaveAddressResponseDTO;
import com.tiptech.tipqadatamodel.dto.CustomerMasterSaveContactRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomerMasterSaveGeneralRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomerMasterSaveGeneralResponseDTO;
import com.tiptech.tipqadatamodel.dto.CustomerMasterSavePartNumberRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomerPartNumberRelDTO;
import com.tiptech.tipqadatamodel.dto.CustomerSiteContactRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomerSiteContactResponseDTO;
import com.tiptech.tipqadatamodel.dto.CustomerSitesRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomerSitesResponseDTO;
import com.tiptech.tipqadatamodel.dto.DefectCodeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.DefectLocationListRequestDTO;
import com.tiptech.tipqadatamodel.dto.DefectLocationListResponseDTO;
import com.tiptech.tipqadatamodel.dto.DefectLocationUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.DefectLocationUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.DesignAuthorityUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.DispositionCodeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.DispositionCodeUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.FactoryCodeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.FactoryCodeUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindingCodeDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindingCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindingCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetWarehouseItemRelationListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetWarehouseItemRelationListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetWarehouseListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetWarehouseListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtCategoryRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtCommCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtCommCritRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtFedSupplyClassRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtFedSupplyCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtIndustrialSecClassRequestDTO;

import com.tiptech.tipqadatamodel.dto.GtIntervalRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtLocationRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtRepairCdRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtStockRoomRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtToolClassRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtToolCriticalityRequestDTO;
import com.tiptech.tipqadatamodel.dto.ListCommCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupClauseCodeRelationListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupClauseCodeRelationListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupClauseCodeRelationUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupClauseCodeRelationUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.LocCodeBinRelDTO;
import com.tiptech.tipqadatamodel.dto.LocCodeBinRelListRequestDTO;
import com.tiptech.tipqadatamodel.dto.LocCodeBinRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.LocCodeBinRelSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.LocationCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.LocationCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartCriticalityDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartCriticalityListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartCriticalityListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ProgramCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ProgramCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ProgramCodeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ProgramCodeUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.SaveLocationCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveLocationCodeResponseDTO;
import com.tiptech.tipqadatamodel.dto.SaveWarehouseRecordRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveWarehouseRecordResponseDTO;
import com.tiptech.tipqadatamodel.dto.StandardClosureListRequestDTO;
import com.tiptech.tipqadatamodel.dto.StandardClosureListResponseDTO;
import com.tiptech.tipqadatamodel.dto.StandardClosureUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.StandardClosureUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.StandardDispositionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.StandardDispositionListResponseDTO;
import com.tiptech.tipqadatamodel.dto.StandardDispositionUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.StandardDispositionUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.TaskCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.TaskCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.TaskCodeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TaskCodeUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.UpdateWarehouseItemRelationListRequestDTO;
import com.tiptech.tipqadatamodel.dto.WarehouseItemRelationDTO;
import com.tiptech.tipqadatamodel.dto.WorkCenterUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkCenterUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderTypeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderTypeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderTypeUpdateResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqaservices.dto.ActionCodeUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ActionCodeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.AssetLimitationResponseDTO;
import com.tiptech.tipqaservices.dto.AssetStatusResponseDTO;
import com.tiptech.tipqaservices.dto.BinLocationListRequestDTO;
import com.tiptech.tipqaservices.dto.BinLocationListResponseDTO;
import com.tiptech.tipqaservices.dto.BinLocationUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.BinLocationUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.CauseCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.CauseCodeUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.CauseCodeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ClauseCodeUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ClauseCodeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.CorrectiveActionCodeListRequestDTO;
import com.tiptech.tipqaservices.dto.CorrectiveActionCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.CorrectiveActionCodeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.CountryCodeQueryRequestDTO;
import com.tiptech.tipqaservices.dto.CountryCodeQueryResponseDTO;
import com.tiptech.tipqaservices.dto.DefectCodeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.DesignAuthorityListRequestDTO;
import com.tiptech.tipqaservices.dto.DesignAuthorityListResponseDTO;
import com.tiptech.tipqaservices.dto.DesignAuthorityUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.FindingCodeUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.FindingCodeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.GetPersonnelTitleDTO;
import com.tiptech.tipqaservices.dto.GtCategoryResponseDTO;
import com.tiptech.tipqaservices.dto.GtCategoryResponseListDTO;
import com.tiptech.tipqaservices.dto.GtCommCodeReponseDTO;
import com.tiptech.tipqaservices.dto.GtCommCodeReponseListDTO;
import com.tiptech.tipqaservices.dto.GtCommCritResponseDTO;
import com.tiptech.tipqaservices.dto.GtCommCritResponseListDTO;
import com.tiptech.tipqaservices.dto.GtFedSupplyClassResponseDTO;
import com.tiptech.tipqaservices.dto.GtFedSupplyClassResponseListDTO;
import com.tiptech.tipqaservices.dto.GtFedSupplyCodeResponseDTO;
import com.tiptech.tipqaservices.dto.GtFedSupplyCodeResponseListDTO;
import com.tiptech.tipqaservices.dto.GtIndustrialSecClassResponseDTO;
import com.tiptech.tipqaservices.dto.GtIndustrialSecClassResponseListDTO;

import com.tiptech.tipqaservices.dto.GtIntervalResponseDTO;
import com.tiptech.tipqaservices.dto.GtIntervalResponseListDTO;
import com.tiptech.tipqaservices.dto.GtLocationResponseDTO;
import com.tiptech.tipqaservices.dto.GtLocationResponseListDTO;
import com.tiptech.tipqaservices.dto.GtRepairCdResponseDTO;
import com.tiptech.tipqaservices.dto.GtRepairCdResponseListDTO;
import com.tiptech.tipqaservices.dto.GtStockRoomResponseDTO;
import com.tiptech.tipqaservices.dto.GtStockRoomResponseListDTO;
import com.tiptech.tipqaservices.dto.GtToolClassResponseDTO;
import com.tiptech.tipqaservices.dto.GtToolClassResponseListDTO;
import com.tiptech.tipqaservices.dto.GtToolCriticalityResponseDTO;
import com.tiptech.tipqaservices.dto.GtToolCriticalityResponseListDTO;
import com.tiptech.tipqaservices.dto.InspectTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.IpTypeBaseRequestDTO;
import com.tiptech.tipqaservices.dto.OperationStatusListRequestDTO;
import com.tiptech.tipqaservices.dto.OperationStatusListResponseDTO;
import com.tiptech.tipqaservices.dto.PartCriticalityUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.PartCriticalityUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SaveCountryCodeRequestDTO;
import com.tiptech.tipqaservices.dto.SaveCountryCodeResponseDTO;
import java.sql.SQLException;
import java.util.List;
import com.tiptech.tipqaservices.dto.SaveOrUpdateTitleOccupationRequestDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.dto.TitleOccupationQueryRequestDTO;
import com.tiptech.tipqaservices.dto.TitleOccupationQueryResponseDTO;
import com.tiptech.tipqaservices.dto.ValudateIpTypeResponseDTO;
import java.util.ArrayList;
import static java.util.Objects.isNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

/**
 *
 * @author rs
 */
@Service(value = "CommonCodeMaintService")
public class CommonCodeMaintService {

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private DateUtils dateUtils;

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

    @Autowired
    private StandardClosureDAO standardClosureDAO;

    @Autowired
    private StandardDispDAO standardDispDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private NonconformanceTaskDAO nonconformanceTaskDAO;

    @Autowired
    private GInspSkillLevelDAO gInspSkillLevelDAO;

    @Autowired
    private GComplaintCodeDAO gComplaintCodeDAO;

    @Autowired
    private WorkCenterDAO workCenterDAO;

    @Autowired
    private WorkOrderDAO workOrderDAO;

    @Autowired
    private ProgramDAO programDAO;

    @Autowired
    private DepartmentDAO departmentDAO;

    @Autowired
    private SubscriptionDAO subscriptionDAO;

    @Autowired
    private AccessControlDAO accessControlDAO;

    @Autowired
    private CountryCodeDAO countryCodeDAO;

    @Autowired
    private CustomerDAO customerDAO;

    @Autowired
    private WarehouseDAO warehouseDAO;

    @Autowired
    private FactoryDAO factoryDAO;

    @Autowired
    private GCommCodeDAO gCommCodeDAO;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private GClauseCodeDAO gClauseCodeDAO;
    
    @Autowired
    private GActionCodeDAO gActionCodeDAO;
    
    @Autowired
    private GFindingCodeDAO gFindingCodeDAO;
    
    @Autowired
    private PartCriticalityDAO partCriticalityDAO;
    
    @Autowired
    private GPartGroupDAO gPartGroupDAO;

    @Autowired
    private GLocationCodeDAO gLocationCodeDAO;

    @Autowired
    private GtStatusDAO gtStatusDAO;

    @Autowired
    private GtToolLimitationsDAO gtToolLimitationsDAO;

    @Autowired
    private GtToolCriticalityDAO gtToolCriticalityDAO;

    @Autowired
    private GtCategoryDAO gtCategoryDAO;

    @Autowired
    private GtStockRoomDAO gtStockRoomDAO;
    
    @Autowired
    private GtLocationDAO gtLocationDAO;
    
    @Autowired
    private GtToolClassDAO gtToolClassDAO;
    
    @Autowired
    private GtRepairCdDAO gtRepairCdDAO; 
    
    @Autowired
    private GtCommCodeDAO gtCommCodeDAO;   

    @Autowired
    private GtIntervalDAO gtIntervalDAO;
    
    @Autowired
    private GtFedSupplyClassDAO gtFedSupplyClassDAO;
    
    @Autowired
    private GtFedSupplyCodeDAO gtFedSupplyCodeDAO;
    
    @Autowired
    private GtIndustrialSecClassDAO gtIndustrialSecClassDAO;
    
    @Autowired
    private GtCommCritDAO gtCommCritDAO;
    
    @Autowired
    private GOperationStatusDAO gOperationStatusDAO;
    
    @Autowired
    private IpTypeDAO ipTypeDAO;
            
    
    public BinLocationListResponseDTO getBinLocationList(BinLocationListRequestDTO request) throws Exception {
        BinLocationListResponseDTO response = new BinLocationListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        response.setBinRecordList(gBinLocationCodesDAO.getBinLocationCodes(request.getBinLocationCode(), request.getBinLocationCodeDesc(), request.getrStatus(), businessUnits));
        return response;
    }

    public BinLocationUpdateResponseDTO updateSaveBinLocation(BinLocationUpdateRequestDTO request) throws Exception {
        BinLocationUpdateResponseDTO response = new BinLocationUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GBinLocationCodes binCode = gBinLocationCodesDAO.getBinLocationCode(request.getBinRecord().getBinLocationCode(), businessUnits);
        if (binCode != null && request.getIsNew() == true) {
            response.setMessage("DUPLICATE_BIN_LOCATION");
        } else {
            gBinLocationCodesDAO.updateSaveBinLocation(request.getBinRecord(), request.getIsNew());
            response.setBinRecord(gBinLocationCodesDAO.getBinLocationCode(request.getBinRecord().getBinLocationCode(), businessUnits));
        }

        return response;
    }

    public CauseCodeListResponseDTO getCauseCodeList(CauseCodeListRequestDTO request) throws Exception {
        CauseCodeListResponseDTO response = new CauseCodeListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        response.setCauseRecordList(gCauseCodesDAO.getCmCauseCodeList(request.getCauseCodeQuery(), request.getrStatus(), businessUnits));
        return response;
    }

    public CauseCodeUpdateResponseDTO updateSaveCauseCode(CauseCodeUpdateRequestDTO request) throws Exception {
        CauseCodeUpdateResponseDTO response = new CauseCodeUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GCauseCodes causeCode = gCauseCodesDAO.getCauseCode(request.getCauseRecord().getCauseCode(), businessUnits);
        if (causeCode != null && request.getIsNew() == true) {
            response.setMessage("DUPLICATE_CAUSE_CODE");
        } else {
            gCauseCodesDAO.updateSaveCauseCode(request.getCauseRecord(), request.getIsNew());
            response.setCauseRecord(gCauseCodesDAO.getCauseCode(request.getCauseRecord().getCauseCode(), businessUnits));
        }

        return response;
    }

    public CorrectiveActionCodeListResponseDTO getCorrectiveActionCodeList(CorrectiveActionCodeListRequestDTO request) {
        CorrectiveActionCodeListResponseDTO response = new CorrectiveActionCodeListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        response.setCorrectiveRecordList(correctiveActionDAO.getCorrectiveActionCodeList(request.getCorrectCode(), request.getCorrectLongDesc(), request.getNcTrace(), request.getCaTrace(), request.getChTrace(), request.getAppliesToFracas(), request.getAppliesToSpr(), request.getrStatus(), businessUnits));
        return response;
    }

    public CorrectiveActionCodeUpdateResponseDTO updateSaveCorrectiveActionCode(CorrectiveActionCodeUpdateRequestDTO request) throws Exception {
        CorrectiveActionCodeUpdateResponseDTO response = new CorrectiveActionCodeUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GCaCode correctiveActionCode = correctiveActionDAO.getCorrectiveActionCode(request.getCorrectiveRecord().getCorrectCode(), businessUnits);
        if (correctiveActionCode != null && request.isIsNew() == true) {
            response.setMessage("DUPLICATE_CORRECTIVE_ACTION_CODE");
        } else {
            correctiveActionDAO.updateSaveCorrectiveActionCode(request.getCorrectiveRecord(), request.isIsNew());
            response.setCorrectiveRecord(correctiveActionDAO.getCorrectiveActionCode(request.getCorrectiveRecord().getCorrectCode(), businessUnits));
        }

        return response;
    }

    public DesignAuthorityListResponseDTO getDesignAuthorityList(DesignAuthorityListRequestDTO request) {
        DesignAuthorityListResponseDTO response = new DesignAuthorityListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        response.setDesignAuthorityList(designAuthorityDAO.getBinLocationCodes(request.getDesignAuthority(), request.getDescription(), request.getrStatus(), businessUnits));
        return response;
    }

    public DesignAuthorityUpdateResponseDTO updateSaveDesignAuthority(DesignAuthorityUpdateRequestDTO request) throws Exception {
        DesignAuthorityUpdateResponseDTO response = new DesignAuthorityUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GDesignAuthority designAuthority = designAuthorityDAO.getDesignAuthorityCode(request.getDesignRecord().getDesignAuthority(), businessUnits);
        if (designAuthority != null && request.isIsNew() == true) {
            response.setMessage("DUPLICATE_DESIGN_AUTHORITY");
        } else {
            designAuthorityDAO.updateSaveDesignAuthority(request.getDesignRecord(), request.isIsNew());
            response.setDesignRecord(designAuthorityDAO.getDesignAuthorityCode(request.getDesignRecord().getDesignAuthority(), businessUnits));
        }

        return response;
    }

    public DefectCodeUpdateResponseDTO updateSaveDefectCode(DefectCodeUpdateRequestDTO request) throws Exception {
        DefectCodeUpdateResponseDTO response = new DefectCodeUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GDefectCodes defectCode = defectCodesDAO.getDefectCode(request.getDefectRecord().getDefectCode(), businessUnits);
        if (defectCode != null && request.isIsNew() == true) {
            response.setMessage("DUPLICATE_DEFECT_CODE");
        } else {
            defectCodesDAO.updateSaveDefectCode(request.getDefectRecord(), request.isIsNew());
            response.setDefectRecord(defectCodesDAO.getDefectCode(request.getDefectRecord().getDefectCode(), businessUnits));
        }
        return response;
    }

    public DispositionCodeUpdateResponseDTO updateSaveDispositionCode(DispositionCodeUpdateRequestDTO request) throws Exception {
        DispositionCodeUpdateResponseDTO response = new DispositionCodeUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GDispCodes dispositionCode = dispositionCodesDAO.getDisposition(request.getDispositionRecord().getDisCode(), businessUnits);
        if (dispositionCode != null && request.isIsNew() == true) {
            response.setMessage("DUPLICATE_DISPOSITION_CODE");
        } else {
            dispositionCodesDAO.updateSaveDispositionCode(request.getDispositionRecord(), request.isIsNew());
            response.setDispositionRecord(dispositionCodesDAO.getDisposition(request.getDispositionRecord().getDisCode(), businessUnits));
        }
        return response;
    }

    public DefectLocationUpdateResponseDTO updateSaveDefectLocation(DefectLocationUpdateRequestDTO request) throws Exception {
        DefectLocationUpdateResponseDTO response = new DefectLocationUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GDefectLocation defectLocation = defectLocationDAO.getDefectLocation(businessUnits, request.getDefectRecord().getDefectLocation());
        if (defectLocation != null && request.isIsNew() == true) {
            response.setMessage("DUPLICATE_DEFECT_LOCATION");
        } else {
            defectLocationDAO.updateSaveDefectLocation(request.getDefectRecord(), request.isIsNew());
            response.setDefectRecord(defectLocationDAO.getDefectLocation(businessUnits, request.getDefectRecord().getDefectLocation()));
        }
        return response;
    }

    public DefectLocationListResponseDTO getDefectLocationList(DefectLocationListRequestDTO request) {
        DefectLocationListResponseDTO response = new DefectLocationListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        response.setDefectRecordList(defectLocationDAO.getDefectLocationList(businessUnits, request.getrStatus(), request.getDefectLocation()));
        return response;
    }

    public StandardClosureListResponseDTO getStandardClosureList(StandardClosureListRequestDTO request) throws Exception {
        StandardClosureListResponseDTO response = new StandardClosureListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        response.setClosureRecordList(standardClosureDAO.getStandardClosureList(businessUnits, request.getrStatus(), request.getShortDesc()));
        return response;
    }

    public StandardClosureUpdateResponseDTO updateSaveStandardClosure(StandardClosureUpdateRequestDTO request) throws Exception {
        StandardClosureUpdateResponseDTO response = new StandardClosureUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GStandardClosure standardClosure = standardClosureDAO.getStandardClosure(businessUnits, request.getClosureRecord().getShortDesc());
        if (standardClosure != null && request.isIsNew() == true) {
            response.setMessage("DUPLICATE_STANDARD_CLOSURE_DESCRIPTION");
        } else {
            if (request.isTextUpdated() == true) {
                request.getClosureRecord().setStandCloseMtsn(memoService.saveMemoHtml("NC", request.getClosureRecord().getBusinessUnit(), request.getMemoText(), request.getClosureRecord().getStandCloseMtsn()));
            }
            request.getClosureRecord().setLoginid(userInfo.getLoginId());
            request.getClosureRecord().setNdate(dateUtils.getCurrentDBDate());
            Long uniquesn = standardClosureDAO.updateSaveStandardClosure(request.getClosureRecord(), request.isIsNew());
            response.setClosureRecord(standardClosureDAO.getStandardClosure(request.getClosureRecord().getBusinessUnit(), uniquesn));
        }
        return response;
    }

    public StandardDispositionListResponseDTO getStandardDispositionList(StandardDispositionListRequestDTO request) throws Exception {
        StandardDispositionListResponseDTO response = new StandardDispositionListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        response.setDispositionRecordList(standardDispDAO.getStandardDispositionList(businessUnits, request.getrStatus(), request.getShortDesc()));
        return response;
    }

    public StandardDispositionUpdateResponseDTO updateSaveStandardDisposition(StandardDispositionUpdateRequestDTO request) throws Exception {
        StandardDispositionUpdateResponseDTO response = new StandardDispositionUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GStandardDisp standardDisp = standardDispDAO.getStandardDisposition(businessUnits, request.getDispositionRecord().getShortDesc());
        if (standardDisp != null && request.isIsNew() == true) {
            response.setMessage("DUPLICATE_STANDARD_DISPOSITION_DESCRIPTION");
        } else {
            if (request.isTextUpdated() == true) {
                request.getDispositionRecord().setStandDispMtsn(memoService.saveMemoHtml("NC", request.getDispositionRecord().getBusinessUnit(), request.getMemoText(), request.getDispositionRecord().getStandDispMtsn()));
            }
            request.getDispositionRecord().setLoginid(userInfo.getLoginId());
            request.getDispositionRecord().setNdate(dateUtils.getCurrentDBDate());
            Long uniquesn = standardDispDAO.updateSaveStandardDisposition(request.getDispositionRecord(), request.isIsNew());
            response.setDispositionRecord(standardDispDAO.getStandardDisposition(request.getDispositionRecord().getBusinessUnit(), uniquesn));
        }
        return response;
    }

    public TaskCodeListResponseDTO getTaskCodeList(TaskCodeListRequestDTO request) throws Exception {
        TaskCodeListResponseDTO response = new TaskCodeListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        response.setTaskRecordList(nonconformanceTaskDAO.getTaskCodeList(businessUnits, request.getrStatus(), request.getTaskCode(), request.getTaskDesc(), request.getSkillLevel()));
        return response;
    }

    public TaskCodeUpdateResponseDTO updateSaveTaskCode(TaskCodeUpdateRequestDTO request) throws Exception {
        TaskCodeUpdateResponseDTO response = new TaskCodeUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        NcTaskCode taskCode = nonconformanceTaskDAO.getTaskCode(businessUnits, request.getTaskRecord().getTaskCode());
        if (taskCode != null && request.isIsNew() == true) {
            response.setMessage("DUPLICATE_TASK_CODE");
        } else {
            boolean canSave = true;
            if (!isNullorEmpty(request.getTaskRecord().getSkillLevel())) {
                GInspSkillLevel skill = gInspSkillLevelDAO.checkSkillLevel(request.getTaskRecord().getSkillLevel(), businessUnits);
                if (skill == null) {
                    canSave = false;
                    response.setMessage("ENTER_VALID_SKILL_LEVEL");
                }
            }
            if (canSave == true) {
                if (request.isTextUpdated() == true) {
                    request.getTaskRecord().setTaskPlanMtsn(memoService.saveMemoHtml("NC", request.getTaskRecord().getBusinessUnit(), request.getMemoText(), request.getTaskRecord().getTaskPlanMtsn()));
                }
                nonconformanceTaskDAO.updateSaveTaskCode(request.getTaskRecord(), request.isIsNew());
                response.setTaskRecord(nonconformanceTaskDAO.getTaskCode(businessUnits, request.getTaskRecord().getTaskCode()));
            }
        }
        return response;
    }

    public ComplaintCodeListResponseDTO getComplaintCodeList(ComplaintCodeListRequestDTO request) {
        ComplaintCodeListResponseDTO response = new ComplaintCodeListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        response.setComplaintRecordList(gComplaintCodeDAO.getComplaintCodes(request.getComplaintCode(), request.getComplaintDesc(), request.getrStatus(), businessUnits));
        return response;
    }

    public ComplaintCodeUpdateResponseDTO updateSaveComplaintCode(ComplaintCodeUpdateRequestDTO request) throws Exception {
        ComplaintCodeUpdateResponseDTO response = new ComplaintCodeUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GComplaintCode complaintCode = gComplaintCodeDAO.getComplaintCode(request.getComplaintRecord().getComplaintCode(), businessUnits);
        if (complaintCode != null && request.isIsNew() == true) {
            response.setMessage("DUPLICATE_COMPLAINT_CODE");
        } else {
            gComplaintCodeDAO.updateSaveComplaintCode(request.getComplaintRecord(), request.isIsNew());
            response.setComplaintRecord(gComplaintCodeDAO.getComplaintCode(request.getComplaintRecord().getComplaintCode(), businessUnits));
        }

        return response;
    }

    public WorkCenterUpdateResponseDTO updateSaveWorkCenter(WorkCenterUpdateRequestDTO request) throws Exception {
        WorkCenterUpdateResponseDTO response = new WorkCenterUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GWorkCenter workCenter = workCenterDAO.getWorkCenterRecord(request.getWorkRecord().getWorkCenter(), businessUnits);
        if (workCenter != null && request.isIsNew() == true) {
            response.setMessage("DUPLICATE_WORK_CENTER");
        } else {
            workCenterDAO.updateSaveWorkCenter(request.getWorkRecord(), request.isIsNew());
            response.setWorkRecord(workCenterDAO.getWorkCenterRecord(request.getWorkRecord().getWorkCenter(), businessUnits));
        }
        return response;
    }

    public WorkOrderTypeListResponseDTO getWorkOrderTypeList(WorkOrderTypeListRequestDTO request) {
        WorkOrderTypeListResponseDTO response = new WorkOrderTypeListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        response.setWorkRecordList(workOrderDAO.getWorkOrderTypeList(request.getWorkOrderType(), request.getWorkOrderTypeDesc(), request.getAutoAssignSerialNumbers(), request.getSuppressAutoCreateTc(), request.getrStatus(), request.getUpdateUidOnReassign(), businessUnits));
        return response;
    }

    public WorkOrderTypeUpdateResponseDTO updateSaveWorkOrderType(WorkOrderTypeUpdateRequestDTO request) throws Exception {
        WorkOrderTypeUpdateResponseDTO response = new WorkOrderTypeUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GWorkOrderType workOrderType = workOrderDAO.getWorkOrderType(request.getWorkRecord().getWorkOrderType(), businessUnits);
        if (workOrderType != null && request.isIsNew() == true) {
            response.setMessage("DUPLICATE_WORK_ORDER_TYPE");
        } else {
            workOrderDAO.updateSaveWorkOrderType(request.getWorkRecord(), request.isIsNew());
            response.setWorkRecord(workOrderDAO.getWorkOrderType(request.getWorkRecord().getWorkOrderType(), businessUnits));
        }
        return response;
    }

    public FactoryCodeUpdateResponseDTO updateSaveFactoryCode(FactoryCodeUpdateRequestDTO request) throws Exception {
        FactoryCodeUpdateResponseDTO response = new FactoryCodeUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GFactoryCode factoryCode = factoryDAO.getFactory(request.getFactoryRecord().getFactoryCode(), businessUnits);
        if (factoryCode != null && request.isIsNew() == true) {
            response.setMessage("DUPLICATE_FACTORY_CODE");
        } else {
            factoryDAO.updateSaveFactoryCode(request.getFactoryRecord(), request.isIsNew());
            response.setFactoryRecord(factoryDAO.getFactory(request.getFactoryRecord().getFactoryCode(), businessUnits));
        }
        return response;
    }

    public CommCodeUpdateResponseDTO updateSaveCommodityCode(CommCodeUpdateRequestDTO request) throws Exception {
        CommCodeUpdateResponseDTO response = new CommCodeUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GCommCode commCode = gCommCodeDAO.getCommodityCode(request.getCommRecord().getCommRefNum(), businessUnits);
        if (commCode != null && request.isIsNew() == true) {
            response.setMessage("DUPLICATE_COMM_CODE");
        } else {
            gCommCodeDAO.updateSaveCommodityCode(request.getCommRecord(), request.isIsNew());
            response.setCommRecord(gCommCodeDAO.getCommodityCode(request.getCommRecord().getCommRefNum(), businessUnits));
        }
        return response;
    }

    public PartGroupUpdateResponseDTO updateSavePartGroup(PartGroupUpdateRequestDTO request) throws Exception {
        PartGroupUpdateResponseDTO response = new PartGroupUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GPartGroup partGroup = gPartGroupDAO.getPartGroup(request.getPartGroupRecord().getPartGroup(), businessUnits);
        if (partGroup != null && request.isIsNew() == true) {
            response.setMessage("DUPLICATE_PART_GROUP");
        } else {
            GPartGroup updatedGPartGroup;
            if (partGroup != null) {
                updatedGPartGroup = partGroup;
            } else {
                updatedGPartGroup = new GPartGroup();
                updatedGPartGroup.setGPartGroupPk(request.getPartGroupRecord().getGPartGroupPk());
                updatedGPartGroup.setPartGroup(request.getPartGroupRecord().getPartGroup());
            }
            updatedGPartGroup.setPartGroupDesc(request.getPartGroupRecord().getPartGroupDesc());
            updatedGPartGroup.setRStatus(request.getPartGroupRecord().getRStatus());
            updatedGPartGroup.setBusinessUnit(request.getPartGroupRecord().getBusinessUnit());
            gPartGroupDAO.updateSaveGPartGroup(updatedGPartGroup, request.isIsNew());
            response.setPartGroup(gPartGroupDAO.getPartGroupAsDTO(request.getPartGroupRecord().getPartGroup(), businessUnits));
        }
        return response;
    }

    public CommCodeLoginIdRelationUpdateResponseDTO updateSaveCommodityCodeLoginIdRelation(@RequestBody CommCodeLoginIdRelationUpdateRequestDTO request) throws Exception {
        CommCodeLoginIdRelationUpdateResponseDTO response = new CommCodeLoginIdRelationUpdateResponseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        GCommCodeToLoginRel relation = null;
        if(request.isIsUpdate()) {
            relation = gCommCodeDAO.getGCommCodeToLoginRel(request.getGCommCodeToLoginRelPk());
        } else {
            relation = gCommCodeDAO.getGCommCodeToLoginRel(request.getCommRefNum(), request.getLoginId(), businessUnits);
        }
        if (relation != null && request.isIsNew() == true) {
            response.setMessage("DUPLICATE_LOGIN_ID_RELATION");
        } else if (request.isIsDelete()) {
            if (relation != null) {
                gCommCodeDAO.deleteGCommCodeToLoginRel(relation);
            }
            response.setRelation(null);
        } else {
            if (relation == null) {
                relation = new GCommCodeToLoginRel();
            }
            relation.setCommRefNum(request.getCommRefNum());
            relation.setLoginid(request.getLoginId());
            relation.setBusinessUnit(request.getBusinessUnit());
            gCommCodeDAO.updateSaveGCommCodeToLoginRel(relation, request.isIsNew());
            response.setRelation(gCommCodeDAO.getCommodityCodeLoginIdRelation(request.getCommRefNum(), request.getLoginId(), businessUnits));
        }
        return response;
    }

    public CommCodeClauseCodeRelationListResponseDTO listCommCodeClauseCodeRelations(CommCodeClauseCodeRelationListRequestDTO request) throws Exception {
        CommCodeClauseCodeRelationListResponseDTO response = new CommCodeClauseCodeRelationListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        response.setRelationList(gCommCodeDAO.listCommCodeClauseCodeRelations(request.getCommRefNum(), businessUnits));
        return response;
    }

    public PartGroupClauseCodeRelationListResponseDTO listPartGroupClauseCodeRelations(PartGroupClauseCodeRelationListRequestDTO request) throws Exception {
        PartGroupClauseCodeRelationListResponseDTO response = new PartGroupClauseCodeRelationListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        response.setRelationList(gPartGroupDAO.listPartGroupClauseCodeRelations(request.getPartGroup(), businessUnits));
        return response;
    }

    public CommCodeClauseCodeRelationUpdateResponseDTO updateSaveCommodityCodeClauseCodeRelation(@RequestBody CommCodeClauseCodeRelationUpdateRequestDTO request) throws Exception {
        CommCodeClauseCodeRelationUpdateResponseDTO response = new CommCodeClauseCodeRelationUpdateResponseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        GCommCodeToClauseRel relation = null;
        if(request.isIsUpdate()) {
            relation = gCommCodeDAO.getGCommCodeToClauseRel(request.getGCommCodeToClauseRelPk());
        } else {
            relation = gCommCodeDAO.getGCommCodeToClauseRel(request.getCommRefNum(), request.getClauseCode(), businessUnits);
        }
        if (relation != null && request.isIsNew() == true) {
            response.setMessage("DUPLICATE_CLAUSE_CODE_RELATION");
        } else if (request.isIsDelete()) {
            if (relation != null) {
                gCommCodeDAO.deleteGCommCodeToClauseRel(relation);
            }
        } else {
            if (relation == null) {
                relation = new GCommCodeToClauseRel();
            }
            relation.setCommRefNum(request.getCommRefNum());
            relation.setClauseCode(request.getClauseCode());
            relation.setBusinessUnit(request.getBusinessUnit());
            relation.setOrigBusinessUnit(request.getOrigBusinessUnit());
            gCommCodeDAO.updateSaveGCommCodeToClauseRel(relation, request.isIsNew());
            response.setRelation(gCommCodeDAO.getCommCodeClauseCodeRelation(request.getCommRefNum(), request.getClauseCode(), businessUnits));
        }
        return response;
    }

    public PartGroupClauseCodeRelationUpdateResponseDTO updateSavePartGroupClauseCodeRelation(@RequestBody PartGroupClauseCodeRelationUpdateRequestDTO request) throws Exception {
        PartGroupClauseCodeRelationUpdateResponseDTO response = new PartGroupClauseCodeRelationUpdateResponseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        GPartGroupToClauseRel relation = gPartGroupDAO.getGPartGroupToClauseRel(request.getPartGroup(), request.getClauseCode(), businessUnits);
        if (relation != null && request.isIsNew() == true) {
            response.setMessage("DUPLICATE_CLAUSE_CODE_RELATION");
        } else if (request.isIsDelete()) {
            if (relation != null) {
                gPartGroupDAO.deleteGPartGroupToClauseRel(relation);
            }
        } else {
            if (relation == null) {
                relation = new GPartGroupToClauseRel();
            }
            relation.setPartGroup(request.getPartGroup());
            relation.setClauseCode(request.getClauseCode());
            relation.setBusinessUnit(request.getBusinessUnit());
            relation.setOrigBusinessUnit(request.getOrigBusinessUnit());
            gPartGroupDAO.updateSaveGPartGroupToClauseRel(relation, request.isIsNew());
        }
        return response;
    }

    public CommCodeListResponseDTO listCommodityCodes(ListCommCodeRequestDTO req) {
        CommCodeListResponseDTO response = new CommCodeListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GCommCode> commodityCodes = gCommCodeDAO.listCommodityCodes(req, businessUnits);
        response.setCommCodeList(commodityCodes);
        return response;
    }

    public ClauseCodeListResponseDTO listClauseCodes(ClauseCodeListRequestDTO req) {
        ClauseCodeListResponseDTO response = new ClauseCodeListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GClauseCode> clauseCodes = gClauseCodeDAO.listClauseCodes(businessUnits, req);
        response.setClauseCodeList(clauseCodes);
        return response;
    }
    
    public ClauseCodeUpdateResponseDTO updateSaveClauseCode(ClauseCodeUpdateRequestDTO request) throws Exception {
        ClauseCodeUpdateResponseDTO response = new ClauseCodeUpdateResponseDTO();
        if(!isNullorEmpty(request.getClauseCode().getClauseCode()) && !request.getClauseCode().getClauseCode().trim().isEmpty()) {
            List<String> businessUnits = new ArrayList<>();
            businessUnits.add(request.getBusinessUnit());
            ClauseCodeListRequestDTO listRequest = new ClauseCodeListRequestDTO();
            listRequest.setBusinessUnit(request.getClauseCode().getBusinessUnit());
            listRequest.setClauseCode(request.getClauseCode().getClauseCode());
            List<GClauseCode> clauseCodes = gClauseCodeDAO.listClauseCodes(businessUnits, listRequest);
            if (!clauseCodes.isEmpty() && request.isIsNew()) {
                response.setMessage("DUPLICATE_CLAUSE_CODE");
            } else {
                if (!clauseCodes.isEmpty() && !request.isIsNew()) {
                    request.getClauseCode().setGClauseCodePk(clauseCodes.get(0).getGClauseCodePk());
                }
                if (request.isTextUpdated()) {
                    request.getClauseCode().setClauseMtsn(memoService.saveMemoHtml("RI", request.getClauseCode().getBusinessUnit(), request.getMemoText(), request.getClauseCode().getClauseMtsn()));
                }
                gClauseCodeDAO.updateSaveClauseCode(request.getClauseCode(), request.isIsNew());
                listRequest = new ClauseCodeListRequestDTO();
                listRequest.setBusinessUnit(request.getClauseCode().getBusinessUnit());
                listRequest.setClauseCode(request.getClauseCode().getClauseCode());
                clauseCodes = gClauseCodeDAO.listClauseCodes(businessUnits, listRequest);
                if (!clauseCodes.isEmpty()) {
                    response.setClauseCode(clauseCodes.get(0));
                }
            }
        } else {
            response.setMessage("MISSING_CLAUSE_CODE");
        }
        return response;
    }

    
    public BaseDTO deleteOrReactivateClauseCode(ClauseCodeDeleteOrReactivateRequestDTO request) {
        return gClauseCodeDAO.deleteOrReactivateClauseCode(request);
    }
    
    public ActionCodeListResponseDTO listActionCodes(ActionCodeListRequestDTO req) {
        ActionCodeListResponseDTO response = new ActionCodeListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GActionCodes> actionCodes = gActionCodeDAO.listActionCodes(businessUnits, req);
        response.setActionCodeList(actionCodes);
        return response;
    }
    
    public ActionCodeUpdateResponseDTO updateSaveActionCode(ActionCodeUpdateRequestDTO request) throws Exception {
        ActionCodeUpdateResponseDTO response = new ActionCodeUpdateResponseDTO();
        if(!isNullorEmpty(request.getActionCode().getActionCode()) && !request.getActionCode().getActionCode().trim().isEmpty()) {
            List<String> businessUnits = new ArrayList<>();
            businessUnits.add(request.getBusinessUnit());
            ActionCodeListRequestDTO listRequest = new ActionCodeListRequestDTO();
            listRequest.setBusinessUnit(request.getActionCode().getBusinessUnit());
            listRequest.setActionCode(request.getActionCode().getActionCode());
            List<GActionCodes> clauseCodes = gActionCodeDAO.listActionCodes(businessUnits, listRequest);
            if (!clauseCodes.isEmpty() && request.isIsNew()) {
                response.setMessage("DUPLICATE_ACTION_CODE");
            } else {
                if (!clauseCodes.isEmpty() && !request.isIsNew()) {
                    request.getActionCode().setGActionCodesPk(clauseCodes.get(0).getGActionCodesPk());
                }
                gActionCodeDAO.updateSaveActionCode(request.getActionCode(), request.isIsNew());
                listRequest = new ActionCodeListRequestDTO();
                listRequest.setBusinessUnit(request.getActionCode().getBusinessUnit());
                listRequest.setActionCode(request.getActionCode().getActionCode());
                clauseCodes = gActionCodeDAO.listActionCodes(businessUnits, listRequest);
                if (!clauseCodes.isEmpty()) {
                    response.setActionCode(clauseCodes.get(0));
                }
            }
        } else {
            response.setMessage("MISSING_ACTION_CODE");
        }
        return response;
    }

    
    public BaseDTO deleteOrReactivateActionCode(ActionCodeDeleteOrReactivateRequestDTO request) {
        return gActionCodeDAO.deleteOrReactivateActionCode(request);
    }
    
    public FindingCodeListResponseDTO listFindingCodes(FindingCodeListRequestDTO req) {
        FindingCodeListResponseDTO response = new FindingCodeListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GFindingCodes> findingCodes = gFindingCodeDAO.listFindingCodes(businessUnits, req);
        response.setFindingCodeList(findingCodes);
        return response;
    }
    
    public FindingCodeUpdateResponseDTO updateSaveFindingCode(FindingCodeUpdateRequestDTO request) throws Exception {
        FindingCodeUpdateResponseDTO response = new FindingCodeUpdateResponseDTO();
        if(!isNullorEmpty(request.getFindingCode().getFindingCode()) && !request.getFindingCode().getFindingCode().trim().isEmpty()) {
            List<String> businessUnits = new ArrayList<>();
            businessUnits.add(request.getBusinessUnit());
            FindingCodeListRequestDTO listRequest = new FindingCodeListRequestDTO();
            listRequest.setBusinessUnit(request.getFindingCode().getBusinessUnit());
            listRequest.setFindingCode(request.getFindingCode().getFindingCode());
            List<GFindingCodes> findingCodes = gFindingCodeDAO.listFindingCodes(businessUnits, listRequest);
            if (!findingCodes.isEmpty() && request.isIsNew()) {
                response.setMessage("DUPLICATE_FINDING_CODE");
            } else {
                if (!findingCodes.isEmpty() && !request.isIsNew()) {
                    request.getFindingCode().setGFindingCodesPk(findingCodes.get(0).getGFindingCodesPk());
                }
                gFindingCodeDAO.updateSaveFindingCode(request.getFindingCode(), request.isIsNew());
                listRequest = new FindingCodeListRequestDTO();
                listRequest.setBusinessUnit(request.getFindingCode().getBusinessUnit());
                listRequest.setFindingCode(request.getFindingCode().getFindingCode());
                findingCodes = gFindingCodeDAO.listFindingCodes(businessUnits, listRequest);
                if (!findingCodes.isEmpty()) {
                    response.setFindingCode(findingCodes.get(0));
                }
            }
        } else {
            response.setMessage("MISSING_FINDING_CODE");
        }
        return response;
    }

    
    public BaseDTO deleteOrReactivateFindingCode(FindingCodeDeleteOrReactivateRequestDTO request) {
        return gFindingCodeDAO.deleteOrReactivateFindingCode(request);
    }
    
    public PartCriticalityListResponseDTO listPartCriticalities(PartCriticalityListRequestDTO req) {
        PartCriticalityListResponseDTO response = new PartCriticalityListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GPartCriticality> findingCodes = partCriticalityDAO.listPartCriticalities(businessUnits, req);
        response.setPartCriticalityList(findingCodes);
        return response;
    }
    
    public PartCriticalityUpdateResponseDTO updateSavePartCriticality(PartCriticalityUpdateRequestDTO request) throws Exception {
        PartCriticalityUpdateResponseDTO response = new PartCriticalityUpdateResponseDTO();
        if(!isNullorEmpty(request.getPartCriticality().getPartCriticalityCode()) && !request.getPartCriticality().getPartCriticalityCode().trim().isEmpty()) {
            List<String> businessUnits = new ArrayList<>();
            businessUnits.add(request.getBusinessUnit());
            PartCriticalityListRequestDTO listRequest = new PartCriticalityListRequestDTO();
            listRequest.setBusinessUnit(request.getPartCriticality().getBusinessUnit());
            listRequest.setPartCriticalityCode(request.getPartCriticality().getPartCriticalityCode());
            List<GPartCriticality> partCriticalities = partCriticalityDAO.listPartCriticalities(businessUnits, listRequest);
            if (!partCriticalities.isEmpty() && request.isIsNew()) {
                response.setMessage("DUPLICATE_PART_CRITICALITY_CODE");
            } else {
                if (!partCriticalities.isEmpty() && !request.isIsNew()) {
                    request.getPartCriticality().setGPartCriticalityPk(partCriticalities.get(0).getGPartCriticalityPk());
                }
                partCriticalityDAO.updateSavePartCriticality(request.getPartCriticality(), request.isIsNew());
                listRequest = new PartCriticalityListRequestDTO();
                listRequest.setBusinessUnit(request.getPartCriticality().getBusinessUnit());
                listRequest.setPartCriticalityCode(request.getPartCriticality().getPartCriticalityCode());
                partCriticalities = partCriticalityDAO.listPartCriticalities(businessUnits, listRequest);
                if (!partCriticalities.isEmpty()) {
                    response.setPartCriticality(partCriticalities.get(0));
                }
            }
        } else {
            response.setMessage("MISSING_PART_CRITICALITY_CODE");
        }
        return response;
    }

    
    public BaseDTO deleteOrReactivatePartCriticality(PartCriticalityDeleteOrReactivateRequestDTO request) {
        return partCriticalityDAO.deleteOrReactivatePartCriticality(request);
    }
    
    public PartGroupListResponseDTO listPartGroups(PartGroupListRequestDTO req) {
        PartGroupListResponseDTO response = new PartGroupListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<PartGroupDTO> partGroups = gPartGroupDAO.listPartGroups(req, businessUnits);
        response.setPartGroupList(partGroups);
        return response;
    }

    public ProgramCodeListResponseDTO getProgramCodeList(ProgramCodeListRequestDTO request) {
        ProgramCodeListResponseDTO response = new ProgramCodeListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        response.setProgramCodes(programDAO.getProgramCodeList(request.getProgramCode(), request.getProgramDesc(), request.getAppliesToFracas(), request.getUseAutogenTraceInRi(), request.getUseProgramMrbAppr(), request.getrStatus(), businessUnits));
        return response;
    }

    public ProgramCodeUpdateResponseDTO updateSaveProgramCode(ProgramCodeUpdateRequestDTO request) throws Exception {
        ProgramCodeUpdateResponseDTO response = new ProgramCodeUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GProgramCode programCode = programDAO.getProgram(request.getProgramRecord().getProgramCode(), businessUnits);
        if (programCode != null && request.isIsNew() == true) {
            response.setMessage("DUPLICATE_PROGRAM_CODE");
        } else {
            programDAO.updateSaveProgramCode(request.getProgramRecord(), request.isIsNew());
            response.setProgramRecord(programDAO.getProgram(request.getProgramRecord().getProgramCode(), businessUnits));
        }
        return response;
    }

    public CodeMaintenanceDepartmentListResponseDTO getDepartmentList(CodeMaintenanceDepartmentListRequestDTO request) {
        CodeMaintenanceDepartmentListResponseDTO response = new CodeMaintenanceDepartmentListResponseDTO();
        List<String> businessUnitList = null;
        if (request.isIncludeChild()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }

        List<GDepartments> departmentList = departmentDAO.getDepartmentList(businessUnitList, request);
        response.setDepartmentList(departmentList);

        return response;
    }

    public SaveCodeMaintenanceDepartmentListResponseDTO saveOrUpdateDepartmentRecord(SaveCodeMaintenanceDepartmentListRequestDTO request) throws Exception {
        SaveCodeMaintenanceDepartmentListResponseDTO response = new SaveCodeMaintenanceDepartmentListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getDepartmentRecord().getBusinessUnit());
        GDepartments departmentForDeptCode = departmentDAO.getDepartmentByDeptNumber(businessUnits, request.getDepartmentRecord().getDeptNumber());
        if (departmentForDeptCode != null && request.isIsNew() == true) {
            if (departmentForDeptCode.getRStatus().equals("I")) {
                response.setMessage("DUPLICATE_INACTIVE_RECORD_EXIST");
            } else {
                response.setMessage("DUPLICATE_RECORD");
            }
        } else {
            GDepartments departmentRecord = departmentDAO.saveOrUpdateDepartmentRecord(request.getDepartmentRecord(), request.isIsNew());
            if (request.isIsNew()) {
                departmentRecord.setGDepartmentsPk(departmentRecord.getGDepartmentsPk() + 1);
            }
            response.setDepartmentRecord(departmentRecord);
        }
        return response;
    }

    public CodeMaintenanceSubscriptionIdentifierResponseDTO getSubscriptionIdents(CodeMaintenanceSubscriptionIdentifierRequestDTO request) {
        CodeMaintenanceSubscriptionIdentifierResponseDTO response = new CodeMaintenanceSubscriptionIdentifierResponseDTO();
        List<String> businessUnitList = null;
        if (request.isIncludeChild()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }

        List<GSubscriptionIdent> subscriptionIdentifierList = subscriptionDAO.getSubscriptionIdents(request.getSubscriptionIdent(), request.getSubscriptionDesc(), request.getrStatus(), businessUnitList);
        response.setSubscriptionIdentifierList(subscriptionIdentifierList);

        return response;
    }

    public SaveCodeMaintenanceSubscriptionIdentResponseDTO saveOrUpdateSubscriptionIdentRecord(SaveCodeMaintenanceSubscriptionIdentRequestDTO request) throws Exception {
        SaveCodeMaintenanceSubscriptionIdentResponseDTO response = new SaveCodeMaintenanceSubscriptionIdentResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getSubscriptionIdentifierRecord().getBusinessUnit());
        GSubscriptionIdent subscriptionIdentForIdent = subscriptionDAO.getSubscriptionIdentifierBySubscriptionIdent(businessUnits, request.getSubscriptionIdentifierRecord().getSubscriptionIdent());
        if (subscriptionIdentForIdent != null && request.isIsNew() == true) {
            if (subscriptionIdentForIdent.getRStatus().equals("I")) {
                response.setMessage("DUPLICATE_INACTIVE_RECORD_EXIST");
            } else {
                response.setMessage("DUPLICATE_RECORD");
            }
        } else {
            GSubscriptionIdent subscriptionIdentifierRecord = subscriptionDAO.saveOrUpdateSubscriptionIdentRecord(request.getSubscriptionIdentifierRecord(), request.isIsNew());
            if (request.isIsNew()) {
                subscriptionIdentifierRecord.setGSubscriptionIdentPk(subscriptionIdentifierRecord.getGSubscriptionIdentPk() + 1);
            }
            response.setSubscriptionIdentifierRecord(subscriptionIdentifierRecord);
        }
        return response;
    }

    public CodeMaintenanceWorkShiftResponseDTO getWorkShifts(CodeMaintenanceWorkShiftRequestDTO request) {
        CodeMaintenanceWorkShiftResponseDTO response = new CodeMaintenanceWorkShiftResponseDTO();
        List<String> businessUnitList = null;
        if (request.isIncludeChild()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }

        List<TmWorkShift> workShiftList = accessControlDAO.getTmWorkShifts(request.getWorkShift(), request.getWorkShiftDesc(), request.getrStatus(), businessUnitList);
        response.setWorkShiftList(workShiftList);

        return response;
    }

    public SaveCodeMaintenanceWorkShiftResponseDTO saveOrUpdateWorkShiftRecord(SaveCodeMaintenanceWorkShiftRequestDTO request) throws Exception {
        SaveCodeMaintenanceWorkShiftResponseDTO response = new SaveCodeMaintenanceWorkShiftResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getWorkShiftRecord().getBusinessUnit());
        TmWorkShift workShiftForWorkShiftCode = accessControlDAO.getTmWorkShift(request.getWorkShiftRecord().getWorkShift(), businessUnits);
        if (workShiftForWorkShiftCode != null && request.isIsNew() == true) {
            if (workShiftForWorkShiftCode.getRStatus().equals("I")) {
                response.setMessage("DUPLICATE_INACTIVE_RECORD_EXIST");
            } else {
                response.setMessage("DUPLICATE_RECORD");
            }
        } else {
            TmWorkShift workShiftRecord = accessControlDAO.saveOrUpdateWorkShiftRecord(request.getWorkShiftRecord(), request.isIsNew());
            if (request.isIsNew()) {
                workShiftRecord.setTmWorkShiftPk(workShiftRecord.getTmWorkShiftPk() + 1);
            }
            response.setWorkShiftRecord(workShiftRecord);
        }
        return response;
    }

    public TitleOccupationQueryResponseDTO getTitleOccupationQueryResult(TitleOccupationQueryRequestDTO request) {
        TitleOccupationQueryResponseDTO response = new TitleOccupationQueryResponseDTO();

        String personnelTitle = request.getPersonnelTitle();
        String personnelTitleDesc = request.getPersonnelTitleDesc();
        String businessUnit = userInfo.getBusinessUnit();
        List<String> businessUnitList = request.getIncludeChildBU()
                ? businessUnitService.getChildrenOrParentBusinessUnits(businessUnit)
                : businessUnitService.getBusinessUnitList(businessUnit);
        String rStatus = request.getrStatus();

        List<AcPersonnelTitle> personnelTitleList = accessControlDAO
                .getPersonnelTitles(personnelTitle, personnelTitleDesc, rStatus, businessUnitList);

        response.setPersonnelTitleList(personnelTitleList);

        return response;
    }

    public GetPersonnelTitleDTO saveOrUpdateTitleOccupationData(SaveOrUpdateTitleOccupationRequestDTO request) throws Exception {
        GetPersonnelTitleDTO response = new GetPersonnelTitleDTO();
        Long acPersonnelTitlePk = request.getAcPersonnelTitlePk();
        String personnelTitle = request.getPersonnelTitle();
        String personnelTitleDesc = request.getPersonnelTitleDesc();
        String rStatus = request.getrStatus();
        String businessUnit = userInfo.getBusinessUnit();
        if ((!("I").equals(rStatus)) && !request.getReactivate() && acPersonnelTitlePk == 0) {
            AcPersonnelTitle personalTitleRecordFromDb = accessControlDAO.getPersonnelTitleRecord(businessUnit, personnelTitle);
            if (!isNull(personalTitleRecordFromDb)) {
                if (personalTitleRecordFromDb.getRStatus().equals("A")) {
                    response.setMessage("ACTIVE_RECORD_EXIST");
                } else if (personalTitleRecordFromDb.getRStatus().equals("I")) {
                    response.setMessage("INACTIVE_RECORD_EXIST");
                }
                return response;
            }
        }

        AcPersonnelTitle personalTitleRecord = accessControlDAO.saveOrUpdateTitleOccupationData(
                acPersonnelTitlePk, personnelTitle, personnelTitleDesc, rStatus, businessUnit);
        response.setAcPersonnelTitle(personalTitleRecord);
        return response;
    }

    public CountryCodeQueryResponseDTO getCountryCodeQueryResult(CountryCodeQueryRequestDTO request) {
        CountryCodeQueryResponseDTO response = new CountryCodeQueryResponseDTO();
        response.setCountryCodeList(countryCodeDAO.getCountryCodeList(request.getCountryCode(), request.getCountryName(), request.getRStatus()));
        return response;
    }

    public SaveCountryCodeResponseDTO saveOrUpdateCountryCode(SaveCountryCodeRequestDTO request) throws SQLException {
        SaveCountryCodeResponseDTO response = new SaveCountryCodeResponseDTO();
        GCountryCode countryCode = countryCodeDAO.getCountryCode(request.getgCountryCode().getCountryCode());
        if (countryCode != null && request.getgCountryCode().getGCountryCodePk() == 0) {
            if (countryCode.getRStatus().equals("I")) {
                response.setMessage("DUPLICATE_INACTIVE_RECORD_EXIST");
            } else {
                response.setMessage("DUPLICATE_RECORD");
            }
        } else {
            GCountryCode gCountryCodeToSave = request.getgCountryCode();
            if (gCountryCodeToSave != null) {
                gCountryCodeToSave.setDateModified(dateUtils.getCurrentDBDate());
                gCountryCodeToSave.setWhoModified(userInfo.getLoginId());
                response.setSuccess(countryCodeDAO.saveOrUpdateCountryCode(gCountryCodeToSave, gCountryCodeToSave.getGCountryCodePk() == 0));
                response.setgCountryCode(gCountryCodeToSave);
            }
        }
        return response;
    }

    public CustomerMasterQueryResponseDTO getCustomerMasterQueryResult(CustomerMasterQueryRequestDTO request) {
        CustomerMasterQueryResponseDTO response = new CustomerMasterQueryResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());

        List<GCustomer> customerList = customerDAO.getCustomerInfo(request, businessUnitList);
        response.setCustomerMasterQueryList(customerList);

        return response;
    }

    public CustomerSitesResponseDTO getCustomerSites(CustomerSitesRequestDTO request) {
        CustomerSitesResponseDTO response = new CustomerSitesResponseDTO();
        List<CustomerPartNumberRelDTO> res = new ArrayList();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());

        List<GCustomerSites> customerSitesList = customerDAO.getCustomerSites(request.getCustomerNumber(), request.getRStatus(), businessUnitList);
        List<GCustomerParts> customerPartNumRel = customerDAO.getCustomerPartNumRel(request.getCustomerNumber(), request.getBusinessUnit());
        for (GCustomerParts rel : customerPartNumRel) {
            CustomerPartNumberRelDTO obj = new CustomerPartNumberRelDTO();
            PropertyHelper.copyProperties(rel, obj);
            GItemMaster gItemMaster = itemDAO.getGItemMaster(rel.getPartNumber(), rel.getBusinessUnit());
            obj.setPartDesc(gItemMaster.getPartDesc());
            res.add(obj);
        }
        response.setCustomerPartNumberRel(res);
        response.setCustomerSitesData(customerSitesList);

        return response;
    }

    public GetWarehouseListResponseDTO getWarehouseQueryResult(GetWarehouseListRequestDTO request) {
        GetWarehouseListResponseDTO response = new GetWarehouseListResponseDTO();
        List<String> businessUnitList = null;
        if (request.isIncludeChild()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }

        List<GWarehouse> warehouseList = warehouseDAO.getWarehouseList(businessUnitList, request.getWarehouse(), request.getLocation(), request.getCountry(), request.getReqBaanAutomation(), request.getAutoCompleteReceiver(), request.getrStatus());
        response.setWarehouseList(warehouseList);

        return response;
    }

    public SaveWarehouseRecordResponseDTO saveOrUpdateWarehouse(SaveWarehouseRecordRequestDTO request) throws Exception {
        SaveWarehouseRecordResponseDTO response = new SaveWarehouseRecordResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getWarehouseRecord().getBusinessUnit());
        List<GWarehouse> warehouesForWarehouse = warehouseDAO.getWarehouse(request.getWarehouseRecord().getWarehouse(), businessUnits);
        if (warehouesForWarehouse.size() != 0 && request.isIsNew() == true) {
            response.setMessage("DUPLICATE_RECORD");
        } else {
            GWarehouse warehouseRecord = warehouseDAO.saveOrUpdateWarehouseRecord(request.getWarehouseRecord(), request.isIsNew());
            if (request.isIsNew()) {
                // Retrieve the record again to get the correct primary key
                warehouseRecord = warehouseDAO.getWarehouse(request.getWarehouseRecord().getWarehouse(), businessUnits).get(0);
            }
            response.setWarehouseRecord(warehouseRecord);
        }
        return response;
    }

    public GetWarehouseItemRelationListResponseDTO getWarehouseItemRelationDTOs(GetWarehouseItemRelationListRequestDTO request) {
        GetWarehouseItemRelationListResponseDTO response = new GetWarehouseItemRelationListResponseDTO();
        List<WarehouseItemRelationDTO> warehouseItemRelationList = warehouseDAO.getWarehouseItemRelationDTOs(request.getWarehouse(), request.getBusinessUnit());
        response.setWarehouseItemRelationList(warehouseItemRelationList);
        return response;
    }

    public SuccessDTO updateWarehouseItemRelations(UpdateWarehouseItemRelationListRequestDTO request) throws SQLException {
        SuccessDTO response = new SuccessDTO();
        if (request.getWarehouseItemRelationList() != null && request.getWarehouseItemRelationList().size() > 0) {
            response.setSuccess(warehouseDAO.updateWarehouseItemRelations(request.getWarehouseItemRelationList(), userInfo.getLoginId(), dateUtils.getCurrentDBDate()));
        } else {
            response.setSuccess(false);
        }
        return response;
    }

    public CustomerMasterSaveGeneralResponseDTO saveGeneralCustomerData(CustomerMasterSaveGeneralRequestDTO request) {
        CustomerMasterSaveGeneralResponseDTO response = new CustomerMasterSaveGeneralResponseDTO();

        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getgCustomer().getBusinessUnit());
        GCustomer aRecord = customerDAO.getCustomerRecord(request.getgCustomer().getCustomerNumber(), businessUnitList);
        if (isNull(aRecord)) {
            customerDAO.saveGeneralCustomerData(request.getgCustomer());
            GCustomer customerData = customerDAO.getGeneralCustomerData(request.getgCustomer());
            response.setgCustomer(customerData);
        } else {
            response.setMessage("WARRING_DUPLICATE_CUSTOMER_RECORD");
        }
        return response;
    }

    public CustomerMasterSaveAddressResponseDTO saveUpdateCustomerAddress(CustomerMasterSaveAddressRequestDTO request) {
        CustomerMasterSaveAddressResponseDTO response = new CustomerMasterSaveAddressResponseDTO();

        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getgCustomerSites().getBusinessUnit());

        List<GCustomerSites> customerSites = customerDAO.getCustomerSites(request.getgCustomerSites().getCustomerNumber(), request.getgCustomerSites().getRStatus(), businessUnitList);
        long numberOfCustomers;
        if (customerSites.size() > 0) {
            numberOfCustomers = customerSites.size();
        } else {
            numberOfCustomers = 0;
        }
        request.getgCustomerSites().setSiteId(numberOfCustomers + 1);
        customerDAO.saveAddressCustomerData(request.getgCustomerSites());
        List<GCustomerSites> customerSitesList = customerDAO.getCustomerSites(request.getgCustomerSites().getCustomerNumber(), request.getgCustomerSites().getRStatus(), businessUnitList);
        response.setgCustomerSites(customerSitesList);
        return response;
    }

    public CustomerMasterSaveAddressResponseDTO deleteCustomerAddress(CustomerMasterDeleteAddressRequestDTO request) {
        CustomerMasterSaveAddressResponseDTO response = new CustomerMasterSaveAddressResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        customerDAO.deleteCustomerAddress(request.getGCustomerSitesPk());
        List<GCustomerSites> customerSitesList = customerDAO.getCustomerSites(request.getCustomerNumber(), request.getRStatus(), businessUnitList);
        response.setgCustomerSites(customerSitesList);
        return response;
    }

    public CustomerSiteContactResponseDTO getCustomerSiteContactData(CustomerSiteContactRequestDTO request) {
        CustomerSiteContactResponseDTO response = new CustomerSiteContactResponseDTO();
        List<GCustomerSiteContacts> customerContacts = customerDAO.getCustomerSiteContactData(request.getSiteId(), request.getRStatus(), request.getCustomerNumber(), request.getBusinessUnit());
        response.setCustomerSiteContactsData(customerContacts);
        return response;
    }

    public CustomerSiteContactResponseDTO deleteCustomerContact(CustomerMasterDeleteContactRequestDTO request) {
        CustomerSiteContactResponseDTO response = new CustomerSiteContactResponseDTO();
        customerDAO.deleteCustomerContact(request.getGCustomerSiteContactsPk());
        List<GCustomerSiteContacts> customerContacts = customerDAO.getCustomerSiteContactData(request.getSiteId(), request.getRStatus(), request.getCustomerNumber(), request.getBusinessUnit());
        response.setCustomerSiteContactsData(customerContacts);
        return response;
    }

    public CustomerSiteContactResponseDTO saveUpdateCustomerContact(CustomerMasterSaveContactRequestDTO request) {
        CustomerSiteContactResponseDTO response = new CustomerSiteContactResponseDTO();
        List<GCustomerSiteContacts> contacts = customerDAO.getCustomerSiteContactData(request.getgCustomerSiteContacts().getSiteId(), request.getgCustomerSiteContacts().getRStatus(), request.getgCustomerSiteContacts().getCustomerNumber(), request.getgCustomerSiteContacts().getBusinessUnit());
        long numberOfContacts;
        if (contacts.size() > 0) {
            numberOfContacts = contacts.size();
        } else {
            numberOfContacts = 0;
        }
        request.getgCustomerSiteContacts().setContactId(numberOfContacts + 1);
        customerDAO.saveUpdateCustomerContact(request.getgCustomerSiteContacts());
        List<GCustomerSiteContacts> contactsList = customerDAO.getCustomerSiteContactData(request.getgCustomerSiteContacts().getSiteId(), request.getgCustomerSiteContacts().getRStatus(), request.getgCustomerSiteContacts().getCustomerNumber(), request.getgCustomerSiteContacts().getBusinessUnit());
        response.setCustomerSiteContactsData(contactsList);
        return response;
    }

    public CustomerSitesResponseDTO saveUpdateCustomerPartRel(CustomerMasterSavePartNumberRelRequestDTO request) {
        CustomerSitesResponseDTO response = new CustomerSitesResponseDTO();
        List<CustomerPartNumberRelDTO> res = new ArrayList();

        for (CustomerPartNumberRelDTO customerPartNumberRel : request.getgCustomerPartsRel()) {
            GItemMaster gItemMaster = itemDAO.getGItemMaster(customerPartNumberRel.getPartNumber(), customerPartNumberRel.getBusinessUnit());
            if (!isNull(gItemMaster)) {
                if (request.getOldRecordKey() != 0) {
                    customerDAO.deleteCustomerPartRel(request.getOldRecordKey());
                }
                GCustomerParts gCustomerParts = new GCustomerParts();
                PropertyHelper.copyProperties(customerPartNumberRel, gCustomerParts);
                customerDAO.saveUpdateCustomerPartRel(gCustomerParts);

                List<GCustomerParts> customerPartNumRel = customerDAO.getCustomerPartNumRel(request.getgCustomerPartsRel().get(0).getCustomerNumber(), request.getgCustomerPartsRel().get(0).getBusinessUnit());
                for (GCustomerParts rel : customerPartNumRel) {
                    CustomerPartNumberRelDTO obj = new CustomerPartNumberRelDTO();
                    PropertyHelper.copyProperties(rel, obj);
                    obj.setPartDesc(gItemMaster.getPartDesc());
                    res.add(obj);
                }
                response.setCustomerPartNumberRel(res);
            } else {
                response.setMessage("ENTER_VALID_PART_NUMBER");
            }

        }
        return response;
    }

    public CustomerSitesResponseDTO deleteCustomerPartRel(CustomerMasterDeletePartNumberRelRequestDTO request) {
        CustomerSitesResponseDTO response = new CustomerSitesResponseDTO();
        List<CustomerPartNumberRelDTO> res = new ArrayList();
        customerDAO.deleteCustomerPartRel(request.getGCustomerPartsPk());
        List<GCustomerParts> customerPartNumRel = customerDAO.getCustomerPartNumRel(request.getCustomerNumber(), request.getBusinessUnit());
        for (GCustomerParts rel : customerPartNumRel) {
            GItemMaster gItemMaster = itemDAO.getGItemMaster(rel.getPartNumber(), rel.getBusinessUnit());
            CustomerPartNumberRelDTO obj = new CustomerPartNumberRelDTO();
            PropertyHelper.copyProperties(rel, obj);
            obj.setPartDesc(gItemMaster.getPartDesc());
            res.add(obj);
        }
        response.setCustomerPartNumberRel(res);

        return response;
    }

    public InactiveOrActiveCustomerResponseDTO inactivateOrActiveCustomer(CustomerMasterInactivateCustomerRequestDTO request) {
        InactiveOrActiveCustomerResponseDTO response = new InactiveOrActiveCustomerResponseDTO();
        List<String> buList = new ArrayList();
        String bu = request.getBusinessUnit();
        buList.add(bu);
        GCustomer gCustomer = customerDAO.getCustomerRecord(request.getCustomerNumber(), buList);
        gCustomer.setRStatus(request.getCustomerNumber());
        customerDAO.saveUpdateCustomerData(gCustomer);
        return response;
    }

    public CommCodeLoginIdRelationListResponseDTO listCommodityCodeLoginIdRelations(CommCodeLoginIdRelationListRequestDTO req) throws Exception {
        CommCodeLoginIdRelationListResponseDTO commCodeLoginIdRelations = new CommCodeLoginIdRelationListResponseDTO();
        commCodeLoginIdRelations.setRelationList(
                gCommCodeDAO.getCommodityCodeToLoginIdRelationRecords(
                        req.getCommRefNum(),
                        businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit())));
        return commCodeLoginIdRelations;

    }

    public LocationCodeListResponseDTO getLocationCodeList(LocationCodeListRequestDTO req) {
        LocationCodeListResponseDTO response = new LocationCodeListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        response.setLocCodeList(gLocationCodeDAO.getLocationList(req.getLocateCode(), req.getLocateCodeDesc(), req.getPrimaryLocationContact(), req.getSecondaryLocationContact(), req.getAlternateLocationContact(), req.getrStatus(), businessUnits));
        return response;
    }

    public SaveLocationCodeResponseDTO saveOrUpdateLocationCode(SaveLocationCodeRequestDTO req) throws Exception {
        SaveLocationCodeResponseDTO response = new SaveLocationCodeResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        GLocationCodes locationCode = gLocationCodeDAO.getLocationCode(req.getLocCode().getLocateCode(), businessUnits);
        if (locationCode != null && req.isIsNew()) {
            response.setMessage("DUPLICATE_LOCATION_CODE");
        } else {
            gLocationCodeDAO.updateSaveLocationCode(req.getLocCode(), req.isIsNew());
            response.setLocCode(gLocationCodeDAO.getLocationCode(req.getLocCode().getLocateCode(), businessUnits));
        }
        return response;
    }

    public LocCodeBinRelResponseDTO locCodeBinRelUpdate(LocCodeBinRelSaveRequestDTO request) throws Exception {
        LocCodeBinRelResponseDTO response = new LocCodeBinRelResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        for (int i = 0; i < request.getLocToBinLocRel().size(); i++) {
            if (!request.isIsDeleting()) {
                GBinLocationCodes binCode = gBinLocationCodesDAO.getBinLocationCode(request.getLocToBinLocRel().get(i).getBinLocationCode(), businessUnits);
                if (!isNull(binCode)) {
                    request.getLocToBinLocRel().get(i).setOrigBusinessUnit(binCode.getBusinessUnit());
                    gLocationCodeDAO.saveOrUpdate(request.getLocToBinLocRel().get(i));
                } else {
                    response.setMessage("ENTER_VALID_BIN_LOCATION");
                }
            } else {
                gLocationCodeDAO.deleteObject(request.getLocToBinLocRel().get(i));
            }
            if (isNullorEmpty(response.getMessage())) {
                LocCodeBinRelListRequestDTO listRequest = new LocCodeBinRelListRequestDTO();
                listRequest.setLocationCode(request.getLocationCode().getLocateCode());
                listRequest.setOrgBu(request.getLocationCode().getBusinessUnit());
                listRequest.setBusinessUnit(request.getBusinessUnit());
                response = this.locCodeBinRelList(listRequest);
            }
        }
        return response;
    }

    public LocCodeBinRelResponseDTO locCodeBinRelList(LocCodeBinRelListRequestDTO request) {
        LocCodeBinRelResponseDTO response = new LocCodeBinRelResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<GLocToBinLocRel> relation = gLocationCodeDAO.getLocationCodeToBinRel(request.getLocationCode(), request.getBusinessUnit());
        for (GLocToBinLocRel temp : relation) {
            LocCodeBinRelDTO record = new LocCodeBinRelDTO();
            PropertyHelper.copyProperties(temp, record);
            GBinLocationCodes binCode = gBinLocationCodesDAO.getBinLocationCode(temp.getBinLocationCode(), businessUnits);
            record.setDescription(binCode.getBinLocationCodeDesc());
            response.addLocToBinLocRel(record);
        }
        return response;
    }

    public AssetStatusResponseDTO getAssetStatusQueryScreen(AssetStatusRequestDTO req) {
        AssetStatusResponseDTO response = new AssetStatusResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtStatus> assetStatusQueryScreen = gtStatusDAO.getAssetStatusQueryScreen(businessUnits, req);
        response.setGtAssetStatusQueryScreen(assetStatusQueryScreen);
        return response;
    }

    public AssetStatusResponseDTO saveOrUpdateAssetStatusQueryScreen(AssetStatusRequestDTO req) throws Exception {
        AssetStatusResponseDTO response = new AssetStatusResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        GtStatus gtStatus = gtStatusDAO.getAssetStatus(req.getGtStatusCode(), businessUnits);
        if (gtStatus != null && req.isIsNew()) {
            response.setMessage("DUPLICATE_STATUS_CODE");
        } else {
            gtStatusDAO.saveOrUpdateAssetStatus(req, req.isIsNew());
            response.setAssetStatus(gtStatusDAO.getAssetStatus(req.getGtStatusCode(), businessUnits));
        }
        return response;
    }

    public AssetLimitationResponseDTO getAssetLimitation(AssetLimitationRequestDTO req) {
        AssetLimitationResponseDTO response = new AssetLimitationResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtToolLimitations> assetLimitationList = gtToolLimitationsDAO.getAssetLimitation(businessUnits, req);
        response.setGtToolLimitationsList(assetLimitationList);
        return response;
    }

    public AssetLimitationResponseDTO saveOrUpdateAssetLimitation(AssetLimitationRequestDTO req) throws Exception {
        AssetLimitationResponseDTO response = new AssetLimitationResponseDTO();
        GtToolLimitations gtToolLimitations = null;
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        gtToolLimitations = gtToolLimitationsDAO.getAssetLimitation(req.getToolLimitationCode(), businessUnits);
        if (gtToolLimitations != null && req.isIsNew()) {
            response.setMessage("DUPLICATE_TOOL_LIMITATION_CODE");
        } else {

            if (req.isIsNew()) {
                gtToolLimitations = new GtToolLimitations(0, req.getToolLimitationCode(), req.getToolLimitationDesc(), req.getBusinessUnit(), req.getStatus());
                gtToolLimitationsDAO.saveOrUpdateAssetLimitation(gtToolLimitations, req.isIsNew());
            } else {
                gtToolLimitations.setToolLimitationDesc(req.getToolLimitationDesc());
                gtToolLimitationsDAO.saveOrUpdateAssetLimitation(gtToolLimitations, req.isIsNew());
            }
            response.setGtToolLimitations(gtToolLimitations);
        }
        return response;
    }

    public AssetLimitationResponseDTO deleteAssetLimitation(AssetLimitationRequestDTO req)throws Exception{
        AssetLimitationResponseDTO response = new AssetLimitationResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        GtToolLimitations gtToolLimitations = gtToolLimitationsDAO.getAssetLimitation(req.getToolLimitationCode(), businessUnits);
        if (gtToolLimitations != null) {
             gtToolLimitations.setRStatus(req.getStatus());
             gtToolLimitationsDAO.saveOrUpdateAssetLimitation(gtToolLimitations, req.isIsNew());
        } else {
            // msg
        }
        return response;
    }

    public GtToolCriticalityResponseListDTO getAssetCriticalityCode(GtToolCriticalityRequestDTO req) {
        GtToolCriticalityResponseListDTO response = new GtToolCriticalityResponseListDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtToolCriticality> toolCriticality = gtToolCriticalityDAO.getAssetCriticalityCode(businessUnits, req);
        List<GtToolCriticalityResponseDTO> toolCriticalityList = new ArrayList<GtToolCriticalityResponseDTO>();
        for (GtToolCriticality tc : toolCriticality) {
            GtToolCriticalityResponseDTO gtToolCriticalityResponseDTO = new GtToolCriticalityResponseDTO();
            gtToolCriticalityResponseDTO.setPriority(tc.getPriority());
            gtToolCriticalityResponseDTO.setToolCriticalityCode(tc.getToolCriticalityCode());
            gtToolCriticalityResponseDTO.setToolCriticalityDesc(tc.getToolCriticalityDesc());
            gtToolCriticalityResponseDTO.setIsDefault(tc.getIsDefault());
            gtToolCriticalityResponseDTO.setBusinessUnit(tc.getBusinessUnit());
            toolCriticalityList.add(gtToolCriticalityResponseDTO);
        }
        response.setToolCriticalities(toolCriticalityList);
        return response;
    }

    public GtToolCriticalityResponseDTO saveOrUpdateAssetCriticalityCode(GtToolCriticalityRequestDTO req) throws Exception {
        GtToolCriticalityResponseDTO response = new GtToolCriticalityResponseDTO();
        GtToolCriticality gtToolCriticality = null;
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        gtToolCriticality = gtToolCriticalityDAO.getAssetCriticalityCode(req.getToolCriticalityCode(), businessUnits);
        if (gtToolCriticality != null && req.isIsNew()) {
            response.setMessage("DUPLICATE_TOOL_CRITICALITY_CODE");
        } else {
            if (req.isIsNew()) {
                gtToolCriticality = new GtToolCriticality();
        
                gtToolCriticality.setToolCriticalityCode(req.getToolCriticalityCode());
                gtToolCriticality.setToolCriticalityDesc(req.getToolCriticalityDesc());
                gtToolCriticality.setPriority(req.getPriority());
                gtToolCriticality.setRStatus(req.getStatus());
                gtToolCriticality.setIsDefault(req.getIsDefault());
                gtToolCriticality.setBusinessUnit(req.getBusinessUnit());
                //set    RStatus & businessUnit
                gtToolCriticalityDAO.saveOrUpdateAssetCriticalityCode(gtToolCriticality, req.isIsNew());

            } else {
                gtToolCriticality.setIsDefault(req.getIsDefault());
                gtToolCriticality.setPriority(req.getPriority());
                gtToolCriticality.setToolCriticalityDesc(req.getToolCriticalityDesc());
                gtToolCriticalityDAO.saveOrUpdateAssetCriticalityCode(gtToolCriticality, req.isIsNew());
            }
            response.setPriority(gtToolCriticality.getPriority());
            response.setToolCriticalityCode(gtToolCriticality.getToolCriticalityCode());
            response.setToolCriticalityDesc(gtToolCriticality.getToolCriticalityDesc());
            response.setIsDefault(gtToolCriticality.getIsDefault());
            response.setBusinessUnit(gtToolCriticality.getBusinessUnit());
        }
        return response;
    }

    public GtToolCriticalityResponseDTO deleteAssetCriticalityCode(GtToolCriticalityRequestDTO req) throws Exception {
        GtToolCriticalityResponseDTO response = new GtToolCriticalityResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        GtToolCriticality gtToolCriticality = gtToolCriticalityDAO.getAssetCriticalityCode(req.getToolCriticalityCode(), businessUnits);
        if (gtToolCriticality != null) {
            gtToolCriticality.setRStatus(req.getStatus());
            gtToolCriticalityDAO.saveOrUpdateAssetCriticalityCode(gtToolCriticality, req.isIsNew());
           
        }
        return response;
        
    }

    public GtCategoryResponseListDTO getAssetCategory(GtCategoryRequestDTO req) {
        GtCategoryResponseListDTO response = new GtCategoryResponseListDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtCategory> category = gtCategoryDAO.getAssetCategory(businessUnits, req);
        List<GtCategoryResponseDTO> categoryList = new ArrayList<GtCategoryResponseDTO>();
        for (GtCategory tc : category) {
            GtCategoryResponseDTO gtCategoryResponseDTO = new GtCategoryResponseDTO();
            gtCategoryResponseDTO.setCategory(tc.getCategory());
            gtCategoryResponseDTO.setCategoryDesc(tc.getCategoryDesc());
            gtCategoryResponseDTO.setStatus(tc.getRStatus());
            gtCategoryResponseDTO.setBusinessUnit(tc.getBusinessUnit());
            
            categoryList.add(gtCategoryResponseDTO);
        }
        response.setGtCategoryList(categoryList);
        return response;
    }

    public GtCategoryResponseDTO saveOrUpdateAssetCategory(GtCategoryRequestDTO req) throws Exception {
        GtCategoryResponseDTO response = new GtCategoryResponseDTO();
        GtCategory gtCategory = null;
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        gtCategory = gtCategoryDAO.getAssetCategory(req.getCategory(), businessUnits);

        if (gtCategory != null && req.isIsNew()) {
            response.setMessage("DUPLICATE_CATEGORY_CODE");
        } else {
            if (req.isIsNew()) {
               gtCategory = new GtCategory(0, req.getCategory().trim(), req.getCategoryDesc().trim(),
                       req.getStatus().trim(), req.getBusinessUnit().trim());
                gtCategoryDAO.saveOrUpdateAssetCategory(gtCategory, req.isIsNew());
            } else {
                gtCategory.setCategoryDesc(req.getCategoryDesc());
                gtCategoryDAO.saveOrUpdateAssetCategory(gtCategory, req.isIsNew());
            }
            response.setCategory(gtCategory.getCategory());
            response.setCategoryDesc(gtCategory.getCategoryDesc());
        }
        return response;
    }

    public GtCategoryResponseDTO deleteOrReActivateAssetCategory(GtCategoryRequestDTO req) throws Exception {
        GtCategoryResponseDTO response = new GtCategoryResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        GtCategory gtCategory = gtCategoryDAO.getAssetCategory(req.getCategory(), businessUnits);
        if (gtCategory != null) {
            gtCategory.setRStatus(req.getStatus());
            gtCategoryDAO.saveOrUpdateAssetCategory(gtCategory, req.isIsNew());
           // gtCategoryDAO.deleteAssetCategory(gtCategory);
        }
        return response;
    }

    public GtStockRoomResponseListDTO getStockRoom(GtStockRoomRequestDTO req) {
        GtStockRoomResponseListDTO response = new GtStockRoomResponseListDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtStockRoom> stockroom = gtStockRoomDAO.getStockRoom(businessUnits, req);
        List<GtStockRoomResponseDTO> stockroomList = new ArrayList<GtStockRoomResponseDTO>();
        for (GtStockRoom sr : stockroom) {
            GtStockRoomResponseDTO gtStockRoomResponseDTO = new GtStockRoomResponseDTO();
            gtStockRoomResponseDTO.setStockRoom(sr.getStockRoom());
            gtStockRoomResponseDTO.setStockRoomDesc(sr.getStockRoomDesc());
            stockroomList.add(gtStockRoomResponseDTO);
        }
        response.setGtStockRoomList(stockroomList);
        return response;
    }

    public GtStockRoomResponseDTO saveOrUpdateStockRoom(GtStockRoomRequestDTO req) throws Exception {
        GtStockRoomResponseDTO response = new GtStockRoomResponseDTO();
        GtStockRoom gtStockRoom = null;
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        gtStockRoom = gtStockRoomDAO.getStockRoom(req.getStockRoom(), businessUnits);
        if (gtStockRoom != null && req.isIsNew()) {
            response.setMessage("DUPLICATE_STOCK_ROOM_CODE");
        } else {
            if (req.isIsNew()) {
                gtStockRoom = new GtStockRoom(0, req.getStockRoom(), req.getStockRoomDesc(), req.getEmpNumScanOnly(),
                        req.getBusinessUnit(), req.getStatus());
                gtStockRoomDAO.saveOrUpdateStockRoom(gtStockRoom, req.isIsNew());
            } else {
                gtStockRoom.setStockRoomDesc(req.getStockRoomDesc());
                gtStockRoomDAO.saveOrUpdateStockRoom(gtStockRoom, req.isIsNew());
            }
            response.setStockRoom(gtStockRoom.getStockRoom());
            response.setStockRoomDesc(gtStockRoom.getStockRoomDesc());
            response.setEmpNumScanOnly(gtStockRoom.getEmpNumScanOnly());
        }
        return response;
    }

    public GtStockRoomResponseDTO deleteStockRoom(GtStockRoomRequestDTO req)throws Exception {
        GtStockRoomResponseDTO response = new GtStockRoomResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        GtStockRoom gtStockRoom = gtStockRoomDAO.getStockRoom(req.getStockRoom(), businessUnits);
        /*if (gtStockRoom != null) {
            gtStockRoomDAO.deleteStockRoom(gtStockRoom);
        }
        return response;*/
        
        if (gtStockRoom != null) {
            gtStockRoom.setRStatus(req.getStatus());
            gtStockRoomDAO.saveOrUpdateStockRoom(gtStockRoom, req.isIsNew());
           
        }
        return response;
    }

    public GtLocationResponseListDTO getStockRoomLocation(GtLocationRequestDTO req) {
        GtLocationResponseListDTO response = new GtLocationResponseListDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtLocation> location = gtLocationDAO.getStockRoomLocation(businessUnits, req);
        List<GtLocationResponseDTO> stockroomList = new ArrayList<GtLocationResponseDTO>();
        for (GtLocation sr : location) {
            GtLocationResponseDTO gtLocationResponseDTO = new GtLocationResponseDTO();
            gtLocationResponseDTO.setLocation(sr.getLocation());
            gtLocationResponseDTO.setLocationDesc(sr.getLocationDesc());
            gtLocationResponseDTO.setStockRoom(sr.getStockRoom());
            gtLocationResponseDTO.setGtype(sr.getGtype());
            gtLocationResponseDTO.setPrimaryGtLocationContact(sr.getPrimaryGtLocationContact());
            gtLocationResponseDTO.setSecondaryGtLocationContact(sr.getSecondaryGtLocationContact());
            gtLocationResponseDTO.setAlternateGtLocationContact(sr.getAlternateGtLocationContact());
            stockroomList.add(gtLocationResponseDTO);
        }
        response.setGtLocationList(stockroomList);
        return response;
    }

    public GtLocationResponseDTO saveOrUpdateStockRoomLocation(GtLocationRequestDTO req) throws Exception {
        GtLocationResponseDTO response = new GtLocationResponseDTO();
        GtLocation gtLocation = null;
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        gtLocation = gtLocationDAO.getStockRoomLocation(req.getLocation(), businessUnits);
        if (gtLocation != null && req.isIsNew()) {
            response.setMessage("DUPLICATE_STOCK_ROOM_LOCATION_CODE");
        } else {
            if (req.isIsNew()) {
                gtLocation = new GtLocation(0, req.getLocation(), req.getLocationDesc(),
                        req.getStockRoom(), req.getGtype(), /*req.getPrimaryGtLocationContact(), 
                        req.getSecondaryGtLocationContact(), req.getAlternateGtLocationContact(),*/
                        req.getBusinessUnit(), req.getRStatus());
                gtLocationDAO.saveOrUpdateStockRoomLocation(gtLocation, req.isIsNew());
            } else {
                gtLocation.setLocationDesc(req.getLocationDesc());
                gtLocationDAO.saveOrUpdateStockRoomLocation(gtLocation, req.isIsNew());
            }
            response.setLocation(gtLocation.getLocation());
            response.setLocationDesc(gtLocation.getLocationDesc());
            response.setStockRoom(gtLocation.getStockRoom());
            response.setGtype(gtLocation.getGtype());
            response.setPrimaryGtLocationContact(gtLocation.getPrimaryGtLocationContact());
            response.setSecondaryGtLocationContact(gtLocation.getSecondaryGtLocationContact());
            response.setAlternateGtLocationContact(gtLocation.getAlternateGtLocationContact());
        }
        return response;
    }

    public GtLocationResponseDTO deleteStockRoomLocation(GtLocationRequestDTO req) {
        GtLocationResponseDTO response = new GtLocationResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        GtLocation gtLocation = gtLocationDAO.getStockRoomLocation(req.getStockRoom(), businessUnits);
        if (gtLocation != null) {
            gtLocationDAO.deleteStockRoomLocation(gtLocation);
        }
        return response;
    }
     public GtToolClassResponseListDTO getAssetClassification(GtToolClassRequestDTO req) {
        GtToolClassResponseListDTO response = new GtToolClassResponseListDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtToolClass> toolClass = gtToolClassDAO.getAssetClassification(businessUnits, req);
        List<GtToolClassResponseDTO> toolClassList = new ArrayList<GtToolClassResponseDTO>();
        for (GtToolClass tc : toolClass) {
            GtToolClassResponseDTO gtToolClassResponseDTO = new GtToolClassResponseDTO();
            gtToolClassResponseDTO.setToolClass(tc.getToolClass());
            gtToolClassResponseDTO.setToolClassDesc(tc.getToolClassDesc());
            toolClassList.add(gtToolClassResponseDTO);
        }
        response.setGtToolClassList(toolClassList);
        return response;
    }

    public GtToolClassResponseDTO saveOrUpdateAssetClassification(GtToolClassRequestDTO req) throws Exception {
        GtToolClassResponseDTO response = new GtToolClassResponseDTO();
        GtToolClass gtToolClass = null;
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        gtToolClass = gtToolClassDAO.getAssetClassification(req.getToolClass(), businessUnits);
        if (gtToolClass != null && req.isIsNew()) {
            response.setMessage("DUPLICATE_TOOL_CLASSIFICATION_CODE");
        } else {
            if (req.isIsNew()) {
                gtToolClass = new GtToolClass(0, req.getToolClass(), req.getToolClassDesc(),
                        req.getBusinessUnit(), req.getRStatus());
                gtToolClassDAO.saveOrUpdateAssetClassification(gtToolClass, req.isIsNew());
            } else {
                gtToolClass.setToolClassDesc(req.getToolClassDesc());
                gtToolClassDAO.saveOrUpdateAssetClassification(gtToolClass, req.isIsNew());
            }
            response.setToolClass(gtToolClass.getToolClass());
            response.setToolClassDesc(gtToolClass.getToolClassDesc());
        }
        return response;
    }

    public GtToolClassResponseDTO deleteAssetClassification(GtToolClassRequestDTO req)throws Exception{
        GtToolClassResponseDTO response = new GtToolClassResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        GtToolClass gtToolClass = gtToolClassDAO.getAssetClassification(req.getToolClass(), businessUnits);
         if (gtToolClass != null) {
            gtToolClass.setRStatus(req.getRStatus());
           gtToolClassDAO.saveOrUpdateAssetClassification(gtToolClass, req.isIsNew());
        }
        return response;
    }
    
    public GtRepairCdResponseListDTO getRepair(GtRepairCdRequestDTO req) {
         GtRepairCdResponseListDTO response = new GtRepairCdResponseListDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtRepairCd> repair = gtRepairCdDAO.getRepair(businessUnits, req);
        List<GtRepairCdResponseDTO> repairList = new ArrayList<GtRepairCdResponseDTO>();
        for (GtRepairCd tc : repair) {
            GtRepairCdResponseDTO gtRepairCdResponseDTO = new GtRepairCdResponseDTO();
            gtRepairCdResponseDTO.setRepairCode(tc.getRepairCode());
            gtRepairCdResponseDTO.setRepairDesc(tc.getRepairDesc());
            repairList.add(gtRepairCdResponseDTO);
        }
        response.setGtRepairCdList(repairList);
        return response;
    }

    public GtRepairCdResponseDTO saveOrUpdateRepair(GtRepairCdRequestDTO req) throws Exception {
        GtRepairCdResponseDTO response = new GtRepairCdResponseDTO ();
        GtRepairCd gtRepairCd = null;
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        gtRepairCd = gtRepairCdDAO.getRepair(req.getRepairCode(), businessUnits);
        if (gtRepairCd != null && req.isIsNew()) {
            response.setMessage("DUPLICATE_REPAIR_CODE");
        } else {
            if (req.isIsNew()) {
                gtRepairCd = new GtRepairCd(0, req.getRepairCode(), req.getRepairDesc(),
                        req.getBusinessUnit(), req.getStatus());
                gtRepairCdDAO.saveOrUpdateRepair(gtRepairCd, req.isIsNew());
            } else {
                gtRepairCd.setRepairDesc(req.getRepairDesc());
                gtRepairCdDAO.saveOrUpdateRepair(gtRepairCd, req.isIsNew());
            }
            response.setRepairCode(gtRepairCd.getRepairCode());
            response.setRepairDesc(gtRepairCd.getRepairDesc());
        }
        return response;
    }

    public GtRepairCdResponseDTO deleteRepair(GtRepairCdRequestDTO req) throws Exception{
        GtRepairCdResponseDTO response = new GtRepairCdResponseDTO ();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        GtRepairCd gtRepairCd = gtRepairCdDAO.getRepair(req.getRepairCode(), businessUnits);
        if (gtRepairCd != null) {
             gtRepairCd.setRStatus(req.getStatus());
             gtRepairCdDAO.saveOrUpdateRepair(gtRepairCd, req.isIsNew());
        }
        return response;
    }
    
     public GtCommCodeReponseListDTO getProcedureCode(GtCommCodeRequestDTO req) {
         GtCommCodeReponseListDTO response = new GtCommCodeReponseListDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtCommCode> commcode = gtCommCodeDAO.getProcedureCode(businessUnits, req);
        List<GtCommCodeReponseDTO> commcodeList = new ArrayList<GtCommCodeReponseDTO>();
        for (GtCommCode cc : commcode) {
            GtCommCodeReponseDTO gtCommCodeReponseDTO = new GtCommCodeReponseDTO();

            gtCommCodeReponseDTO.setCommRefNum(cc.getCommRefNum());
            gtCommCodeReponseDTO.setCommDesc(cc.getCommDesc());
            gtCommCodeReponseDTO.setAppliesToCalibration(cc.getAppliesToCalibration());
            gtCommCodeReponseDTO.setAppliesToPm(cc.getAppliesToPm());
          commcodeList.add(gtCommCodeReponseDTO);
        }
        response.setGtCommCodeList(commcodeList);
        return response;
    }

    public GtCommCodeReponseDTO saveOrUpdateProcedureCode(GtCommCodeRequestDTO  req) throws Exception {
        GtCommCodeReponseDTO response = new GtCommCodeReponseDTO ();
        GtCommCode gtCommCode = null;
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        gtCommCode = gtCommCodeDAO.getProcedureCode(req.getCommRefNum(), businessUnits);
        if (gtCommCode != null && req.isIsNew()) {
            response.setMessage("DUPLICATE_REPAIR_CODE");
        } else {
            if (req.isIsNew()) {
                gtCommCode = new GtCommCode(0, req.getCommRefNum(), req.getCommDesc(),
                        req.getBusinessUnit(), req.getRStatus(), req.getAppliesToCalibration(),req.getAppliesToPm());
                gtCommCodeDAO.saveOrUpdateProcedureCode(gtCommCode, req.isIsNew());
            } else {
                gtCommCode.setCommDesc(req.getCommDesc());
                gtCommCodeDAO.saveOrUpdateProcedureCode(gtCommCode, req.isIsNew());
            }
            response.setCommRefNum(gtCommCode.getCommRefNum());
            response.setCommDesc(gtCommCode.getCommDesc());
        }
        return response;
    }

    public GtCommCodeReponseDTO deleteProcedureCode(GtCommCodeRequestDTO req) {
        GtCommCodeReponseDTO response = new GtCommCodeReponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        GtCommCode gtCommCode = gtCommCodeDAO.getProcedureCode(req.getCommRefNum(), businessUnits);
        if (gtCommCode != null) {
            gtCommCodeDAO.deleteProcedureCode(gtCommCode);
        }
        return response;
    }
    
     public GtIntervalResponseListDTO getIntervalType(GtIntervalRequestDTO req) {
         GtIntervalResponseListDTO response = new GtIntervalResponseListDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtInterval> interval = gtIntervalDAO.getIntervalType(businessUnits, req);
        List<GtIntervalResponseDTO> intervalList = new ArrayList<GtIntervalResponseDTO>();
        for (GtInterval iv : interval) {
            GtIntervalResponseDTO gtIntervalResponseDTO = new GtIntervalResponseDTO();

            gtIntervalResponseDTO.setIntervalType(iv.getIntervalType());
            gtIntervalResponseDTO.setIntervalDesc(iv.getIntervalDesc());
            gtIntervalResponseDTO.setAlwInterQtyCheckInUpdate(iv.getAlwInterQtyCheckInUpdate());
            gtIntervalResponseDTO.setAlwInterQtyPmUpdate(iv.getAlwInterQtyPmUpdate());
          intervalList.add(gtIntervalResponseDTO);
        }
        response.setGtIntervalList(intervalList);
        return response;
    }

    public GtIntervalResponseDTO saveOrUpdateIntervalType(GtIntervalRequestDTO  req) throws Exception {
        GtIntervalResponseDTO response = new GtIntervalResponseDTO ();
        GtInterval gtInterval = null;
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        gtInterval = gtIntervalDAO.getIntervalType(req.getIntervalType(), businessUnits);
        if (gtInterval != null && req.isIsNew()) {
            response.setMessage("DUPLICATE_REPAIR_CODE");
        } else {
            if (req.isIsNew()) {
                gtInterval = new GtInterval(0, req.getIntervalType(), req.getIntervalDesc(), 
                        req.getAlwInterQtyCheckInUpdate(), req.getAlwInterQtyPmUpdate(), 
                        req.getBusinessUnit(), req.getStatus());
;
                gtIntervalDAO.saveOrUpdateIntervalType(gtInterval, req.isIsNew());
            } else {
                gtInterval.setIntervalDesc(req.getIntervalDesc());
                gtInterval.setAlwInterQtyCheckInUpdate(req.getAlwInterQtyCheckInUpdate());
                gtInterval.setAlwInterQtyPmUpdate(req.getAlwInterQtyPmUpdate());
                gtIntervalDAO.saveOrUpdateIntervalType(gtInterval, req.isIsNew());
            }
            response.setIntervalType(gtInterval.getIntervalType());
            response.setIntervalDesc(gtInterval.getIntervalDesc());
            response.setAlwInterQtyCheckInUpdate(gtInterval.getAlwInterQtyCheckInUpdate());
            response.setAlwInterQtyPmUpdate(gtInterval.getAlwInterQtyPmUpdate());
        }
        return response;
    }

    public GtIntervalResponseDTO deleteIntervalType(GtIntervalRequestDTO req) {
        GtIntervalResponseDTO response = new GtIntervalResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        GtInterval gtInterval = gtIntervalDAO.getIntervalType(req.getIntervalType(), businessUnits);
        if (gtInterval != null) {
            gtIntervalDAO.deleteIntervalType(gtInterval);
        }
        return response;
    }
    
    
     public GtFedSupplyClassResponseListDTO getFederalSupplyClassification(GtFedSupplyClassRequestDTO req) {
         GtFedSupplyClassResponseListDTO response = new GtFedSupplyClassResponseListDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtFedSupplyClass> fedsupplyclass = gtFedSupplyClassDAO.getFederalSupplyClassification(businessUnits, req);
        List<GtFedSupplyClassResponseDTO> fedsupplyclassList = new ArrayList<GtFedSupplyClassResponseDTO>();
        for (GtFedSupplyClass fc : fedsupplyclass) {
            GtFedSupplyClassResponseDTO gtFedSupplyClassResponseDTO = new GtFedSupplyClassResponseDTO();

            gtFedSupplyClassResponseDTO.setFedSupplyClass(fc.getFedSupplyClass());
            gtFedSupplyClassResponseDTO.setFedSupplyClassDesc(fc.getFedSupplyClassDesc());
            
          fedsupplyclassList.add(gtFedSupplyClassResponseDTO);
        }
        response.setGtFedSupplyClassList(fedsupplyclassList);
        return response;
    }

    public GtFedSupplyClassResponseDTO saveOrUpdateFederalSupplyClassification(GtFedSupplyClassRequestDTO  req) throws Exception {
        GtFedSupplyClassResponseDTO response = new GtFedSupplyClassResponseDTO ();
        GtFedSupplyClass gtFedSupplyClass = null;
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        gtFedSupplyClass = gtFedSupplyClassDAO.getFederalSupplyClassification(req.getFedSupplyClass(), businessUnits);
        if (gtFedSupplyClass != null && req.isIsNew()) {
            response.setMessage("DUPLICATE_FED_SUPPLY_CLASS_CODE");
        } else {
            if (req.isIsNew()) {
                gtFedSupplyClass = new GtFedSupplyClass(0, req.getFedSupplyClass(), req.getFedSupplyClassDesc(),req.getBusinessUnit(), req.getStatus());
                gtFedSupplyClassDAO.saveOrUpdateFederalSupplyClassification(gtFedSupplyClass, req.isIsNew());
            } else {
                gtFedSupplyClass.setFedSupplyClassDesc(req.getFedSupplyClassDesc());
                
                gtFedSupplyClassDAO.saveOrUpdateFederalSupplyClassification(gtFedSupplyClass, req.isIsNew());
            }
            response.setFedSupplyClass(gtFedSupplyClass.getFedSupplyClass());
            response.setFedSupplyClassDesc(gtFedSupplyClass.getFedSupplyClassDesc());
            /*response.setBusinessUnit(gtFedSupplyClass.getBusinessUnit());
              response.setRStatus(gtFedSupplyClass.getRStatus());*/
            
        }
        return response;
    }

    public GtFedSupplyClassResponseDTO deleteFederalSupplyClassification(GtFedSupplyClassRequestDTO req)throws Exception{
        GtFedSupplyClassResponseDTO response = new GtFedSupplyClassResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        GtFedSupplyClass gtFedSupplyClass = gtFedSupplyClassDAO.getFederalSupplyClassification(req.getFedSupplyClass(), businessUnits);
        if (gtFedSupplyClass != null) {
            gtFedSupplyClass.setRStatus(req.getStatus());
            gtFedSupplyClassDAO.saveOrUpdateFederalSupplyClassification(gtFedSupplyClass, req.isIsNew());
        }
        return response;
    }
    
    public GtFedSupplyCodeResponseListDTO getFederalSupplyCode(GtFedSupplyCodeRequestDTO req) {
         GtFedSupplyCodeResponseListDTO response = new GtFedSupplyCodeResponseListDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtFedSupplyCode> fedsupplycode = gtFedSupplyCodeDAO.getFederalSupplyCode(businessUnits, req);
        List<GtFedSupplyCodeResponseDTO> fedsupplycodeList = new ArrayList<GtFedSupplyCodeResponseDTO>();
        for (GtFedSupplyCode fcc : fedsupplycode) {
            GtFedSupplyCodeResponseDTO gtFedSupplyCodeResponseDTO = new GtFedSupplyCodeResponseDTO();

            gtFedSupplyCodeResponseDTO.setFedSupplyCode(fcc.getFedSupplyCode());
            gtFedSupplyCodeResponseDTO.setFedSupplyCodeDesc(fcc.getFedSupplyCodeDesc());
            
          fedsupplycodeList.add(gtFedSupplyCodeResponseDTO);
        }
        response.setGtFedSupplyCodeList(fedsupplycodeList);
        return response;
    }

    public GtFedSupplyCodeResponseDTO saveOrUpdateFederalSupplyCode(GtFedSupplyCodeRequestDTO  req) throws Exception {
        GtFedSupplyCodeResponseDTO response = new GtFedSupplyCodeResponseDTO ();
        GtFedSupplyCode gtFedSupplyCode= null;
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        gtFedSupplyCode = gtFedSupplyCodeDAO.getFederalSupplyCode(req.getFedSupplyCode(), businessUnits);
        if (gtFedSupplyCode != null && req.isIsNew()) {
            response.setMessage("DUPLICATE_FED_SUPPLY_CODE");
        } else {
            if (req.isIsNew()) {
                gtFedSupplyCode = new GtFedSupplyCode(0, req.getFedSupplyCode(), req.getFedSupplyCodeDesc(),req.getBusinessUnit(), req.getStatus());
                gtFedSupplyCodeDAO.saveOrUpdateFederalSupplyCode(gtFedSupplyCode, req.isIsNew());
            } else {
                gtFedSupplyCode.setFedSupplyCodeDesc(req.getFedSupplyCodeDesc());
                
                gtFedSupplyCodeDAO.saveOrUpdateFederalSupplyCode(gtFedSupplyCode, req.isIsNew());
            }
            response.setFedSupplyCode(gtFedSupplyCode.getFedSupplyCode());
            response.setFedSupplyCodeDesc(gtFedSupplyCode.getFedSupplyCodeDesc());
            /*response.setBusinessUnit(gtFedSupplyClass.getBusinessUnit());
              response.setRStatus(gtFedSupplyClass.getRStatus());*/
            
        }
        return response;
    }

    public GtFedSupplyCodeResponseDTO deleteFederalSupplyCode(GtFedSupplyCodeRequestDTO req)throws Exception {
        GtFedSupplyCodeResponseDTO response = new GtFedSupplyCodeResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        GtFedSupplyCode gtFedSupplyCode = gtFedSupplyCodeDAO.getFederalSupplyCode(req.getFedSupplyCode(), businessUnits);
        if (gtFedSupplyCode != null) {
            gtFedSupplyCode.setRStatus(req.getStatus());
            gtFedSupplyCodeDAO.saveOrUpdateFederalSupplyCode(gtFedSupplyCode, req.isIsNew());
        }
        return response;
    }
    
    public GtIndustrialSecClassResponseListDTO getIndustrialSecurityClassification(GtIndustrialSecClassRequestDTO req) {
         GtIndustrialSecClassResponseListDTO response = new GtIndustrialSecClassResponseListDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtIndustrialSecClass> industrialsecclass = gtIndustrialSecClassDAO.getIndustrialSecurityClassification(businessUnits, req);
        List<GtIndustrialSecClassResponseDTO> industrialsecclassList = new ArrayList<GtIndustrialSecClassResponseDTO>();
        for (GtIndustrialSecClass isc : industrialsecclass) {
            GtIndustrialSecClassResponseDTO gtIndustrialSecClassResponseDTO = new GtIndustrialSecClassResponseDTO();

            gtIndustrialSecClassResponseDTO.setIndustrialSecClass(isc.getIndustrialSecClass());
            gtIndustrialSecClassResponseDTO.setIndustrialSecClassDesc(isc.getIndustrialSecClassDesc());
            
          industrialsecclassList.add(gtIndustrialSecClassResponseDTO);
        }
        response.setGtIndustrialSecClassList(industrialsecclassList);
        return response;
    }

    public GtIndustrialSecClassResponseDTO saveOrUpdateIndustrialSecurityClassification(GtIndustrialSecClassRequestDTO  req) throws Exception {
        GtIndustrialSecClassResponseDTO response = new GtIndustrialSecClassResponseDTO ();
        GtIndustrialSecClass gtIndustrialSecClass= null;
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        gtIndustrialSecClass = gtIndustrialSecClassDAO.getIndustrialSecurityClassification(req.getIndustrialSecClass(), businessUnits);
        if (gtIndustrialSecClass != null && req.isIsNew()) {
            response.setMessage("DUPLICATE_INDUSTRIAL_SECURITY_CLASS_CODE");
        } else {
            if (req.isIsNew()) {
                gtIndustrialSecClass = new GtIndustrialSecClass(0, req.getIndustrialSecClass(), req.getIndustrialSecClassDesc(),req.getBusinessUnit(), req.getStatus());
                gtIndustrialSecClassDAO.saveOrUpdateIndustrialSecurityClassification(gtIndustrialSecClass, req.isIsNew());
            } else {
                gtIndustrialSecClass.setIndustrialSecClassDesc(req.getIndustrialSecClassDesc());
                
                gtIndustrialSecClassDAO.saveOrUpdateIndustrialSecurityClassification(gtIndustrialSecClass, req.isIsNew());
            }
            response.setIndustrialSecClass(gtIndustrialSecClass.getIndustrialSecClass());
            response.setIndustrialSecClassDesc(gtIndustrialSecClass.getIndustrialSecClassDesc());
            /*response.setBusinessUnit(gtFedSupplyClass.getBusinessUnit());
              response.setRStatus(gtFedSupplyClass.getRStatus());*/
            
        }
        return response;
    }

    public GtIndustrialSecClassResponseDTO deleteIndustrialSecurityClassification(GtIndustrialSecClassRequestDTO req)throws Exception{
        GtIndustrialSecClassResponseDTO response = new GtIndustrialSecClassResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        GtIndustrialSecClass gtIndustrialSecClass = gtIndustrialSecClassDAO.getIndustrialSecurityClassification(req.getIndustrialSecClass(), businessUnits);
        if (gtIndustrialSecClass != null) {
            gtIndustrialSecClass.setRStatus(req.getStatus()); 
            gtIndustrialSecClassDAO.saveOrUpdateIndustrialSecurityClassification(gtIndustrialSecClass, req.isIsNew());

        }
        return response;
    }
    
    public GtCommCritResponseListDTO getCommonCalibration(GtCommCritRequestDTO req) {
         GtCommCritResponseListDTO response = new GtCommCritResponseListDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtCommCrit> commcrit = gtCommCritDAO.getCommonCalibration(businessUnits, req);
        List<GtCommCritResponseDTO> commcritList = new ArrayList<GtCommCritResponseDTO>();
        for (GtCommCrit cc : commcrit) {
            GtCommCritResponseDTO gtCommCritResponseDTO = new GtCommCritResponseDTO();

            gtCommCritResponseDTO.setCritCode(cc.getCritCode());
            gtCommCritResponseDTO.setCritDesc(cc.getCritDesc());
            
          commcritList.add(gtCommCritResponseDTO);
        }
        response.setGtCommCritList(commcritList);
        return response;
    }

    public GtCommCritResponseDTO saveOrUpdateCommonCalibration(GtCommCritRequestDTO  req) throws Exception {
        GtCommCritResponseDTO response = new GtCommCritResponseDTO ();
        GtCommCrit gtCommCrit= null;
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        gtCommCrit = gtCommCritDAO.getCommonCalibration(req.getCritCode(), businessUnits);
        if (gtCommCrit != null && req.isIsNew()) {
            response.setMessage("DUPLICATE_COMM_CRIT_CODE");
        } else {
            if (req.isIsNew()) {
                gtCommCrit = new GtCommCrit(0, req.getCritSn(), req.getCritCode(),req.getCritRev(), req.getCritDesc(), req.getMeasurementReq(), 
                        req.getAlwNumValues(), req.getCritDate(), req.getWhoModified(), req.getSpecMin(), req.getSpecMax(), req.getTarget(), req.getNewArticle(),
                        req.getCalArticle(), req.getInstMtsn(), req.getSkillLevel(),req.getClassification(), req.getAttachmentGrp(), req.getBusinessUnit(),req.getPassFailRequired(),
                        req.getUnits2(), req.getAppliesToPmNewArticle(), req.getAppliesToPmMonthly(), req.getAppliesToPmQuarterly(), req.getAppliesToPmSemiAnnual(), req.getAppliesToPmAnnual(),
                        req.getAttachmentGrpTemplate(), req.getAppliesToPmWeekly(), req.getNegativeTolerance(),req.getBilateralTolerance(), req.getPositiveTolerance(), req.getMeasurementType(),
                        req.getToleranceType(), req.getPreloadQtyType(),req.getNumberRowsPerPiece(), req.getAttachmentGrpViewable(), req.getGdtPrimary(), req.getGdtDescription(), 
                        req.getToolNumbersRequired(), req.getMinimumNumberToolsRequired(), req.getAllowAttributeSpecs(), req.getAppliesToPmUses(), req.getAppliesToPmIntervals());
                gtCommCritDAO.saveOrUpdateCommonCalibration(gtCommCrit, req.isIsNew());
            } else {
                gtCommCrit.setCritDesc(req.getCritDesc());
                gtCommCrit.setClassification(req.getClassification());
                gtCommCrit.setCritCode(req.getCritCode());
                gtCommCrit.setCritRev(req.getCritRev());
                
                gtCommCritDAO.saveOrUpdateCommonCalibration(gtCommCrit, req.isIsNew());
            }
            response.setCritCode(gtCommCrit.getCritCode());
            response.setCritDesc(gtCommCrit.getCritDesc());
            /*response.setBusinessUnit(gtFedSupplyClass.getBusinessUnit());
              response.setRStatus(gtFedSupplyClass.getRStatus());*/
            
        }
        return response;
    }

    public GtCommCritResponseDTO deleteCommonCalibration(GtCommCritRequestDTO req) {
        GtCommCritResponseDTO response = new GtCommCritResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        GtCommCrit gtCommCrit = gtCommCritDAO.getCommonCalibration(req.getCritCode(), businessUnits);
        if (gtCommCrit != null) {
            gtCommCritDAO.deleteCommonCalibration(gtCommCrit);
        }
        return response;
    }
    
    
    public OperationStatusListResponseDTO getOperationStatusList(OperationStatusListRequestDTO req) {
        OperationStatusListResponseDTO response = new OperationStatusListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<String> opStatusList = gOperationStatusDAO.getOperationStatusCodeListForIp(businessUnits, req.getModule());
        if(!isNull(opStatusList)){
            opStatusList.add("");
        }
        response.setStatusCodeList(opStatusList);
        return response;
    }
    
    public ValudateIpTypeResponseDTO validateIpTypeExist(IpTypeBaseRequestDTO request) throws Exception {
        ValudateIpTypeResponseDTO response = new ValudateIpTypeResponseDTO();
        IpType ipTypeRecord =  ipTypeDAO.getIpTypeRecord(request.getTypeCode(), request.getBusinessUnit());
        if(!isNull(ipTypeRecord)){
            response.setMessage("ACTIVE_IP_TYPE_EXISTS");
        }
        else{
            List<IpType> ipTypeListInactive = ipTypeDAO.getIpTypeRecordHistory(request.getTypeCode(), request.getBusinessUnit());
            if(!isNull(ipTypeListInactive) && !ipTypeListInactive.isEmpty()){
                response.setIpTypeRecord(ipTypeListInactive.get(0));
                response.setMessage("INACTIVE_IP_TYPE_EXISTS");
            }
        }
        return response;
    }
        
}
