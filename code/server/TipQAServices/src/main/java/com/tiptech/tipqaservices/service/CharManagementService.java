// LINT_TAG 4B7F8D4B11C0B23FDF21906F8D20CFAC598352CDF7D6A87767505B6526428DEC
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.tiptech.tipqadatamodel.dao.CharManagementDAO;
import com.tiptech.tipqadatamodel.dao.CharManagementDrawingDAO;
import com.tiptech.tipqadatamodel.dao.GCharMngmntBubbleDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.RiCriteriaDAO;
import com.tiptech.tipqadatamodel.domain.GCharManagement;
import com.tiptech.tipqadatamodel.domain.GCharManagementDrawing;
import com.tiptech.tipqadatamodel.domain.GCharMngmntBubbles;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.IpCriteria;
import com.tiptech.tipqadatamodel.domain.IpSetup;
import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.domain.RiSetup;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GCharMngmntBubbleResultDTO;
import com.tiptech.tipqadatamodel.dto.GetIpCriteriaHistAuditTrailResponseDTO;
import com.tiptech.tipqadatamodel.dto.IpSpecificCriteriaRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.FileUtils;
import com.tiptech.tipqadatamodel.util.JsonHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.CharManagementBubblesDTO;
import com.tiptech.tipqaservices.dto.CharManagementDataRequestDTO;
import com.tiptech.tipqaservices.dto.CharManagementDrawingUploadRequestDTO;
import com.tiptech.tipqaservices.dto.CharManagementQueryRequestDTO;
import com.tiptech.tipqaservices.dto.CharManagementQueryResponseDTO;
import com.tiptech.tipqaservices.dto.CharManagementSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CriteriaSaveListRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.CharManagementCompleteResponseDTO;
import org.hibernate.SessionFactory;
import org.hibernate.Session;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.math.BigDecimal;
import java.sql.Blob;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Service(value = "CharManagementService")
public class CharManagementService {

    @Autowired
    SessionFactory sessionFactory;

    @Autowired
    private CharManagementDAO charManagementDAO;

    @Autowired
    private GCharMngmntBubbleDAO gCharMngmntBubbleDAO;

    @Autowired
    private CharManagementDrawingDAO charManagementDrawingDAO;

    @Autowired
    private RiCriteriaDAO riCriteriaDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private InspectionDAO inspectionDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private GSetupDAO gSetupDAO;

    public CharManagementSaveRequestDTO saveOrUpdateCharManagement (CharManagementSaveRequestDTO request) throws Exception {
        GCharManagement recordFromRequest = request.getCharManagement();
        GCharManagement existingRecord = charManagementDAO.getCharManagementRecord(recordFromRequest.getDrawingNo(),
                recordFromRequest.getDrawingRev(), recordFromRequest.getPartNumber(), recordFromRequest.getPartRevision(),
                recordFromRequest.getBusinessUnit());

        //TODO: Check duplication and show proper prompt
        if (request.getNewRecord()) {
            if (!isNull(existingRecord)) {
                return prepareDuplicateResponse(existingRecord);
            }
            GCharManagement newRecord = new GCharManagement();
            BeanUtils.copyProperties(recordFromRequest, newRecord);
            prepareAndSaveRecord(newRecord, true, request.getBubbles());
            request.setCharManagement(charManagementDAO.getCharManagementRecord(newRecord.getDrawingNo(),
                    newRecord.getDrawingRev(), newRecord.getPartNumber(), newRecord.getPartRevision(), newRecord.getBusinessUnit()));
        } else {
            if (isNull(existingRecord)) {
                existingRecord = charManagementDAO.getCharManagementRecordByPk(recordFromRequest.getgCharManagementPk());
            }
            if (!isNull(existingRecord) && existingRecord.getgCharManagementPk() != recordFromRequest.getgCharManagementPk()) {
                return prepareDuplicateResponse(existingRecord);
            }
            BeanUtils.copyProperties(recordFromRequest, existingRecord);
            prepareAndSaveRecord(existingRecord, false, request.getBubbles());
            request.setCharManagement(existingRecord);
        }
        request.setBubbles(gCharMngmntBubbleDAO.getCharManagementBubbles(request.getCharManagement().getgCharManagementPk(),
                request.getCharManagement().getBusinessUnit()));
        return request;
    }

