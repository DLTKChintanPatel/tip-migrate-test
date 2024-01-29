// LINT_TAG 3D7759C28A7C5A2586B12C7D4AC74C252F77BB6F2C06D3D745DFEEA04C84800B
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CriteriaDAO;
import com.tiptech.tipqadatamodel.dao.GClauseCodeDAO;
import com.tiptech.tipqadatamodel.dao.GCommCodeDAO;
import com.tiptech.tipqadatamodel.dao.GPartGroupDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.WarehouseDAO;
import com.tiptech.tipqadatamodel.domain.GClauseCode;
import com.tiptech.tipqadatamodel.domain.GCommCode;
import com.tiptech.tipqadatamodel.domain.GPartGroup;
import com.tiptech.tipqadatamodel.domain.IpCommCrit;
import com.tiptech.tipqadatamodel.domain.IpCommToCrit;
import com.tiptech.tipqadatamodel.domain.IpCommToCritExt;
import com.tiptech.tipqadatamodel.domain.IpCritRequiredTools;
import com.tiptech.tipqadatamodel.domain.IpSetup;
import com.tiptech.tipqadatamodel.domain.RiClauseToCrit;
import com.tiptech.tipqadatamodel.domain.RiClauseToCritExt;
import com.tiptech.tipqadatamodel.domain.RiCommCrit;
import com.tiptech.tipqadatamodel.domain.RiCommToCrit;
import com.tiptech.tipqadatamodel.domain.RiCommToCritExt;
import com.tiptech.tipqadatamodel.domain.RiPgrpToCrit;
import com.tiptech.tipqadatamodel.domain.RiPgrpToCritExt;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CreateOrUpdateIPCommonDTO;
import com.tiptech.tipqadatamodel.dto.IpCommodityCodeToCommonCriteriaResponseListDTO;
import com.tiptech.tipqadatamodel.dto.IpCommodityToCommonCritListRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpCommodityToCommonCritRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpCommodityToCommonCritResponseDTO;
import com.tiptech.tipqadatamodel.dto.RICriteriaRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.SingleCommonCriteriaLookupDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.CommonCriteriaLookupRequestDTO;
import com.tiptech.tipqaservices.dto.CommonCriteriaLookupResponseDTO;
import com.tiptech.tipqaservices.dto.SingleCommonCriteriaLookupRequestDTO;
import com.tiptech.tipqaservices.dto.SingleCommonCriteriaLookupResponseDTO;
import com.tiptech.tipqaservices.util.CalculationHelper;
import static java.util.Objects.isNull;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Service(value = "CriteriaService")
@Scope("singleton")
public class CriteriaService {

    @Autowired
    private CriteriaDAO criteriaDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private OperationCodeService operationCodeService;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    private WarehouseDAO warehouseDAO;

    @Autowired
    private InspectionDAO inspectionDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    private GClauseCodeDAO gClauseCodeDAO;

    @Autowired
    private GCommCodeDAO gCommCodeDAO;

    @Autowired
    private GPartGroupDAO gPartGroupDAO;

    @Autowired
    private UserInfo userInfo;

    public CommonCriteriaLookupResponseDTO lookupCommonCriteria(CommonCriteriaLookupRequestDTO request) throws Exception{
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        CommonCriteriaLookupResponseDTO response = new CommonCriteriaLookupResponseDTO();
        response.setCommonCriteriaList(criteriaDAO.lookupCommonCriteria(businessUnits));
        return response;
    }

    public SingleCommonCriteriaLookupResponseDTO lookupSingleCommonCriteria(SingleCommonCriteriaLookupRequestDTO request) throws Exception{
        String businessUnit = request.getBusinessUnit();
        String critCode = request.getCritCode();
        //DAO expects null, not empty strings.
        if ("".equals(businessUnit)) {
            businessUnit = null;
        }
        if ("".equals(critCode)) {
            critCode = null;
        }
        SingleCommonCriteriaLookupDTO singleCriteria = criteriaDAO.lookupSingleCommonCriteria(businessUnit, critCode, request.getCritRev());
        BigDecimal sampleSize = CalculationHelper.calculateSamplingValues(singleCriteria.getPlanCode(), singleCriteria.getPercentQty(), request.getLotQty());
        SingleCommonCriteriaLookupResponseDTO response = new SingleCommonCriteriaLookupResponseDTO(singleCriteria, sampleSize);
        return response;
    }

