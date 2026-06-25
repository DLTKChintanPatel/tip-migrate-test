// LINT_TAG F7F782DDD04F89DA3F0D99581CB254DE9C28F11A5E2BB99767FAB7730B6BA63E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.dao.GProcessCodesDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcItemMasterUiConfig;
import com.tiptech.tipqadatamodel.domain.GAltItem;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GItemMasterExt;
import com.tiptech.tipqadatamodel.domain.GItemMasterIntControl;
import com.tiptech.tipqadatamodel.domain.GItemMasterIntControlAudit;
import com.tiptech.tipqadatamodel.domain.GItemMasterRelSegment;
import com.tiptech.tipqadatamodel.domain.GItemMasterRelSegmentAudit;
import com.tiptech.tipqadatamodel.domain.GPnToOperation;
import com.tiptech.tipqadatamodel.domain.GPnToOperationAudit;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.ImCustomData;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.FindPartNumberRequestDTO;
import com.tiptech.tipqadatamodel.dto.GItemMasterPartInfoRequestDTO;
import com.tiptech.tipqadatamodel.dto.GItemMasterPartInfoResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetItemMasterQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetItemMasterQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetItemMasterQueryResponseObject;
import com.tiptech.tipqadatamodel.dto.ItemMasterDTO;
import com.tiptech.tipqadatamodel.dto.PartNumberInfoRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.CreateOrUpdateOpportunityCountRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import com.tiptech.tipqaservices.dto.FindPartNumberResponseDTO;
import com.tiptech.tipqaservices.dto.GetAlternatePartListRequestDTO;
import com.tiptech.tipqaservices.dto.GetAlternatePartListResponseDTO;
import com.tiptech.tipqaservices.dto.GetIntervalControlRequestDTO;
import com.tiptech.tipqaservices.dto.GetIntervalControlResponseDTO;
import com.tiptech.tipqaservices.dto.GetPnToOpeationRelListRequestDTO;
import com.tiptech.tipqaservices.dto.GetPnToOpeationRelListResponseDTO;
import com.tiptech.tipqaservices.dto.GetRelatedSegmentListRequestDTO;
import com.tiptech.tipqaservices.dto.GetRelatedSegmentListResponseDTO;
import com.tiptech.tipqaservices.dto.ItemMasterGetItemRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterResponseDTO;
import com.tiptech.tipqaservices.dto.SaveItemMasterMassUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SaveItemMasterMassUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SaveItemMasterRequestDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateIntervalControlRequestDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateRelatedSegmentRequestDTO;
import com.tiptech.tipqaservices.enums.ValidationType;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.lang.reflect.InvocationTargetException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Service( value = "ItemMasterService" )
@Scope( "singleton" )
public class ItemMasterService {

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private GSetupDAO gSetupDAO;
    
    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private OperationCodeService operationCodeService;
    
    @Autowired
    private GProcessCodesDAO gProcessCodesDAO;
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    private SerialNumberRangeService serialNumberRangeService;
    
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private ValidationService validationService;

    @Autowired
    private ExportLicenseService exportLicenseSvc;

    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    private CustomDataCaptureService customDataCaptureService;

    @Autowired
    private CustomElementDAO customElementDAO;

    final static Logger logger = LogManager.getLogger( ItemMasterService.class );