    public void uploadCharManagementDrawing(MultipartFile file, CharManagementDrawingUploadRequestDTO request) throws IOException, SQLException {
        GCharManagementDrawing newDrawing = new GCharManagementDrawing();
        newDrawing.setFileName(request.getFileName());
        newDrawing.setgCharManagementPk(request.getCharManagementPk());
        newDrawing.setBusinessUnit(request.getBusinessUnit());
        newDrawing.setWhoModified(userInfo.getLoginId());
        newDrawing.setDateModified(dateUtils.getCurrentUTCDate());
        byte[] bytes = file.getBytes();
        Blob blob = null;
        if (bytes != null) {
            blob = new javax.sql.rowset.serial.SerialBlob( bytes );
        }
        newDrawing.setDrawingFile(blob);
        charManagementDrawingDAO.saveObject(newDrawing);
    }

    public CharManagementQueryResponseDTO getCharManagementList (CharManagementQueryRequestDTO request) {
        CharManagementQueryResponseDTO response = new CharManagementQueryResponseDTO();
        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int) setup.getMaxRecordCount();
        int maxplus = 0;
        if (max > 0) {
            maxplus = max + 1;
        }
        List<GCharManagement> charManagementList = charManagementDAO.getCharManagementList(request.getDrawingNo(), request.getDrawingRev(),
                request.getPartNumber(), request.getrStatus(), request.getBusinessUnit(), maxplus);