    public IpCommodityCodeToCommonCriteriaResponseListDTO getIpCommodityToCommonCritList(IpCommodityToCommonCritRequestDTO request) throws Exception{
        List<String> businessUnits = null;
        if(request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        IpCommodityCodeToCommonCriteriaResponseListDTO response = criteriaDAO.getIpCommodityToCommonCriteriaList(request.getCommRefNum(), businessUnits,null, userInfo.getMasterBusinessUnit());
        return response;
    }

    public IpCommodityToCommonCritResponseDTO getIpCommodityToCommonCriteria(IpCommodityToCommonCritRequestDTO request){
        List<String> businessUnits = new ArrayList<String>();
        businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        IpCommodityToCommonCritResponseDTO response = criteriaDAO.getIpCommodityToCommonCriteria(request.getCommRefNum(), request.getCritCode(), businessUnits);
        return response;
    }

    public BaseDTO createOrUpdateIpCommodityToCommonCriteria(IpCommodityToCommonCritRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<IpCommToCrit> existingCriteria = criteriaDAO.getIpCommtoCritList(request.getCommRefNum(), request.getCritCode(), request.getWarehouse(), businessUnitList);
        if((existingCriteria.size() > 0  && "A".equals(existingCriteria.get(0).getrStatus()) &&
                existingCriteria.get(0).getIpCommToCritPk() != request.getIpCommToCritPk()) || existingCriteria.size() > 1 ){
            response.setMessage(PropertyUtil.getString("DUPLICATE_CRITERIA_EXISTS"));
            return response;
        }
        boolean critExists = criteriaDAO.commonCriteriaExists(request.getCritCode(), businessUnitList);
        if(!critExists){
            response.setMessage("INVALID_CRITERIA");
            return response;
        }
        if(!StringHelper.isNullorEmpty(request.getOperationCode())){
            if(request.getOperationCode().contains("%")){
                response.setMessage("PLEASE_ENTER_VALID_OPERATION");
                return response;
            }
            boolean opCodeExists = operationCodeService.doesOperationCodeExist(request.getOperationCode(), businessUnitList);
            if(!opCodeExists){
                response.setMessage("INVALID_OPERATION");
                return response;
            }
        }
        if(!StringHelper.isNullorEmpty(request.getWarehouse())) {
            boolean warehouseExists = warehouseDAO.warehouseExists(request.getWarehouse(), businessUnitList);
            if(!warehouseExists){
                response.setMessage("WAREHOUSE_EXIST");
                return response;
            }
        }
        IpCommToCrit ipCommToCrit = new IpCommToCrit();
        IpCommToCritExt ipCommToCritExt = new IpCommToCritExt();
        BeanUtils.copyProperties(request, ipCommToCrit);
        if(existingCriteria.size() > 0 && "I".equals(existingCriteria.get(0).getrStatus())) {
            ipCommToCrit.setIpCommToCritPk(existingCriteria.get(0).getIpCommToCritPk());
            if(!request.isIsNew()) {
                ipCommToCritExt.setIpCommToCritPk(request.getIpCommToCritPk());
                ipCommToCritExt.setrStatus("I");
                ipCommToCritExt.setRevisedBy(request.getLoginId());
                ipCommToCritExt.setDateRevised(dateUtils.getCurrentUTCDate());
                criteriaDAO.saveOrUpdate(ipCommToCritExt);
            }
        }
        criteriaDAO.saveOrUpdate(ipCommToCrit);

        BeanUtils.copyProperties(ipCommToCrit, ipCommToCritExt);
        ipCommToCritExt.setRevisedBy(request.getLoginId());
        ipCommToCritExt.setDateRevised(dateUtils.getCurrentUTCDate());
        ipCommToCritExt.setrStatus("A");
        criteriaDAO.saveOrUpdate(ipCommToCritExt);

        return response;
    }

    private boolean isNewCritRelationValid(String commRefNum, String critCode, List<String> businessUnitList, BaseDTO response){
        boolean critExists = criteriaDAO.commonCriteriaExists(critCode, businessUnitList);
        if(!critExists){
            response.setMessage("INVALID_CRITERIA");
            return false;
        }
        boolean pgToCritExists = (criteriaDAO.getIpCommodityToCommonCriteria(commRefNum, critCode, businessUnitList) != null);
        if(pgToCritExists){
            response.setMessage("RELATION_EXIST");
            return false;
        }
        return true;
    }

    public BaseDTO createOrUpdateMultipleIpCommToCommonCriteria(IpCommodityToCommonCritListRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList;
        for(IpCommodityToCommonCritRequestDTO ipCommToCrit : request.getIpCommToCritList()){
            businessUnitList = businessUnitService.getBusinessUnitList(ipCommToCrit.getBusinessUnit());
            boolean isCritValid = isNewCritRelationValid(ipCommToCrit.getCommRefNum(),ipCommToCrit.getCritCode(), businessUnitList, response);
            if(!isCritValid){
                return response;
            }
            else{
                criteriaDAO.createOrUpdateIpCommodityToCommonCriteria(ipCommToCrit, businessUnitList);
            }

        }
        return response;
    }

    public BaseDTO deleteIpCommodityToCommonCriteria(IpCommodityToCommonCritRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        criteriaDAO.deleteIpCommodityToCommonCriteria(request);
        return response;
    }

    private void validateCommCritInput(CreateOrUpdateIPCommonDTO request) throws Exception {

        if(StringHelper.isNullorEmpty(request.getCriteriaCode())) {
            throw new Exception("Criteria code input must be provided.");
        }
        if(request.getCriteriaCode().contains("%")) {
            throw new Exception("Criteria code input must not have invalid characters - %, ', ~.");
        }
        if(StringHelper.isNullorEmpty(request.getrStatus())) {
            throw new Exception("Record Status must be provided. A - Create or update active record, I - delete request");
        }
        if(StringHelper.isNullorEmpty(request.getSamplingMethod())) {
            throw new Exception("Sampling Method must be provided");
        }
        if(request.getSamplingQtyOrPercent() == null && (!request.getrStatus().equals("I"))) {
            throw new Exception("Sampling quantity or Percent value must be provided.");
        }
        if(request.getAqlLevel() == null && (!request.getSamplingMethod().equals("%"))) {
            throw new Exception("AQL level must be specified for the given sampling method.");
        }
        if(StringHelper.isNullorEmpty(request.getInspectionLevel()) && (!request.getSamplingMethod().equals("%"))) {
            throw new Exception("Inspection level must be specified for the given sampling method.");
        }
        int minDecimalPrecision = request.getMinimumDecimalPrecision();
        if(minDecimalPrecision < 1 || minDecimalPrecision > 6) {
            throw new Exception("Minimum decimal precision value must be between 1 and 6.");
        }
        if(request.getMinimumCharacteristic() != null && (!validateToleranceCharacteristics(request.getMinimumCharacteristic()))) {
            throw new Exception("Minimum characteristic must have a value between -9999999.999999 & 9999999.999999.");
        }
        if(request.getNegativeToleranceCharacteristic() != null && (!validateToleranceCharacteristics(request.getNegativeToleranceCharacteristic()))) {
            throw new Exception("Negative Tolerance characteristic must have a value between -9999999.999999 & 9999999.999999.");
        }
        if(request.getTargetCharacteristic() != null && (!validateToleranceCharacteristics(request.getTargetCharacteristic()))) {
            throw new Exception("Target characteristic must have a value between -9999999.999999 & 9999999.999999.");
        }
        if(request.getBilateralToleranceCharacteristic() != null && (!validateToleranceCharacteristics(request.getBilateralToleranceCharacteristic()))) {
            throw new Exception("Bilateral tolerance characteristic must have a value between -9999999.999999 & 9999999.999999.");
        }
        if(request.getMaximumCharacteristic() != null && (!validateToleranceCharacteristics(request.getMaximumCharacteristic()))) {
            throw new Exception("Maximum characteristic must have a value between -9999999.999999 & 9999999.999999.");
        }
        if(request.getPositiveToleranceCharacteristic() != null && (!validateToleranceCharacteristics(request.getPositiveToleranceCharacteristic()))) {
            throw new Exception("Positive Tolerance characteristic must have a value between -9999999.999999 & 9999999.999999.");
        }

    }

    private boolean validateToleranceCharacteristics(BigDecimal inputVal) {
        BigDecimal minimumValue = BigDecimal.valueOf(-9999999.999999);
        BigDecimal maximumValue = BigDecimal.valueOf(9999999.999999);
        boolean isValidValue=false;
        if(inputVal != null) {
            isValidValue = (inputVal.compareTo(minimumValue) >= 0 &&
                    inputVal.compareTo(maximumValue) <= 0);
        }
        return isValidValue;
    }

    private void updateAndSaveIpCommonCriteria(CreateOrUpdateIPCommonDTO request, IpCommCrit ipCommonCriteria) throws Exception {
        Date now = isNull(request.getTransactionDate()) ? dateUtils.getCurrentUTCDate() : request.getTransactionDate();
        ipCommonCriteria.setAccountability(request.getAccountabilityType());
        ipCommonCriteria.setAllowAttributeSpecs(request.getShowMeasurementLimits());
        ipCommonCriteria.setAql(request.getAqlLevel());
        ipCommonCriteria.setCritRev(ipCommonCriteria.getCritRev() + 1);
        ipCommonCriteria.setCritDesc(request.getCriteriaDescription());
        ipCommonCriteria.setMeasurementReq(request.getMeasurementReq());
        ipCommonCriteria.setCritDate(now);  //Date revised
        ipCommonCriteria.setWhoModified("system");
        ipCommonCriteria.setSpecMin(request.getMinimumCharacteristic());
        ipCommonCriteria.setSpecMax(request.getMaximumCharacteristic());
        ipCommonCriteria.setTarget(request.getTargetCharacteristic());
        ipCommonCriteria.setPositiveTolerance(request.getPositiveToleranceCharacteristic());
        ipCommonCriteria.setNegativeTolerance(request.getNegativeToleranceCharacteristic());
        ipCommonCriteria.setBilateralTolerance(request.getBilateralToleranceCharacteristic());
        ipCommonCriteria.setPlanCode(request.getSamplingMethod());
        ipCommonCriteria.setFirstarticle(request.getAppliesToFirstArticle());
        ipCommonCriteria.setLotByLot(request.getAppliesToStandardLot());
        ipCommonCriteria.setClassification(request.getClassificationCode());
        ipCommonCriteria.setInspectionLevel(request.getInspectionLevel());
        ipCommonCriteria.setPercentQty(request.getSamplingQtyOrPercent());
        ipCommonCriteria.setSkillLevel(request.getSkillLevel());
        ipCommonCriteria.setEngineering(request.getAppliesToEngineering());
        ipCommonCriteria.setRework(request.getAppliesToRework());
        ipCommonCriteria.setDefectLocation(request.getDefectLocation());
        ipCommonCriteria.setReferenceLocation(request.getReferenceLocation());
        ipCommonCriteria.setMeasurementType(request.getMeasurementType());
        ipCommonCriteria.setToleranceType(request.getToleranceControl());
        ipCommonCriteria.setPreloadQtyType(request.getPreLoadQtyType());
        ipCommonCriteria.setNumberRowsPerPiece(Long.valueOf(request.getSpecificRowsPerPiece()));
        ipCommonCriteria.setToolNumbersRequired(request.getRequireAssetNumberEntry());
        ipCommonCriteria.setMinimumNumberToolsRequired(Long.valueOf(request.getMinimumNumberOfAssetsRequired()));
        ipCommonCriteria.setRequireRevision(request.getRequireRevision());
        ipCommonCriteria.setPrvntIfPriorCritIncmp(request.getPrvntProcessingIfPriorCritAreIncomplete());
        ipCommonCriteria.setMinimumDecimalPrecision(Long.valueOf(request.getMinimumDecimalPrecision()));
        if(ipCommonCriteria.getCritCodeOrder() == null) {
            ipCommonCriteria.setCritCodeOrder(0L);
        }
        ipCommonCriteria.setInstMtsn(0L);
        if(!StringHelper.isNullorEmpty(request.getCriteriaInstruction())) {
            long mtsn = memosDAO.updateMemo("IP", request.getCriteriaInstruction(),
                    request.getBusinessUnit(),
                    ipCommonCriteria.getInstMtsn() == null ? 0 : ipCommonCriteria.getInstMtsn());
            ipCommonCriteria.setInstMtsn(mtsn);
        }

        ipCommonCriteria.setReviewCommentsMtsn(0L);
        if(!StringHelper.isNullorEmpty(request.getReviewApprovalComments())) {
            long mtsn = memosDAO.updateMemo("IP", request.getReviewApprovalComments(),
                    request.getBusinessUnit(),
                    ipCommonCriteria.getReviewCommentsMtsn() == null ? 0 : ipCommonCriteria.getReviewCommentsMtsn());
            ipCommonCriteria.setReviewCommentsMtsn(mtsn);
        }


        ipCommonCriteria.setCritStatus("N");
        ipCommonCriteria.setCompletedBy(null);
        ipCommonCriteria.setDateCompleted(null);
        ipCommonCriteria.setApprovedBy(null);
        ipCommonCriteria.setDateApproved(null);

        Long instMtsnForHist = memoService.copyMemoForHistRecord("IP", ipCommonCriteria.getBusinessUnit(), ipCommonCriteria.getInstMtsn() == null ? 0 : ipCommonCriteria.getInstMtsn());
        Long reviewMtsnForHist = memoService.copyMemoForHistRecord("IP", ipCommonCriteria.getBusinessUnit(), ipCommonCriteria.getReviewCommentsMtsn() == null ? 0 : ipCommonCriteria.getReviewCommentsMtsn());

        IpSetup ipSetup = inspectionDAO.getIpSetup( request.getBusinessUnit() );
        if ("F".equals(ipSetup.getReqCritApproval())) {
            ipCommonCriteria.setDateApproved(now);
            ipCommonCriteria.setCritStatus("A");
            ipCommonCriteria.setApprovedBy("system");
            ipCommonCriteria.setCompletedBy("system");
            ipCommonCriteria.setDateCompleted(now);
        } else if("T".equals(ipSetup.getReqNewCritReadyAppr())) {
            ipCommonCriteria.setDateApproved(null);
            ipCommonCriteria.setApprovedBy("");
            ipCommonCriteria.setCritStatus("N");
            ipCommonCriteria.setCompletedBy(null);
            ipCommonCriteria.setDateCompleted(null);
        } else {
            ipCommonCriteria.setDateApproved(null);
            ipCommonCriteria.setCritStatus("W");
            ipCommonCriteria.setApprovedBy(null);
            ipCommonCriteria.setCompletedBy("system");
            ipCommonCriteria.setDateCompleted(now);
        }

        inspectionDAO.saveIpCommonCriteriaAndHist(ipCommonCriteria, request.getRequiredAssetsList(), instMtsnForHist, reviewMtsnForHist);
    }

    public BaseDTO updateIPCommonCriteria(CreateOrUpdateIPCommonDTO request) throws Exception {
        BaseDTO response = null;

        validateCommCritInput(request);
        request.setCriteriaCode(request.getCriteriaCode().trim().toUpperCase());

        List<String> businessUnitList =  new ArrayList<>(1);
        businessUnitList.add(request.getBusinessUnit());


        IpCommCrit ipCommonCriteria = null;
        List<IpCommCrit> commCriteriaList = criteriaDAO.getIpCommonCriteriaList(businessUnitList, request.getCriteriaCode(), null, null);
        if(commCriteriaList == null || commCriteriaList.isEmpty()) {
            ipCommonCriteria = new IpCommCrit();
            ipCommonCriteria.setCritCode(request.getCriteriaCode());
            ipCommonCriteria.setBusinessUnit(request.getBusinessUnit());
            ipCommonCriteria.setCritRev(0L);
        } else if (commCriteriaList.size() == 1) {
            ipCommonCriteria = commCriteriaList.get(0);
        } else {
            throw new IllegalStateException("Bad data in the database. The criteria already exists for the business unit multiple times.");
        }
        if("I".equals(request.getrStatus())) {
            List<IpCritRequiredTools> ipCritRequiredTools = inspectionDAO.getIpCriteriaReqToolList(ipCommonCriteria.getCritCode(),
                    ipCommonCriteria.getCritRev(), 0L, ipCommonCriteria.getBusinessUnit());
            inspectionDAO.deleteIpCommonCriteria(ipCommonCriteria, ipCritRequiredTools);
        } else {
            updateAndSaveIpCommonCriteria(request, ipCommonCriteria);
        }
        response = new BaseDTO();
        response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        response.setMessage("Criteria Update Request Successful");
        return response;
    }

    private void validateRICriteriaRelationRequestInput(RICriteriaRelationRequestDTO request) throws Exception {

        assert request.getCriteriaCodesList() != null : "Unexpected error : Criteria codes list is NULL";

        for (String criteriaCode : request.getCriteriaCodesList()) {
            if (StringHelper.isNullorEmpty(criteriaCode) || criteriaCode.length() > 20) {
                throw new Exception("Criteria code input must be provided and each criteria code must be less than or equal to 20 characters.");
            }
            if (criteriaCode.contains("%")) {
                throw new Exception("Criteria code input must not have invalid characters - %, ', ~.");
            }
        }

        if(!StringHelper.isNullorEmpty(request.getClauseCode()) && request.getClauseCode().trim().length() > 20) {
            throw new Exception("Clause Code must be less than or equal to 20 characters.");
        }
        if(!StringHelper.isNullorEmpty(request.getCommodityCode()) && request.getCommodityCode().trim().length() > 81) {
            throw new Exception("Commodity Code must be less than or equal to 81 characters.");
        }
        if(!StringHelper.isNullorEmpty(request.getPartGroup()) && request.getPartGroup().trim().length() > 20) {
            throw new Exception("Part Group must be less than or equal to 20 characters.");
        }
        List<String> buList = new ArrayList<>();
        buList.add(request.getBusinessUnit());
        if(!StringHelper.isNullorEmpty(request.getWarehouse()) && !warehouseDAO.warehouseExists(request.getWarehouse().trim(), buList)) {
            throw new Exception("Warehouse value must be valid and less than or equal to 8 characters.");
        }

        if(!StringHelper.isNullorEmpty(request.getWarehouse()) && request.getWarehouse().trim().length() > 8) {
            throw new Exception("Warehouse value must be valid and less than or equal to 8 characters.");
        }

        if(request.getrStatus().length() != 1 || !("A".equals(request.getrStatus()) || "I".equals(request.getrStatus()))) {
            throw new Exception("Record Status must be provided. A - Create or update active record, I - delete request");
        }

    }
    private String processClauseToCommonRIRelations(RICriteriaRelationRequestDTO request) throws Exception {
        StringBuilder messagesToTheCaller = new StringBuilder();
        List<String> buList = new ArrayList<>();
        buList.add(request.getBusinessUnit());
        Date now = isNull(request.getTransactionDate()) ? dateUtils.getCurrentUTCDate() : request.getTransactionDate();

        List<GClauseCode> clauseCodes = gClauseCodeDAO.getClauseCodes(buList, request.getClauseCode());
        if(clauseCodes == null || clauseCodes.isEmpty()) {
            messagesToTheCaller.append("The clause code specified does not exist in the system. Ignoring the erroneous code :" + request.getClauseCode());
        } else {
            for (String criteriaCode : request.getCriteriaCodesList()) {
                List<RiClauseToCrit> existingRiClauseToCritList = criteriaDAO.getRiClauseToCritList(request.getClauseCode(),
                        criteriaCode, request.getWarehouse(), buList);
                /*** Deletion Handling Begins **/
                if ("I".equals(request.getrStatus())) {
                    for (RiClauseToCrit clauseToCritRecToDelete : existingRiClauseToCritList) {
                        criteriaDAO.deleteObject(clauseToCritRecToDelete);
                        RiClauseToCritExt clauseToCritExt = criteriaDAO.getRiClauseToCritExt(buList, clauseToCritRecToDelete.getRiClauseToCritPk());
                        if (clauseToCritExt != null) {
                            criteriaDAO.deleteObject(clauseToCritExt);
                        }
                    }
                    /*** Deletion Handling Ends **/
                    /*** Adding or Updating Handling Begins **/
                } else if ("A".equals(request.getrStatus())) {
                    RiCommCrit commonCriteria = criteriaDAO.getRiCriteria(buList, criteriaCode);
                    if (commonCriteria == null) {
                        messagesToTheCaller.append("The common criteria code specified does not exist in the system. Ignoring the erroneous code :" + criteriaCode);
                    }
                    if (existingRiClauseToCritList == null || existingRiClauseToCritList.isEmpty()) {
                        RiClauseToCrit relationRecord = new RiClauseToCrit();
                        relationRecord.setBusinessUnit(request.getBusinessUnit());
                        relationRecord.setClauseCode(request.getClauseCode().trim().toUpperCase());
                        relationRecord.setCritCode(criteriaCode);
                        relationRecord.setCritCodeOrder(request.getCritCodeOrder());
                        relationRecord.setWarehouse(request.getWarehouse() != null ? request.getWarehouse().trim().toUpperCase() : null);

                        criteriaDAO.saveOrUpdate(relationRecord);
                        RiClauseToCritExt relationRecordExt = new RiClauseToCritExt();
                        BeanUtils.copyProperties(relationRecord, relationRecordExt);
                        relationRecordExt.setDateRevised(now);
                        relationRecordExt.setRevisedBy("system");
                        criteriaDAO.saveOrUpdate(relationRecordExt);
                    } else {
                        for (RiClauseToCrit clauseToCritRecToUpdate : existingRiClauseToCritList) {
                            clauseToCritRecToUpdate.setCritCodeOrder(request.getCritCodeOrder());
                            clauseToCritRecToUpdate.setWarehouse(request.getWarehouse() != null ? request.getWarehouse().trim().toUpperCase() : null);
                            criteriaDAO.saveOrUpdate(clauseToCritRecToUpdate);
                            RiClauseToCritExt relationRecordExt = criteriaDAO.getRiClauseToCritExt(buList, clauseToCritRecToUpdate.getRiClauseToCritPk());
                            if (relationRecordExt != null) {
                                relationRecordExt.setDateRevised(now);
                                relationRecordExt.setRevisedBy("system");
                            } else {
                                relationRecordExt = new RiClauseToCritExt();
                                BeanUtils.copyProperties(clauseToCritRecToUpdate, relationRecordExt);
                                relationRecordExt.setDateRevised(now);
                                relationRecordExt.setRevisedBy("system");
                                criteriaDAO.saveOrUpdate(relationRecordExt);
                            }
                        }
                    }
                    /*** Adding or Updating Handling Ends **/
                } else {
                    throw new IllegalArgumentException("Invalid record status is being passed in the request");
                }
            }
        }
        return messagesToTheCaller.toString();
    }

    private String processCommodityToCommonRIRelations(RICriteriaRelationRequestDTO request) throws Exception {
        StringBuilder messagesToTheCaller = new StringBuilder();
        List<String> buList = new ArrayList<>();
        buList.add(request.getBusinessUnit());
        Date now = isNull(request.getTransactionDate()) ? dateUtils.getCurrentUTCDate() : request.getTransactionDate();
        List<GCommCode> commodityCodes = gCommCodeDAO.getCommodityCodes(request.getCommodityCode(), buList);
        if(commodityCodes == null || commodityCodes.isEmpty()) {
            messagesToTheCaller.append("The commodity code specified does not exist in the system. Ignoring the erroneous code :" + request.getCommodityCode());
        } else {
            for (String criteriaCode : request.getCriteriaCodesList()) {
                List<RiCommToCrit> existingRICommodityCodeToCritList = criteriaDAO.getRiCommodityToCritList(request.getCommodityCode(),
                        criteriaCode, request.getWarehouse(), buList);
                /*** Deletion Handling Begins **/
                if ("I".equals(request.getrStatus())) {
                    for (RiCommToCrit commodityCodeToCritRecToDelete : existingRICommodityCodeToCritList) {
                        criteriaDAO.deleteObject(commodityCodeToCritRecToDelete);
                        RiCommToCritExt commodityToCritExt = criteriaDAO.getRiCommToCritExt(buList, commodityCodeToCritRecToDelete.getRiCommToCritPk());
                        if (commodityToCritExt != null) {
                            criteriaDAO.deleteObject(commodityToCritExt);
                        }
                    }
                    /*** Deletion Handling Ends **/
                    /*** Adding or Updating Handling Begins **/
                } else if ("A".equals(request.getrStatus())) {
                    RiCommCrit commonCriteria = criteriaDAO.getRiCriteria(buList, criteriaCode);
                    if (commonCriteria == null) {
                        //throw new IllegalArgumentException("The common criteria code specified does not exist in the system. Problematic code :"+criteriaCode);
                        messagesToTheCaller.append("The common criteria code specified does not exist in the system. Ignoring the erroneous code :" + criteriaCode);
                    }
                    if (existingRICommodityCodeToCritList == null || existingRICommodityCodeToCritList.isEmpty()) {
                        RiCommToCrit relationRecord = new RiCommToCrit();
                        relationRecord.setBusinessUnit(request.getBusinessUnit());
                        relationRecord.setCommRefNum(request.getCommodityCode().trim().toUpperCase());
                        relationRecord.setCritCode(criteriaCode);
                        relationRecord.setCritCodeOrder(request.getCritCodeOrder());
                        relationRecord.setWarehouse(request.getWarehouse() != null ? request.getWarehouse().trim().toUpperCase() : null);

                        criteriaDAO.saveOrUpdate(relationRecord);
                        RiCommToCritExt relationRecordExt = new RiCommToCritExt();
                        BeanUtils.copyProperties(relationRecord, relationRecordExt);
                        relationRecordExt.setDateRevised(now);
                        relationRecordExt.setRevisedBy("system");
                        criteriaDAO.saveOrUpdate(relationRecordExt);
                    } else {
                        for (RiCommToCrit commodityToCritRecToUpdate : existingRICommodityCodeToCritList) {
                            commodityToCritRecToUpdate.setCritCodeOrder(request.getCritCodeOrder());
                            commodityToCritRecToUpdate.setWarehouse(request.getWarehouse() != null ? request.getWarehouse().trim().toUpperCase() : null);
                            criteriaDAO.saveOrUpdate(commodityToCritRecToUpdate);
                            RiCommToCritExt relationRecordExt = criteriaDAO.getRiCommToCritExt(buList, commodityToCritRecToUpdate.getRiCommToCritPk());
                            if (relationRecordExt != null) {
                                relationRecordExt.setDateRevised(now);
                                relationRecordExt.setRevisedBy("system");
                            } else {
                                relationRecordExt = new RiCommToCritExt();
                                BeanUtils.copyProperties(commodityToCritRecToUpdate, relationRecordExt);
                                relationRecordExt.setDateRevised(now);
                                relationRecordExt.setRevisedBy("system");
                                criteriaDAO.saveOrUpdate(relationRecordExt);
                            }
                        }
                    }
                    /*** Adding or Updating Handling Ends **/
                } else {
                    throw new IllegalArgumentException("Invalid record status is being passed in the request");
                }

            }
        }
        return messagesToTheCaller.toString();
    }

    private String processPartGroupToCommonRIRelations(RICriteriaRelationRequestDTO request) throws Exception {
        StringBuilder messagesToTheCaller = new StringBuilder();
        List<String> buList = new ArrayList<>();
        buList.add(request.getBusinessUnit());
        Date now = isNull(request.getTransactionDate()) ? dateUtils.getCurrentUTCDate() : request.getTransactionDate();
        GPartGroup partGroupObj = gPartGroupDAO.getPartGroup(request.getPartGroup(), buList);
        if(partGroupObj == null) {
            messagesToTheCaller.append("The part group specified does not exist in the system. Ignoring the erroneous part group :" + request.getPartGroup());
        } else {
            for (String criteriaCode : request.getCriteriaCodesList()) {
                List<RiPgrpToCrit> existingRIPartGroupToCritList = criteriaDAO.getRiPartGroupToCritList(request.getPartGroup(),
                        criteriaCode, request.getWarehouse(), buList);
                /*** Deletion Handling Begins **/
                if ("I".equals(request.getrStatus())) {
                    for (RiPgrpToCrit partGroupToCritRecToDelete : existingRIPartGroupToCritList) {
                        criteriaDAO.deleteObject(partGroupToCritRecToDelete);
                        RiPgrpToCritExt riPgrpToCritExt = criteriaDAO.getRiPgrpToCritExt(buList, partGroupToCritRecToDelete.getRiPgrpToCritPk());
                        if (riPgrpToCritExt != null) {
                            criteriaDAO.deleteObject(riPgrpToCritExt);
                        }
                    }
                    /*** Deletion Handling Ends **/
                    /*** Adding or Updating Handling Begins **/
                } else if ("A".equals(request.getrStatus())) {
                    RiCommCrit commonCriteria = criteriaDAO.getRiCriteria(buList, criteriaCode);
                    if (commonCriteria == null) {
                        messagesToTheCaller.append("The common criteria code specified does not exist in the system. Ignoring the erroneous code :" + criteriaCode);
                    }
                    if (existingRIPartGroupToCritList == null || existingRIPartGroupToCritList.isEmpty()) {
                        RiPgrpToCrit relationRecord = new RiPgrpToCrit();
                        relationRecord.setBusinessUnit(request.getBusinessUnit());
                        relationRecord.setPartGroup(request.getPartGroup().trim().toUpperCase());
                        relationRecord.setCritCode(criteriaCode);
                        relationRecord.setCritCodeOrder(request.getCritCodeOrder());
                        relationRecord.setWarehouse(request.getWarehouse() != null ? request.getWarehouse().trim().toUpperCase() : null);

                        criteriaDAO.saveOrUpdate(relationRecord);
                        RiPgrpToCritExt relationRecordExt = new RiPgrpToCritExt();
                        BeanUtils.copyProperties(relationRecord, relationRecordExt);
                        relationRecordExt.setDateRevised(now);
                        relationRecordExt.setRevisedBy("system");
                        criteriaDAO.saveOrUpdate(relationRecordExt);
                    } else {
                        for (RiPgrpToCrit partGroupToCritRecToUpdate : existingRIPartGroupToCritList) {
                            partGroupToCritRecToUpdate.setCritCodeOrder(request.getCritCodeOrder());
                            partGroupToCritRecToUpdate.setWarehouse(request.getWarehouse() != null ? request.getWarehouse().trim().toUpperCase() : null);
                            criteriaDAO.saveOrUpdate(partGroupToCritRecToUpdate);
                            RiPgrpToCritExt relationRecordExt = criteriaDAO.getRiPgrpToCritExt(buList, partGroupToCritRecToUpdate.getRiPgrpToCritPk());
                            if (relationRecordExt != null) {
                                relationRecordExt.setDateRevised(now);
                                relationRecordExt.setRevisedBy("system");
                            } else {
                                relationRecordExt = new RiPgrpToCritExt();
                                BeanUtils.copyProperties(partGroupToCritRecToUpdate, relationRecordExt);
                                relationRecordExt.setDateRevised(now);
                                relationRecordExt.setRevisedBy("system");
                                criteriaDAO.saveOrUpdate(relationRecordExt);
                            }
                        }
                    }
                    /*** Adding or Updating Handling Ends **/
                } else {
                    throw new IllegalArgumentException("Invalid record status is being passed in the request");
                }

            }
        }
        return messagesToTheCaller.toString();
    }

    public BaseDTO updateRICriteriaRelation(RICriteriaRelationRequestDTO request) throws Exception {
        BaseDTO response = null;

        validateRICriteriaRelationRequestInput(request);
        StringBuilder processingMessagesToNotify = new StringBuilder();
        if(!StringHelper.isNullorEmpty(request.getClauseCode())) {
            processingMessagesToNotify.append(processClauseToCommonRIRelations(request));
        }
        if(!StringHelper.isNullorEmpty(request.getCommodityCode())) {
            processingMessagesToNotify.append(processCommodityToCommonRIRelations(request));
        }
        if(!StringHelper.isNullorEmpty(request.getPartGroup())) {
            processingMessagesToNotify.append(processPartGroupToCommonRIRelations(request));
        }
        response = new BaseDTO();
        response.setMessageType(processingMessagesToNotify.length() > 0 ? EnumTypes.MESSAGE_TYPE.ERROR : EnumTypes.MESSAGE_TYPE.INFO);
        response.setMessage("Finished processing the RI criteria relation update request." + processingMessagesToNotify.toString());
        return response;
    }
}