    @Transactional
    public ItemMasterResponseDTO getItemMaster ( ItemMasterRequestDTO req ) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        
        return getItemMaster(session, req);
    }
    public ItemMasterResponseDTO getItemMaster ( Session session, ItemMasterRequestDTO req ) throws Exception {
        ItemMasterResponseDTO response = new ItemMasterResponseDTO();

        String bu = req.getBusinessUnit();
        if ( StringUtils.isEmpty( bu ) ) {
            bu = userInfo.getBusinessUnit();
        }

        List<String> buList = businessUnitService.getBusinessUnitList( session, req.getBusinessUnit() );

        ItemMasterDTO dto = null;
        GItemMaster item = itemDAO.getItemMaster( req.getPartNumber(), buList, session );
        if(item!=null) {
            dto = new ItemMasterDTO();
            copyProperties(item, dto);
            GItemMasterExt ext = itemDAO.getItemMasterExt( req.getPartNumber(), item.getBusinessUnit(), session );
            if(ext != null) {
                String[] exclude = { "partNumber", "businessUnit", "gItemMasterPk" };
                copyProperties(ext, dto, exclude);
            }
        }
        response.setItemMaster( dto );

        if(dto != null && req.isFetchFlowableCustomElements()) {
            response.setFlowableCustomElements(getFlowableItemMasterCustomElementData(dto.getGItemMasterPk(), dto.getBusinessUnit()));
        }

        return response;
    }

    public List<ImCustomData> getFlowableItemMasterCustomElementData(long gitemMasterPk, String businessUnit) throws Exception {
        List<CustomElementDTO> flowableElements = getFlowableElementsFromItemMasterUiConfig(gitemMasterPk, businessUnit);
        List<Long> flowableElementIds = flowableElements.stream().map(record -> record.getElementId()).collect(Collectors.toList());
        List<ImCustomData> savedFlowableCustomElementData = new ArrayList<>();
        if(!flowableElementIds.isEmpty()) {
             savedFlowableCustomElementData = customElementDAO.getImCustomElementData(gitemMasterPk, "itemMasterPartNumber", flowableElementIds, businessUnit);
        }
        return savedFlowableCustomElementData;
    }

    public List<CustomElementDTO> getFlowableElementsFromItemMasterUiConfig(long gitemMasterPk, String businessUnit) throws Exception {
        List<AcItemMasterUiConfig> itemMasterUiConfigs = securityDAO.getMaxRevisionItemMasterUiConfigForAllSecGroup();
        List<CustomElementDTO> customElements = new ArrayList<>();
        if(itemMasterUiConfigs != null && itemMasterUiConfigs.size() > 0) {
            for(AcItemMasterUiConfig uiConfig : itemMasterUiConfigs) {
                CustomElementGetRequestDTO customElementGetReqDto = new CustomElementGetRequestDTO();
                customElementGetReqDto.setModuleFk(uiConfig.getAcItemMasterUiConfigPk());
                customElementGetReqDto.setModuleRev(uiConfig.getUiConfigRev());
                customElementGetReqDto.setModuleName("IM");
                customElementGetReqDto.setScreenName("itemMasterPartNumber");
                customElementGetReqDto.setBusinessUnit(businessUnit);
                customElementGetReqDto.setModuleSn(gitemMasterPk);
                CustomElementGetResponseDTO customElementResponse = customDataCaptureService.getElementsByCustomRecord(customElementGetReqDto);
                customElements.addAll(customElementResponse.getElements().stream().filter(record -> "T".equals(record.getCanFlowOver())).collect(Collectors.toList()));
            }
        }
        return customElements;
    }

    public String getTraceBySerialNumber ( ItemMasterGetItemRequestDTO request ) throws Exception {
        List<String> businessUnits = businessUnitService.getBusinessUnitList( request.getBusinessUnit() );
        String traceBySerialStatus = "";
        GItemMaster gItemMaster = itemDAO.getItemMaster( request.getPartNum(), businessUnits );

        try {
            traceBySerialStatus = gItemMaster.getTraceBySerialNumber();
        } catch ( Throwable th ) {
            String err = "Bad request parameter passed to getItemMaster(). Parameters = " + request.toString();
            logger.error( th.getMessage() );
            return err;
        }
        return traceBySerialStatus;
    }

    public GItemMasterPartInfoResponseDTO getPartInfo ( GItemMasterPartInfoRequestDTO request ) {

        GItemMasterPartInfoResponseDTO response = itemDAO.getPartInfo( request );

        return response;

    }
    
    public GetItemMasterQueryResponseDTO getItemMasterQueryResult(GetItemMasterQueryRequestDTO request){
        GetItemMasterQueryResponseDTO response = new GetItemMasterQueryResponseDTO();
        List<String> businessUnitList;
        if(request.getQueryLbu()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }

        String loginId = userInfo.getLoginId();
        Map<Long , List<GetItemMasterQueryResponseObject>> resultMap = itemDAO.getItemMasterQueryResultWithPagination(request, businessUnitList, loginId);

        Long totalCount = 0L;
        List<GetItemMasterQueryResponseObject> resultList = new ArrayList<>();
        if(!resultMap.isEmpty()){
            Map.Entry<Long, List<GetItemMasterQueryResponseObject>> entry = resultMap.entrySet().iterator().next();

            totalCount = entry.getKey();
            resultList = entry.getValue();
        }

        response.setItemMasterList(resultList);
        if(request.getRequireTotalCount() != null && request.getRequireTotalCount()) {
            response.setTotalCount(totalCount);
        }

        return response;
    }
    
    public SaveItemMasterRequestDTO createOrUpdateItemMaster(SaveItemMasterRequestDTO req) {
        SaveItemMasterRequestDTO response = new SaveItemMasterRequestDTO();
        ItemMasterDTO request = req.getgItemMaster();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        if(!isNullorEmpty(request.getBusinessUnit())){
            GItemMaster itemMasterRecord = null;
            if(req.isIsUpdating()){
                itemMasterRecord = itemDAO.getItemMaster(request.getPartNumber(), Arrays.asList(request.getBusinessUnit()));
                if(itemMasterRecord == null){
                    response.setMessage("ITEM_MASTER_RECORD_NOT_FOUND");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                }
            }else if(req.isIsCreating()){
                List<GItemMaster> itemMasters = itemDAO.getItemMasterListFromAllCBUByPn(businessUnitList, request.getPartNumber());
                if(!itemMasters.isEmpty()) {
                    String responseMessage = "A_DUPLICATE_PART_NUMBER_RECORD_ALREADY_EXISTS "+  itemMasters.get(0).getRStatus();
                    response.setMessage(responseMessage);
                } else {
                    itemMasterRecord = new GItemMaster();
                }
            }
            if(isNullorEmpty(response.getMessage()) && (itemMasterRecord != null)){

                // Validate Part Group before save
                if (!isNullorEmpty(request.getPartGroup())) {
                    ResultAndMessage validationResult = validationService.validatePartGroup(
                        request.getPartGroup(), businessUnitList, ValidationType.Validation);

                    if (!validationResult.isSuccessful) {
                        response.setMessage("PLEASE_ENTER_A_VALID_PART_GROUP");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                        return response;
                    }
                }

                // Validate Factory Code before save
                if (!isNullorEmpty(request.getFactoryCode())) {
                    ResultAndMessage validationResult = validationService.validateFactory(
                        request.getFactoryCode(), request.getBusinessUnit(), ValidationType.Validation, EnumTypes.MODULE_NAME.IM);

                    if (!validationResult.isSuccessful) {
                        response.setMessage("Please enter a valid Factory Code before continuing");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                        return response;
                    }
                }

                // Validate Commodity Code before save
                if (!isNullorEmpty(request.getCommRefNum())) {
                    ResultAndMessage validationResult = validationService.validateCommodityCode(
                        request.getCommRefNum(), businessUnitList, ValidationType.Validation);

                    if (!validationResult.isSuccessful) {
                        response.setMessage("Please enter a valid Commodity Code before continuing");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                        return response;
                    }
                }

                // Validate Route Code/Route Number before save
                if (!isNullorEmpty(request.getRouteCodeSn()) && (request.getRouteNumber() == null || request.getRouteNumber() <= 0)) {
                    response.setMessage("ROUTE_CODE_MUST_BE_GREATER_THAN_ZERO");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                }

                if (!isNullorEmpty(request.getRouteCodeSn()) && request.getRouteNumber() != null && request.getRouteNumber() > 0) {
                    ResultAndMessage validationResult = validationService.validateRouteCode(
                        request.getRouteCodeSn(), request.getRouteNumber(), businessUnitList, ValidationType.Validation);

                    if (!validationResult.isSuccessful) {
                        response.setMessage("PLEASE_ENTER_A_VALID_ROUTE_CODE_ROUTING_NUMBER_COMBINATION_BEFORE_CONTINUING");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                        return response;
                    }
                }


                if(req.isIsCreating()){
                    if(hasValidSnBasedOnSNpattern(request, response)){
                        // Bug 2690710: prevent self-lockout - block save of Proprietary-Restricted part
                        // if saving user lacks ALLOW_PROPRIETARY_ATTACHMENTS in any active security group.
                        // Mirrors the same gate the Item Master list query applies.
                        if ("T".equalsIgnoreCase(request.getProprietary())
                                && !securityDAO.checkSecurityGroupProprietary(
                                        userInfo.getSecurityGroups(), "T", request.getBusinessUnit())) {
                            response.setMessage("CANNOT_SAVE_PROPRIETARY_RESTRICTED_PART_NO_ACCESS");
                            response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
                            return response;
                        }
                        BeanUtils.copyProperties(request, itemMasterRecord, PropertyHelper.getNullPropertyNames(request));
                        itemMasterRecord.setDateModified(dateUtils.getCurrentUTCDate());
                        itemMasterRecord.setWhoModified(userInfo.getLoginId());
                        GItemMasterExt itemMasterExt = new GItemMasterExt();
                        copyProperties(request, itemMasterExt);
                        itemDAO.saveOrUpdateItemMasterWithAudit(itemMasterRecord, itemMasterExt);
                        updateItemMasterDTO(itemMasterRecord, request);
                    }
                    else{
                        return response;
                    }
                }
                else if(req.isIsUpdating()){
                    if(hasValidSnBasedOnSNpattern(request, response)){
                        // Bug 2690710: prevent self-lockout - block save of Proprietary-Restricted part
                        // if saving user lacks ALLOW_PROPRIETARY_ATTACHMENTS in any active security group.
                        if ("T".equalsIgnoreCase(request.getProprietary())
                                && !securityDAO.checkSecurityGroupProprietary(
                                        userInfo.getSecurityGroups(), "T", request.getBusinessUnit())) {
                            response.setMessage("CANNOT_SAVE_PROPRIETARY_RESTRICTED_PART_NO_ACCESS");
                            response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
                            return response;
                        }
                        // Bug 2707063: capture canonical revision from the DB-loaded record BEFORE BeanUtils
                        // overwrites it with the (potentially stale) client value. Restoring it after the copy
                        // prevents G_ITEM_MASTER_AUDIT duplicate-key errors when the client form holds a
                        // revision behind the master row.
                        long dbRevision = itemMasterRecord.getRevision();
                        BeanUtils.copyProperties(request, itemMasterRecord, PropertyHelper.getNullPropertyNames(request));
                        itemMasterRecord.setRevision(dbRevision);
                        if (isNull(request.getAllowDupLlForQty())) {
                            itemMasterRecord.setAllowDupLlForQty(null);
                        }
                        itemMasterRecord.setDateModified(dateUtils.getCurrentUTCDate());
                        itemMasterRecord.setWhoModified(userInfo.getLoginId());
                        GItemMasterExt itemMasterExt = new GItemMasterExt();
                        copyProperties(request, itemMasterExt);
                        if (itemMasterExt.getShelfLifeCalcDateType() == null) {
                            itemMasterExt.setShelfLifeCalcDateType("I");
                        }
                        if(itemMasterExt.getStorageLifeDays() == null) {
                            itemMasterExt.setStorageLifeDays(0L);
                        }
                        itemDAO.saveOrUpdateItemMasterWithAudit(itemMasterRecord, itemMasterExt);
                        updateItemMasterDTO(itemMasterRecord, request);
                        this.performItemMasterSynchronization(itemMasterRecord);
                    }
                    else{
                        return response;                   
                    }
                }
                response.setgItemMaster(request);
            }
        }else{
            response.setMessage("BUSINESS_UNIT_BLANK");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    private GBusinessUnit getParentBuObject( GBusinessUnit buObj ) {
        if(isNullorEmpty(buObj.getParentBu()) || buObj.getBusinessUnit().equals(buObj.getParentBu())) {
            return buObj;
        }
        return businessUnitDAO.getGBusinessUnit(buObj.getParentBu());
    }
    
    private void performItemMasterSynchronization(GItemMaster currentRecord){
        GBusinessUnit buObj = businessUnitDAO.getGBusinessUnit(currentRecord.getBusinessUnit());
        GBusinessUnit parentBuObj = getParentBuObject(buObj);
        if("F".equals(buObj.getBuIsMasterBu()) && (buObj.getParentBu() == null || !buObj.getParentBu().equals(buObj.getBusinessUnit())) && "T".equals(parentBuObj.getAllowMassUpdateItemMaster())){
            List<String> businessUnitList = businessUnitService.getChildBusinessUnits(parentBuObj.getBusinessUnit());
            businessUnitList.remove(buObj.getBusinessUnit());
            List<GItemMaster> allItemMasterFromCBU = itemDAO.getItemMasterListFromAllCBUByPn(businessUnitList, currentRecord.getPartNumber());
            if(!isNull(allItemMasterFromCBU)){
                for(GItemMaster itemMaster: allItemMasterFromCBU){
                    itemMaster.setPartGroup(currentRecord.getPartGroup());
                    itemMaster.setInvCode(currentRecord.getInvCode());
                    itemMaster.setDrawingNumber(currentRecord.getDrawingNumber());
                    itemMaster.setDateModified(dateUtils.getCurrentUTCDate());
                    itemMaster.setWhoModified(userInfo.getLoginId());
                    itemDAO.saveOrUpdateItemMasterWithAudit(itemMaster, null);
                }
            }
        }
    }
    
    @Transactional
    public SaveItemMasterRequestDTO activateDeactivateItemMasterRecord(SaveItemMasterRequestDTO req) {
        SaveItemMasterRequestDTO response = new SaveItemMasterRequestDTO();
        
        ItemMasterDTO request = req.getgItemMaster();
        
        Session session = sessionFactory.getCurrentSession();
        
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(session, request.getBusinessUnit());
        
        GItemMaster im = itemDAO.getItemMasterActiveInactive(request.getPartNumber(), businessUnitList, session);
        
        im.setDateModified(dateUtils.getCurrentUTCDate());
        im.setWhoModified(userInfo.getLoginId());
        if(req.isIsActivate()){
            im.setRStatus("A");
        }
        else{
            im.setRStatus("I");
        }
        itemDAO.saveOrUpdateItemMasterWithAudit(im, null, session);
        return response;
    }
    
    public GetPnToOpeationRelListResponseDTO getPnToOperationByPnList(GetPnToOpeationRelListRequestDTO request){
//        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit()); ?? TODO: BU LIST??
        GetPnToOpeationRelListResponseDTO response = new GetPnToOpeationRelListResponseDTO(); 
        List<GPnToOperation> pnToOperationList =  itemDAO.getPnToOperationByPnList(request.getBusinessUnit(), request.getPartNumber());
        if(!isNull(pnToOperationList)){
            for(GPnToOperation record: pnToOperationList){
                record.setIsNew(Boolean.FALSE);
                record.setIsModified(Boolean.FALSE);
            }
        }
        response.setPnToOperationList(pnToOperationList);
        return response;
    }
    
    public GetAlternatePartListResponseDTO getAlternatePartListByPn(GetAlternatePartListRequestDTO request){
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit()); 
        GetAlternatePartListResponseDTO response = new GetAlternatePartListResponseDTO(); 
        List<GAltItem> altenatePartList =  itemDAO.getAltItemList(businessUnitList, request.getPartNumber(), null, null, null, null, null, null, null);
        response.setgAltnatePartList(altenatePartList);
        return response;
    }
    
    public BaseDTO createOrUpdateOpportunityCount(CreateOrUpdateOpportunityCountRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<GPnToOperation> gPnToOperationRequestList =  request.getgPnToOperationList();
        checkIfExistInAuditTable(request);
        for(GPnToOperation element: gPnToOperationRequestList){
            if(Boolean.TRUE.equals(element.getIsNew())){
                if(!isNullorEmpty(element.getOperationCode())) {
                    if(element.getOperationCode().contains("%")) {
                        response.setMessage("INVALID_OPERATION");
                        return response;
                    }
                    boolean opCodeExists = operationCodeService.doesOperationCodeExist(element.getOperationCode(), businessUnitList);
                    if(!opCodeExists){
                        response.setMessage("INVALID_OPERATION");
                        return response;
                    }
                }
                if(!isNullorEmpty(element.getProcessCode()) && !"N/A".equals(element.getProcessCode())){
                    if(element.getProcessCode().contains("%") || element.getProcessCode().contains("_")){
                        response.setMessage("INVALID_PROCESS_CODE");
                        return response;
                    }
                    GProcessCodes aRecord = gProcessCodesDAO.getProcessCode(element.getProcessCode(), businessUnitList, null, false);
                    boolean processCodeExist = !isNull(aRecord) && aRecord.getRStatus().equals("A");
                    if(!processCodeExist){
                        response.setMessage("INVALID_PROCESS_CODE");
                        return response;
                    }
                }

                boolean realtionExist = isNewOpportunityCountExist(request.getPartNumber(),element.getOperationCode(), element.getProcessCode(), element.getBusinessUnit(), response);
                if(realtionExist){
                    return response;
                }
            }
            
            if(!isNullorEmpty(element.getEmailTo())){
                if(element.getEmailTo().contains("%") || element.getEmailTo().contains("_")){
                    response.setMessage("INVALID_LOGINID");
                    return response;
                }
                boolean isValidEmailTo = !(businessUnitDAO.getAcIdsBum(element.getEmailTo(), businessUnitList).isEmpty());
                AcIds acIds = businessUnitDAO.getAcIds(element.getEmailTo());
                if(!isValidEmailTo || !"A".equals(acIds.getRStatus())){
                    response.setMessage("INVALID_LOGINID");
                    return response;
                }
            }
        }
        
        for (GPnToOperation element: gPnToOperationRequestList) {
            if (Boolean.TRUE.equals(element.getIsNew())) {
                element.setDateModified(dateUtils.getCurrentUTCDate());
                element.setRevision(element.getRevision() + 1);
                itemDAO.saveOrUpdateWithAudit(List.of(element), true, GPnToOperationAudit.class);
            } else {
                if (Boolean.TRUE.equals(element.getIsModified())) {
                    element.setDateModified(dateUtils.getCurrentUTCDate());
                    element.setRevision(element.getRevision() + 1);
                    itemDAO.saveOrUpdateWithAudit(List.of(element), false, GPnToOperationAudit.class);
                }
            }
        }
        
        return response;
    }

    void checkIfExistInAuditTable(CreateOrUpdateOpportunityCountRequestDTO request) {
        List<GPnToOperationAudit> auditList = itemDAO.getPnToOperationAuditList(request.getBusinessUnit(), request.getPartNumber());
        for (GPnToOperation gPnToOperation: request.getgPnToOperationList()) {
            if (!Boolean.TRUE.equals(gPnToOperation.getIsNew())) {
                continue;
            }
            if (isNullorEmpty(gPnToOperation.getProcessCode())) {
                gPnToOperation.setProcessCode("N/A");
            }
            auditList.stream()
                    .filter(audit ->
                            audit.getOperationCode().equals(gPnToOperation.getOperationCode()) &&
                            audit.getProcessCode().equals(gPnToOperation.getProcessCode()))
                    .max(Comparator.comparingLong(GPnToOperationAudit::getRevision))
                    .ifPresent(audit-> {
                        gPnToOperation.setRevision(audit.getRevision());
                    });
        }
    }
    
    public BaseDTO deleteOpportunityCount(CreateOrUpdateOpportunityCountRequestDTO request) {
        BaseDTO response = new BaseDTO();
        GPnToOperation record = itemDAO.getPnToOperation( request.getBusinessUnit(),  request.getPartNumber(),  request.getOperationCode(),  request.getProcessCode());
        itemDAO.deleteGPnToOperationRecord(record);
        return response;
    }
    
    private boolean isNewOpportunityCountExist(String partNumber, String operationCode, String processCode, String businessUnit, BaseDTO response){
        boolean isRelationExist = false;
        GPnToOperation result = itemDAO.getPnToOperation( businessUnit,  partNumber,  operationCode,  processCode);
        if(result != null){
            isRelationExist = true;
            response.setMessage("RELATION_EXIST");
        }
        return isRelationExist;
        
    }
    
    private boolean hasValidSnBasedOnSNpattern(ItemMasterDTO gItemMaster, SaveItemMasterRequestDTO response){
        boolean isValid = true;

        if("F".equals(gItemMaster.getSerialNumberUniqueness()) &&
                !isNullorEmpty(gItemMaster.getPartFamily()) &&
                gItemMaster.getPartNumber().equals(gItemMaster.getPartFamily())) {
            if(isNullorEmpty(gItemMaster.getStartingSerialNumber())) {
                isValid = false;
                response.setMessage("ENTER_START_SN");
            } else if(isNullorEmpty(gItemMaster.getPatternNumber())) {
                isValid = false;
                response.setMessage("ENTER_SN_FORMAT");
            }
        }
        if(isValid && !isNullorEmpty(gItemMaster.getPatternNumber()) && !"T".equals(gItemMaster.getAutoGenSnWorkOrder())){
            if(!isNullorEmpty(gItemMaster.getStartingSerialNumber())){
               isValid = serialNumberRangeService.serialPatternMatch(gItemMaster.getPatternNumber(), gItemMaster.getStartingSerialNumber());
               if(!isValid){
                   response.setMessage("SN_MATCH_PATTERN_FIRST_SN");
               }
            }
            
            if(isValid && !isNullorEmpty(gItemMaster.getLastSerialNumberUsed())){
                isValid = serialNumberRangeService.serialPatternMatch(gItemMaster.getPatternNumber(), gItemMaster.getLastSerialNumberUsed());
                if(!isValid){
                   response.setMessage("SN_MATCH_PATTERN_LAST_SN");
               }
            }
            
            if(isValid && !isNullorEmpty(gItemMaster.getEndingSerialNumber())){
                isValid = serialNumberRangeService.serialPatternMatch(gItemMaster.getPatternNumber(), gItemMaster.getEndingSerialNumber());
                if(!isValid){
                   response.setMessage("SN_MATCH_PATTERN_END_SN");
               }
            }
        } else if (isValid && "T".equals(gItemMaster.getAutoGenSnWorkOrder())) {
            isValid = serialNumberRangeService.validateWoSnPattern(gItemMaster.getWoSnSuffPattern());
            if(!isValid){
                response.setMessage("ENTER_VALID_WO_DASH_NUMBER");
            }
        }
        return isValid;
        
    }
    
    public SaveItemMasterMassUpdateResponseDTO performMassUpdateForItemMasterData(SaveItemMasterMassUpdateRequestDTO request){
        SaveItemMasterMassUpdateResponseDTO response = new SaveItemMasterMassUpdateResponseDTO();
        List<ItemMasterDTO> reqData = request.getItemMasterList();
        List<ItemMasterDTO> updatedItemMasterList = new ArrayList<>();
        if(!isNull(reqData) && !reqData.isEmpty()){
            List<String> businessUnitList = businessUnitService.getBusinessUnitList(reqData.get(0).getBusinessUnit());

            // Validate Part Group for Mass Update
            if(request.getClearPartGroup().equals("F") && !isNullorEmpty(request.getPartGroup())) {
                ResultAndMessage validationResult = validationService.validatePartGroup(
                    request.getPartGroup(), businessUnitList, ValidationType.Validation);

                if (!validationResult.isSuccessful) {
                    response.setMessage("PLEASE_ENTER_A_VALID_PART_GROUP");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                }
            }

            // Validate Route Code/Route Number for Mass Update
            if(request.getClearRouteCode().equals("F") && !isNullorEmpty(request.getRouteCode()) &&
               (request.getRouteNumber() == null || request.getRouteNumber() <= 0)) {
                response.setMessage("ROUTE_CODE_MUST_BE_GREATER_THAN_ZERO");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }

            if(request.getClearRouteCode().equals("F") && !isNullorEmpty(request.getRouteCode()) &&
               request.getRouteNumber() != null && request.getRouteNumber() > 0) {
                ResultAndMessage validationResult = validationService.validateRouteCode(
                    request.getRouteCode(), request.getRouteNumber(), businessUnitList, ValidationType.Validation);

                if (!validationResult.isSuccessful) {
                    response.setMessage("PLEASE_ENTER_A_VALID_ROUTE_CODE_ROUTING_NUMBER_COMBINATION_BEFORE_CONTINUING");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                }
            }

            for(ItemMasterDTO  itemMasterDTO: reqData){
                GItemMaster itemMaster = itemDAO.getItemMaster(itemMasterDTO.getPartNumber(), itemMasterDTO.getBusinessUnit());
                if(request.getClearRouteCode().equals("T") && isNullorEmpty(request.getRouteCode())){
                    itemMaster.setRouteCodeSn("");
                    itemMaster.setRouteNumber(null);
                }
                else if(request.getClearRouteCode().equals("F") && !isNullorEmpty(request.getRouteCode())){
                    itemMaster.setRouteCodeSn(request.getRouteCode());
                    itemMaster.setRouteNumber(request.getRouteNumber());
                }
                
                if(request.getClearPartFamily().equals("T") && isNullorEmpty(request.getPartFamily())){
                    itemMaster.setPartFamily("");
                    itemMaster.setPatternNumber("");
                }
                else if(request.getClearPartFamily().equals("F") && !isNullorEmpty(request.getPartFamily())){
                    itemMaster.setPartFamily(request.getPartFamily());
                    itemMaster.setPatternNumber(request.getSerialPattern());
                }
                
                if(request.getClearPartGroup().equals("T") && isNullorEmpty(request.getPartGroup())){
                    itemMaster.setPartGroup("");
                }
                else if(request.getClearPartGroup().equals("F") && !isNullorEmpty(request.getPartGroup())){
                    itemMaster.setPartGroup(request.getPartGroup());
                }
                
                if(request.getClearCountryCode().equals("T") && isNullorEmpty(request.getCountryCode())){
                    itemMaster.setCountryCode("");
                }
                else if(request.getClearCountryCode().equals("F") && !isNullorEmpty(request.getCountryCode())){
                    itemMaster.setCountryCode(request.getCountryCode());
                }
                
                if(!isNullorEmpty(request.getCotsItem())){
                    itemMaster.setCotsItem(request.getCotsItem());
                }
                itemMaster.setDateModified(dateUtils.getCurrentUTCDate());
                itemMaster.setWhoModified(userInfo.getLoginId());
                itemDAO.saveOrUpdateItemMasterWithAudit(itemMaster, null);
                updateItemMasterDTO(itemMaster, itemMasterDTO);
                updatedItemMasterList.add(itemMasterDTO);
            }
            response.setItemMasterList(updatedItemMasterList);
        }
        else{
            response.setMessage("REQUEST_HAS_EMPTY_DATA");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
       
       return response; 
    }
    
    public FindPartNumberResponseDTO getPartFamilies(FindPartNumberRequestDTO req) {
        FindPartNumberResponseDTO response = new FindPartNumberResponseDTO();
        
        List<String> buList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );
        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int)setup.getMaxRecordCount();
        int maxplus = 0;
        if(max > 0) {
            maxplus = max + 1;
        }
        
        List<GItemMaster> res = itemDAO.findPartFamilies(req.getPartNumber(), buList, maxplus);
        if(max > 0 && res.size() > max) {
            res.remove(max);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
        }
        
        response.setgItemMasterList(res);
        
        return response;
    }

    public GetIntervalControlResponseDTO getIntervalControl(GetIntervalControlRequestDTO req) {
        GetIntervalControlResponseDTO response = new GetIntervalControlResponseDTO();
        response.setIntervalControlList(itemDAO.getIntervalControl(req.getPartNumber(), req.getBusinessUnit()));
        return response;
    }

    public GetIntervalControlResponseDTO saveUpdateIntervalControl(SaveUpdateIntervalControlRequestDTO req)
            throws InvocationTargetException, InstantiationException, IllegalAccessException, NoSuchMethodException {
        GetIntervalControlResponseDTO response = new GetIntervalControlResponseDTO();
        List<GItemMasterIntControl> oldIntervalControlList = itemDAO.getIntervalControl(req.getPartNumber(), req.getBusinessUnit());
        List<GItemMasterIntControl> newIntervalControlList = req.getIntervalControlList();
        List<GItemMasterIntControl> saveUpdateIntervalControlList = new ArrayList<>();
        List<GItemMasterIntControl> deleteIntervalControlList = new ArrayList<>();
        for (GItemMasterIntControl intervalControl : oldIntervalControlList) {
            boolean found = false;
            for (int i = 0; i < newIntervalControlList.size(); i++) {
                GItemMasterIntControl newIntervalControl = newIntervalControlList.get(i);
                if (!isNull(intervalControl.getControlType()) && intervalControl.getControlType().equals(newIntervalControl.getControlType())){
                    String[] excludedProperties = { "gItemMasterIntControlPk", "whoModified", "dateModified", "itemMasterRevision" };
                    boolean canSave = PropertyHelper.isModified(intervalControl, newIntervalControl, excludedProperties);
                    if (canSave) {
                        String[] ignoreProperties = { "gItemMasterIntControlPk", "partNumber", "businessUnit" };
                        copyProperties(newIntervalControl, intervalControl, ignoreProperties);
                        saveUpdateIntervalControlList.add(intervalControl);
                    }
                    newIntervalControlList.remove(i);
                    found = true;
                    break;
                }
            }
            if (!found) {
                deleteIntervalControlList.add(intervalControl);
            }
        }
        for (GItemMasterIntControl intervalControl : newIntervalControlList) {
            intervalControl.setgItemMasterIntControlPk(0);
            intervalControl.setPartNumber(req.getPartNumber());
            intervalControl.setBusinessUnit(req.getBusinessUnit());
            intervalControl.setDateModified(dateUtils.getCurrentUTCDate());
            intervalControl.setWhoModified(userInfo.getLoginId());
        }
        for (GItemMasterIntControl intervalControl: saveUpdateIntervalControlList) {
            intervalControl.setDateModified(dateUtils.getCurrentUTCDate());
            intervalControl.setWhoModified(userInfo.getLoginId());
        }
        itemDAO.saveOrUpdateWithAudit(newIntervalControlList, true, GItemMasterIntControlAudit.class);
        itemDAO.saveOrUpdateWithAudit(saveUpdateIntervalControlList, false, GItemMasterIntControlAudit.class);
        itemDAO.deleteObjects(deleteIntervalControlList);
        response.setIntervalControlList(itemDAO.getIntervalControl(req.getPartNumber(), req.getBusinessUnit()));
        return response;
    }

    public GetRelatedSegmentListResponseDTO getRelatedSegmentList(GetRelatedSegmentListRequestDTO req) {
        GetRelatedSegmentListResponseDTO response = new GetRelatedSegmentListResponseDTO();
        response.setRelatedSegmentList(itemDAO.getRelatedSegmentList(req.getBusinessUnit(), req.getPartNumber(), req.getrStatus()));
        return response;
    }

    public GetRelatedSegmentListResponseDTO saveUpdateRelatedSegment(SaveUpdateRelatedSegmentRequestDTO req)
            throws InvocationTargetException, InstantiationException, IllegalAccessException, NoSuchMethodException {
        GetRelatedSegmentListResponseDTO response = new GetRelatedSegmentListResponseDTO();
        List<GItemMasterRelSegment> oldRelatedSegmentList = itemDAO.getActualRelatedSegmentList(req.getBusinessUnit(), req.getPartNumber(), null);
        List<GItemMasterRelSegment> newRelatedSegmentList = req.getRelatedSegmentList();
        List<GItemMasterRelSegment> saveUpdateRelatedSegmentList = new ArrayList<>();
        List<GItemMasterRelSegment> deleteRelatedSegmentList = new ArrayList<>();
        for (GItemMasterRelSegment relatedSegment : oldRelatedSegmentList) {
            boolean found = false;
            for (int i = 0; i < newRelatedSegmentList.size(); i++) {
                GItemMasterRelSegment newRelatedSegment = newRelatedSegmentList.get(i);
                if (relatedSegment.getElementId() == newRelatedSegment.getElementId() && !isNull(relatedSegment.getOrigBusinessUnit())
                        && !isNull(newRelatedSegment.getOrigBusinessUnit()) && relatedSegment.getOrigBusinessUnit().equals(newRelatedSegment.getOrigBusinessUnit())){
                    String[] excludedProperties = { "GItemMasterRelSegmentPk", "whoModified", "dateModified", "itemMasterRevision" };
                    boolean canSave = PropertyHelper.isModified(relatedSegment, newRelatedSegment, excludedProperties);
                    if (canSave) {
                        String[] ignoreProperties = { "GItemMasterRelSegmentPk", "partNumber", "businessUnit" };
                        copyProperties(newRelatedSegment, relatedSegment, ignoreProperties);
                        saveUpdateRelatedSegmentList.add(relatedSegment);
                    }
                    newRelatedSegmentList.remove(i);
                    found = true;
                    break;
                }
            }
            if (!found) {
                deleteRelatedSegmentList.add(relatedSegment);
            }
        }
        Date now = dateUtils.getCurrentUTCDate();
        for (GItemMasterRelSegment relatedSegment : newRelatedSegmentList) {
            relatedSegment.setGItemMasterRelSegmentPk(0);
            relatedSegment.setPartNumber(req.getPartNumber());
            relatedSegment.setBusinessUnit(req.getBusinessUnit());
            relatedSegment.setDateModified(now);
            relatedSegment.setWhoModified(userInfo.getLoginId());
        }
        for (GItemMasterRelSegment relatedSegment : saveUpdateRelatedSegmentList) {
            relatedSegment.setDateModified(now);
            relatedSegment.setWhoModified(userInfo.getLoginId());
        }
        itemDAO.saveOrUpdateWithAudit(newRelatedSegmentList, true, GItemMasterRelSegmentAudit.class);
        itemDAO.saveOrUpdateWithAudit(saveUpdateRelatedSegmentList, false, GItemMasterRelSegmentAudit.class);
        itemDAO.deleteObjects(deleteRelatedSegmentList);
        response.setRelatedSegmentList(itemDAO.getRelatedSegmentList(req.getBusinessUnit(), req.getPartNumber(), null));
        return response;
    }

    public FindPartNumberResponseDTO getPartNumberInfoList(PartNumberInfoRequestDTO req) {
        FindPartNumberResponseDTO response = new FindPartNumberResponseDTO();

        List<String> buList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );

        List<GItemMaster> res = itemDAO.getPartNumberInfoList(req.getPartNumberList(), buList);

        response.setgItemMasterList(res);

        return response;
    }

    public void updateItemMasterDTO(GItemMaster gItemMaster, ItemMasterDTO itemMasterDTO) {
        itemMasterDTO.setGItemMasterPk(gItemMaster.getGItemMasterPk());
        itemMasterDTO.setDateModified(gItemMaster.getDateModified());
        itemMasterDTO.setWhoModified(gItemMaster.getWhoModified());
        itemMasterDTO.setRevision(gItemMaster.getRevision());
        itemMasterDTO.setRouteCodeSn(gItemMaster.getRouteCodeSn());
        itemMasterDTO.setRouteNumber(gItemMaster.getRouteNumber());
        itemMasterDTO.setPartFamily(gItemMaster.getPartFamily());
        itemMasterDTO.setPatternNumber(gItemMaster.getPatternNumber());
        itemMasterDTO.setPartGroup(gItemMaster.getPartGroup());
        itemMasterDTO.setCotsItem(gItemMaster.getCotsItem());
        itemMasterDTO.setCountryCode(gItemMaster.getCountryCode());
        itemMasterDTO.setPartIsOnHold(gItemMaster.getPartIsOnHold());
    }
}