        if (charManagementList != null && max > 0 && charManagementList.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
            charManagementList.subList(max, charManagementList.size()).clear();
        }
        response.setCharManagementList(charManagementList);
        return response;
    }

    public ReportResponseDTO getCharManagementDrawingFile (CharManagementDataRequestDTO request) throws SQLException {
        GCharManagementDrawing drawing = charManagementDrawingDAO.getCharManagementDrawing(request.getCharManagementPk());
        ReportResponseDTO resultDTO = new ReportResponseDTO();
        resultDTO.setAttachment(FileUtils.convertBlobToBytesAndFreeBlob(drawing.getDrawingFile()));
        resultDTO.setFilename(drawing.getFileName());
        return resultDTO;
    }

    private void prepareAndSaveRecord (GCharManagement record, boolean newRecord, List<GCharMngmntBubbleResultDTO> bubblesList) throws Exception {
        Date curDate = dateUtils.getCurrentUTCDate();
        record.setRevision(newRecord ? 1L : record.getRevision() + 1L);
        record.setWhoModified(userInfo.getLoginId());
        record.setDateModified(curDate);
        List<GCharMngmntBubbles> bubblesToSave = new ArrayList<>();
        if (!isNull(bubblesList) && !bubblesList.isEmpty()) {
            for (GCharMngmntBubbleResultDTO bubble : bubblesList) {
                bubblesToSave.add(prepareBubbleToSave(bubble, curDate));
            }
        }
        charManagementDAO.saveOrUpdateCharManagement(record, newRecord, bubblesToSave);
    }

    public CharManagementBubblesDTO getCharManagementBubbleList(CharManagementDataRequestDTO request) throws Exception {
        CharManagementBubblesDTO response = new CharManagementBubblesDTO();
        response.setBubblesList(gCharMngmntBubbleDAO.getCharManagementBubbles(request.getCharManagementPk(),
                request.getBusinessUnit()));
        return response;
    }

    @Transactional
    public CharManagementCompleteResponseDTO completeCharManagement(CharManagementSaveRequestDTO request) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        CharManagementCompleteResponseDTO response;
        Date curDate = dateUtils.getCurrentUTCDate();
        GCharManagement record = request.getCharManagement();
        List<GCharMngmntBubbleResultDTO> bubblesList = request.getBubbles();

        if ("RI".equals(request.getModuleType())) {
            response = createRiCriteriaRecords(session, bubblesList, record, curDate);
        } else {
            response = createIpCriteriaRecords(session, bubblesList, record, curDate);
        }
        if (isNullorEmpty(response.getMessage())) {
            record.setRevision(record.getRevision() + 1L);
            record.setWhoModified(userInfo.getLoginId());
            record.setDateModified(dateUtils.getCurrentUTCDate());
            record.setIsComplete("T");
            charManagementDAO.saveOrUpdateCharManagement(session, record, false, null);
        }
        response.setCharManagement(record);
        response.setBubbles(gCharMngmntBubbleDAO.getCharManagementBubbles(request.getCharManagement().getgCharManagementPk(),
                request.getCharManagement().getBusinessUnit()));
        return response;
    }

    private CharManagementCompleteResponseDTO createRiCriteriaRecords(Session session, List<GCharMngmntBubbleResultDTO> bubblesList,
                                                     GCharManagement record, Date curDate) throws Exception {
        CharManagementCompleteResponseDTO response = new CharManagementCompleteResponseDTO();
        List<RiCriteria> criteriaList = new ArrayList<>();
        Map<String, Long> criteriaToBubble = new HashMap<>();
        RiSetup riSetup = riCriteriaDAO.getRiSetup(record.getBusinessUnit());
        bubblesList = bubblesList.stream()
                .sorted(Comparator.comparingLong(GCharMngmntBubbleResultDTO::getBubbleNo)).collect(Collectors.toList());
        if (!isNull(bubblesList) && !bubblesList.isEmpty()) {
            for (GCharMngmntBubbleResultDTO bubble : bubblesList) {
                if ("H".equals(bubble.getBubbleType()) || "C".equals(bubble.getBubbleState())) {
                    continue;
                }
                JsonNode critRows = JsonHelper.stringToJSON(bubble.getCharDimPropertiesString());

                for (int i = 0; i < critRows.size(); i++) {
                    JsonNode critRow = critRows.get(i);
                    JsonNode critCode = critRow.get("critCode");
                    RiCriteria riCriteria;
                    String partRevision = record.getPartRevision();
                    if ("T".equals(riSetup.getIgnorePartRev())) {
                        partRevision = isNullorEmpty(riSetup.getSubstPartRev()) ? "N/A" : riSetup.getSubstPartRev();
                    }
                    riCriteria = riCriteriaDAO.getRiSpecificCrit(critCode.asText(),record.getPartNumber(), record.getSupplier(),
                            partRevision, record.getCustomerNumber(), record.getSiteCode(), record.getManufacturer(),
                            record.getPoNumber(), record.getPoLine(), record.getBusinessUnit());
                    if(!isNull(riCriteria)){
                        response.setMessage("CRITERIA_RECROD_ALREADY_EXIST_FOR_BUBBLE");
                        response.setFailedBubbleNo(bubble.getBubbleNo());
                        return response;
                    }
                    riCriteria = new RiCriteria();
                    BeanUtils.copyProperties(record, riCriteria);
                    riCriteria.setPartRevision(partRevision);
                    riCriteria.setCritCode(critCode.asText());
                    riCriteria.setCharDimensionPropertiesClob(StringHelper.stringToClob(critRow.toString()));
                    riCriteria.setCritRev(1L);
                    setValuesFromJson(riCriteria, null, critRow, record.getBusinessUnit());
                    setCriteriaDefaultValues(riCriteria, null, null);
                    setRiCriteriaApproval(riCriteria, riSetup, curDate);
                    riCriteriaDAO.saveRiSpecCriteria(session, riCriteria);
                    criteriaToBubble.put(riCriteria.getCritCode(), bubble.getBubbleNo());
                    if (i == 0) {
                        bubble.setBubbleState("C");
                        charManagementDAO.saveOrUpdateBubble(session, prepareBubbleToSave(bubble, curDate));
                    }
                    criteriaList.add(riCriteria);
                }
            }
        }
        response.setRiCriteriaList(criteriaList);
        response.setCriteriaToBubbleMap(criteriaToBubble);
        return response;
    }

    private CharManagementCompleteResponseDTO createIpCriteriaRecords(Session session, List<GCharMngmntBubbleResultDTO> bubblesList,
                                                     GCharManagement record, Date curDate) throws Exception {
        CharManagementCompleteResponseDTO response = new CharManagementCompleteResponseDTO();
        List<IpCriteria> criteriaList = new ArrayList<>();
        Map<String, Long> criteriaToBubble = new HashMap<>();
        IpSetup ipSetup = inspectionDAO.getIpSetup(record.getBusinessUnit());
        if (!isNull(bubblesList) && !bubblesList.isEmpty()) {
            for (GCharMngmntBubbleResultDTO bubble : bubblesList) {
                if ("H".equals(bubble.getBubbleType())) {
                    continue;
                }
                JsonNode critRows = JsonHelper.stringToJSON(bubble.getCharDimPropertiesString());

                for (int i = 0; i < critRows.size(); i++) {
                    JsonNode critRow = critRows.get(i);
                    JsonNode critCode = critRow.get("critCode");
                    String partRevision = "T".equals(ipSetup.getIgnorePartRev()) ? "N/A" : record.getPartRevision();
                    if(!checkDuplicateIpCriteria(record, critCode.asText(), ipSetup, partRevision)){
                        response.setMessage("CRITERIA_RECROD_ALREADY_EXIST_FOR_BUBBLE");
                        response.setFailedBubbleNo(bubble.getBubbleNo());
                        return response;
                    }
                    IpCriteria ipCriteria = new IpCriteria();
                    BeanUtils.copyProperties(record, ipCriteria);
                    ipCriteria.setPartRevision(partRevision);
                    ipCriteria.setCritCode(critCode.asText());
                    ipCriteria.setCharDimensionPropertiesClob(StringHelper.stringToClob(critRow.toString()));
                    ipCriteria.setCritRev(1L);
                    setValuesFromJson(null, ipCriteria, critRow, record.getBusinessUnit());
                    setCriteriaDefaultValues(null, ipCriteria, ipSetup);
                    setIpCriteriaApproval(ipCriteria, ipSetup, curDate);
                    inspectionDAO.saveOnlyIpCriteriaAndHist(session, ipCriteria, true);
                    criteriaToBubble.put(ipCriteria.getCritCode(), bubble.getBubbleNo());
                    if (i == 0) {
                        bubble.setBubbleState("C");
                        charManagementDAO.saveOrUpdateBubble(session, prepareBubbleToSave(bubble, curDate));
                    }
                    criteriaList.add(ipCriteria);
                }
            }
        }
        response.setIpCriteriaList(criteriaList);
        response.setCriteriaToBubbleMap(criteriaToBubble);
        return response;
    }

    private void setCriteriaDefaultValues(RiCriteria riCriteria, IpCriteria ipCriteria, IpSetup ipSetup) {
        RiCriteria criteria = new RiCriteria();
        if (!isNull(ipCriteria)) {
            BeanUtils.copyProperties(ipCriteria, criteria);
        } else {
            BeanUtils.copyProperties(riCriteria, criteria);
        }
        if(isNull(criteria.getPeriodicInsp())) {
            criteria.setPeriodicInsp("F");
        }
        if(isNull(criteria.getAppliesToCertify())) {
            criteria.setAppliesToCertify("F");
        }
        if(isNull(criteria.getSourceInsp())) {
            criteria.setSourceInsp("F");
        }
        if(isNull(criteria.getRStatus())) {
            criteria.setRStatus("A");
        }
        if(isNull(criteria.getMeasurementReq())) {
            criteria.setMeasurementReq("T");
        }
        if(isNull(criteria.getAccountability())) {
            criteria.setAccountability("C");
        }
        if(isNull(criteria.getToolNumbersRequired())) {
            criteria.setToolNumbersRequired("F");
        }
        if(isNull(criteria.getAllowAttributeSpecs())) {
            criteria.setAllowAttributeSpecs("F");
        }
        if(isNull(criteria.getToleranceType())) {
            criteria.setToleranceType("D");
        }
        criteria.setCritDate(dateUtils.getCurrentUTCDate());
        criteria.setWhoModified(userInfo.getLoginId());
        if (!isNull(ipCriteria)) {
            BeanUtils.copyProperties(criteria, ipCriteria);
            if (isNull(ipCriteria.getOperationCode())) {
                ipCriteria.setOperationCode(isNull(ipSetup) ? "" : ipSetup.getCleanDfltKeyValue());    //Not nullable column and legacy also supports the same by populating an empty string
            }
            if (isNull(ipCriteria.getProcessCode())) {
                ipCriteria.setProcessCode(isNull(ipSetup) ? "" : ipSetup.getCleanDfltKeyValue());    //Not nullable column and legacy also supports the same by populating an empty string
            }
            if (isNull(ipCriteria.getRework())) {
                ipCriteria.setRework("F");
            }
            if (isNull(ipCriteria.getRequireRevision())) {
                ipCriteria.setRequireRevision("F");
            }
            if (isNull(ipCriteria.getIsReviewTextRevised())) {
                ipCriteria.setIsReviewTextRevised("F");
            }
            if (isNull(ipCriteria.getPrvntIfPriorCritIncmp())) {
                ipCriteria.setPrvntIfPriorCritIncmp("F");
            }
            if (isNull(ipCriteria.getValidateAlphanumVal())) {
                ipCriteria.setValidateAlphanumVal("F");
            }
            if (isNull(ipCriteria.getConfigurationReportable())) {
                ipCriteria.setConfigurationReportable("F");
            }
        } else {
            BeanUtils.copyProperties(criteria, riCriteria);
        }
    }

    private void setValuesFromJson(RiCriteria riCriteria, IpCriteria ipCriteria, JsonNode node, String businessUnit) {
        RiCriteria criteria = new RiCriteria();
        if (!isNull(ipCriteria)) {
            BeanUtils.copyProperties(ipCriteria, criteria);
        } else {
            BeanUtils.copyProperties(riCriteria, criteria);
        }
        if (node.has("characteristic")) {
            criteria.setGdtPrimary(node.get("characteristic").asText());
        }
        if (node.has("toleranceType")) {
            criteria.setToleranceType(node.get("toleranceType").asText());
        }
        if (node.has("valueType")) {
            criteria.setMeasurementType(node.get("valueType").asText());
        }
        if (node.has("target") && !isNullorEmpty(node.get("target").asText())) {
            criteria.setTarget(new BigDecimal(node.get("target").asText()));
        }
        if (node.has("bilateralTolerance") && !isNullorEmpty(node.get("bilateralTolerance").asText())) {
            criteria.setBilateralTolerance(new BigDecimal(node.get("bilateralTolerance").asText()));
        }
        if (node.has("minimum") && !isNullorEmpty(node.get("minimum").asText())) {
            criteria.setSpecMin(new BigDecimal(node.get("minimum").asText()));
        }
        if (node.has("maximum") && !isNullorEmpty(node.get("maximum").asText())) {
            criteria.setSpecMax(new BigDecimal(node.get("maximum").asText()));
        }
        if (node.has("negativeTolerance") && !isNullorEmpty(node.get("negativeTolerance").asText())) {
            criteria.setNegativeTolerance(new BigDecimal(node.get("negativeTolerance").asText()));
        }
        if (node.has("positiveTolerance") && !isNullorEmpty(node.get("positiveTolerance").asText())) {
            criteria.setPositiveTolerance(new BigDecimal(node.get("positiveTolerance").asText()));
        }
        if (node.has("UoM") && !isNullorEmpty(node.get("UoM").asText())) {
            criteria.setUnits2(node.get("UoM").asText());
        }
        if (node.has("charOthers") && !isNullorEmpty(node.get("positiveTolerance").asText())) {
            criteria.setGdtDescription(node.get("charOthers").asText());
        }
        if (node.has("multi") && !isNullorEmpty(node.get("multi").asText())) {
            Long multi = Long.parseLong(node.get("multi").asText());
            if (multi > 1L) {
                criteria.setPreloadQtyType("S");
                criteria.setNumberRowsPerPiece(multi);
            }
        } else {
            criteria.setPreloadQtyType("1");
        }
        if (node.has("critInstruction")) {
            Long mtsn = memoService.saveMemo(!isNull(ipCriteria) ? "IP" : "RI", businessUnit, node.get("critInstruction").asText(), 0L);
            criteria.setInstMtsn(mtsn);
        }
        if (!isNull(ipCriteria)) {
            BeanUtils.copyProperties(criteria, ipCriteria);
        } else {
            BeanUtils.copyProperties(criteria, riCriteria);
        }
    }

    private boolean checkDuplicateIpCriteria(GCharManagement record, String critCode, IpSetup ipSetup, String partRevision) {
        IpSpecificCriteriaRequestDTO critRequest = new IpSpecificCriteriaRequestDTO();
        critRequest.setCritCode(critCode);
        critRequest.setOperationCode(record.getOperationCode());
        critRequest.setPartNumber(record.getPartNumber());
        critRequest.setProcessCode(record.getProcessCode());
        critRequest.setStepOrder(record.getStepOrder());
        critRequest.setStepOrderSub(record.getStepOrderSub());
        critRequest.setCustomer(record.getCustomerNumber());
        critRequest.setPartRevision(partRevision);
        critRequest.setBusinessUnit(record.getBusinessUnit());
        String dfltKeyValue = ipSetup.getDfltKeyValue();
        if(isNullorEmpty(critRequest.getPartNumber())){
            critRequest.setPartNumber(dfltKeyValue);
        }
        if(isNullorEmpty(critRequest.getOperationCode())){
            critRequest.setOperationCode(dfltKeyValue);
        }
        if(isNullorEmpty(critRequest.getProcessCode())){
            critRequest.setProcessCode(dfltKeyValue);
        }
        if(isNullorEmpty(critRequest.getCustomer())){
            critRequest.setCustomer(dfltKeyValue);
        }
        GetIpCriteriaHistAuditTrailResponseDTO critList = inspectionDAO.getSpecificCrit(critRequest, true);
        if(!isNull(critList.getIpCriteriaHistList()) &&  critList.getIpCriteriaHistList().size() > 0){
            return false;
        }
        return true;
    }

    private void setIpCriteriaApproval(IpCriteria ipCriteria, IpSetup ipSetup, Date curDate) {
        if("F".equals(ipSetup.getReqCritApproval())){
            ipCriteria.setDateApproved(curDate);
            ipCriteria.setCritStatus("A");
            ipCriteria.setApprovedBy("system");
            ipCriteria.setIsApprovedByModified("F");
            ipCriteria.setCompletedBy("system");
            ipCriteria.setDateCompleted(curDate);
        } else if(!isNull(ipCriteria.getIsApprovedByModified()) && ipCriteria.getIsApprovedByModified().equals("T")) {
            ipCriteria.setDateApproved(curDate);
            ipCriteria.setCritStatus("A");
            ipCriteria.setApprovedBy(userInfo.getLoginId());
            ipCriteria.setIsApprovedByModified("F");
        } else {
            if("T".equals(ipSetup.getReqNewCritReadyAppr())) {
                ipCriteria.setDateApproved(null);
                ipCriteria.setApprovedBy("");
                ipCriteria.setCritStatus("N");
                ipCriteria.setCompletedBy(null);
                ipCriteria.setDateCompleted(null);
            } else {
                ipCriteria.setDateApproved(null);
                ipCriteria.setCritStatus("W");
                ipCriteria.setApprovedBy(null);
                ipCriteria.setCompletedBy("system");
                ipCriteria.setDateCompleted(curDate);
            }
        }
    }

    private void setRiCriteriaApproval(RiCriteria riCriteria, RiSetup riSetup, Date curDate) {
        if("F".equals(riSetup.getReqCritApproval())){
            riCriteria.setDateApproved(curDate);
            riCriteria.setCritStatus("A");
            riCriteria.setApprovedBy("system");
            riCriteria.setIsApprovedByModified("F");
        } else if(!isNull(riCriteria.getIsApprovedByModified()) && riCriteria.getIsApprovedByModified().equals("T")) {
            riCriteria.setDateApproved(curDate);
            riCriteria.setCritStatus("A");
            riCriteria.setApprovedBy(userInfo.getLoginId());
            riCriteria.setIsApprovedByModified("F");
        } else {
            riCriteria.setDateApproved(null);
            riCriteria.setCritStatus("W");
            riCriteria.setApprovedBy(null);
        }
    }

    private GCharMngmntBubbles prepareBubbleToSave(GCharMngmntBubbleResultDTO bubble, Date curDate) throws Exception {
        GCharMngmntBubbles bubbleToSave = new GCharMngmntBubbles();
        BeanUtils.copyProperties(bubble, bubbleToSave);
        bubbleToSave.setRevision(bubbleToSave.getgCharMngmntBubblesPk() == 0L ? 1L : bubbleToSave.getRevision() + 1L);
        bubbleToSave.setWhoModified(userInfo.getLoginId());
        bubbleToSave.setDateModified(curDate);
        bubbleToSave.setBubbleLocation(StringHelper.stringToClob(bubble.getBubbleLocationString()));
        bubbleToSave.setBubbleText(StringHelper.stringToClob(bubble.getBubbleTextString()));
        bubbleToSave.setCharDimProperties(StringHelper.stringToClob(bubble.getCharDimPropertiesString()));
        return bubbleToSave;
    }

    private CharManagementSaveRequestDTO prepareDuplicateResponse(GCharManagement record) throws Exception {
        CharManagementSaveRequestDTO response = new CharManagementSaveRequestDTO();
        response.setMessage("DUPLICATE_CHAR_MANAGEMENT_RECORD_EXISTS");
        response.setCharManagement(record);
        response.setBubbles(gCharMngmntBubbleDAO.getCharManagementBubbles(record.getgCharManagementPk(),
                record.getBusinessUnit()));
        return response;
    }

    @Transactional
    public BaseDTO updateCriteriaListAttachments(CriteriaSaveListRequestDTO request) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        if (!isNull(request.getIpCriteriaList()) && !request.getIpCriteriaList().isEmpty())  {
            request.getIpCriteriaList().forEach(criteria -> {
                inspectionDAO.saveOnlyIpCriteriaAndHist(session, criteria, false);
            });
        }
        if (!isNull(request.getRiCriteriaList()) && !request.getRiCriteriaList().isEmpty())  {
            request.getRiCriteriaList().forEach(criteria -> {
                riCriteriaDAO.saveRiSpecCriteria(session, criteria);
            });
        }

        return new BaseDTO();
    }
}
