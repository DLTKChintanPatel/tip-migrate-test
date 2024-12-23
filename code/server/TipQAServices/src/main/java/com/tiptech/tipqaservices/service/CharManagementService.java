// LINT_TAG 720206D73335799191549734CC5229D2A216420CD305F2C9F2B926B1C5100088
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dao.CharManagementDAO;
import com.tiptech.tipqadatamodel.dao.CharManagementDrawingDAO;
import com.tiptech.tipqadatamodel.dao.GCharMngmntBubbleDAO;
import com.tiptech.tipqadatamodel.dao.GCharMngmntPartNumberRelDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.RiCriteriaDAO;
import com.tiptech.tipqadatamodel.domain.GCharManagement;
import com.tiptech.tipqadatamodel.domain.GCharManagementDrawing;
import com.tiptech.tipqadatamodel.domain.GCharMngmntBubbles;
import com.tiptech.tipqadatamodel.domain.GCharMngmntPartNumRel;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.IpCritRequiredTools;
import com.tiptech.tipqadatamodel.domain.IpCriteria;
import com.tiptech.tipqadatamodel.domain.IpCriteriaHist;
import com.tiptech.tipqadatamodel.domain.IpSetup;
import com.tiptech.tipqadatamodel.domain.RiCritRequiredTools;
import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.domain.RiSetup;
import com.tiptech.tipqadatamodel.dto.CharManagementAllBubblesRequestDTO;
import com.tiptech.tipqadatamodel.dto.CharManagementQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.GCharMangMentQueryDTO;
import com.tiptech.tipqadatamodel.dto.GetIpCriteriaHistAuditTrailResponseDTO;
import com.tiptech.tipqadatamodel.dto.IpSpecificCriteriaRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.FileUtils;
import com.tiptech.tipqadatamodel.util.JsonHelper;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.CharManagementActivePartNumRelListRequestDTO;
import com.tiptech.tipqaservices.dto.CharManagementActivePartNumRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CharManagementBubblesDTO;
import com.tiptech.tipqaservices.dto.CharManagementCompleteResponseDTO;
import com.tiptech.tipqaservices.dto.CharManagementDataRequestDTO;
import com.tiptech.tipqaservices.dto.CharManagementDrawingUploadRequestDTO;
import com.tiptech.tipqaservices.dto.CharManagementPartNumbersDTO;
import com.tiptech.tipqaservices.dto.CharManagementQueryResponseDTO;
import com.tiptech.tipqaservices.dto.CharManagementSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.ServerIpResponseDTO;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import jakarta.servlet.ServletRequest;
import java.io.IOException;
import java.sql.Blob;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.function.Function;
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
    private GCharMngmntPartNumberRelDAO gCharMngmntPartNumberRelDAO;

    @Autowired
    private CharManagementDrawingDAO charManagementDrawingDAO;

    @Autowired
    private RiCriteriaDAO riCriteriaDAO;

    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    private InspectionDAO inspectionDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private AttachmentsDAO attachmentsDAO;

    @Autowired
    private ServletRequest servletRequest;

    @Transactional
    public CharManagementSaveRequestDTO saveOrUpdateCharManagement (CharManagementSaveRequestDTO request) throws Exception {
        GCharManagement recordFromRequest = request.getCharManagement();
        GCharManagement existingRecord = charManagementDAO.getCharManagementRecord(recordFromRequest.getDrawingNo(),
                recordFromRequest.getDrawingRev(),
                recordFromRequest.getBusinessUnit());
        //TODO: Check duplication and show proper prompt
        String message = null;
        if (request.getNewRecord()) {
            if (!isNull(existingRecord)) {
                return prepareDuplicateResponse(existingRecord);
            }
            GCharManagement newRecord = new GCharManagement();
            BeanUtils.copyProperties(recordFromRequest, newRecord);
            message = prepareAndSaveRecord(newRecord, true, request.getBubbles(),
                    request.getPartNumberRelList(),request.isSavePartNumberRelList(),request.getCharManagement().getInspectionType(),request.isCompletedDrawingDeleteOrReactivate(), false);
            request.setCharManagement(charManagementDAO.getCharManagementRecord(newRecord.getDrawingNo(),
                    newRecord.getDrawingRev(), newRecord.getBusinessUnit()));
        } else {
            if (isNull(existingRecord)) {
                existingRecord = charManagementDAO.getCharManagementRecordByPk(recordFromRequest.getgCharManagementPk());
            }
            if (!isNull(existingRecord) && existingRecord.getgCharManagementPk() != recordFromRequest.getgCharManagementPk()) {
                return prepareDuplicateResponse(existingRecord);
            }
            BeanUtils.copyProperties(recordFromRequest, existingRecord,"revision");
            message = prepareAndSaveRecord(existingRecord, false, request.getBubbles(),
                    request.getPartNumberRelList(),request.isSavePartNumberRelList(),request.getCharManagement().getInspectionType(),request.isCompletedDrawingDeleteOrReactivate(), request.isDeleting());
            request.setCharManagement(existingRecord);
        }
        request.setBubbles(gCharMngmntBubbleDAO.getCharManagementBubbles(request.getCharManagement().getgCharManagementPk(),
                request.getCharManagement().getBusinessUnit()));
        request.setPartNumberRelList(gCharMngmntPartNumberRelDAO.getCharManagementPartNumberRelList(request.getCharManagement().getgCharManagementPk()));
        if (!isNullorEmpty(message)) {
            request.setMessage(message);
        }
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

    public CharManagementQueryResponseDTO getCharManagementList (CharManagementQueryRequestDTO request) throws Exception {
        CharManagementQueryResponseDTO response = new CharManagementQueryResponseDTO();
        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int) setup.getMaxRecordCount();
        int maxplus = 0;
        if (max > 0) {
            maxplus = max + 1;
        }
        boolean checkCriteria = !isNullorEmpty(request.getCritCode()) || !isNullorEmpty(request.getRefLocation());
        List<GCharMangMentQueryDTO> charManagementList = charManagementDAO.getCharManagementList(request, maxplus, checkCriteria);

	    if (checkCriteria) {
            charManagementList = filterByCritCodeRefLocation(charManagementList, request.getCritCode(), request.getRefLocation());
        }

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
    @Transactional
    public String prepareAndSaveRecord(GCharManagement record, boolean newRecord, List<GCharMngmntBubbles> bubblesList,
                                       List<GCharMngmntPartNumRel> partNumbersToSave, Boolean savePartNumberRelList,
                                       String moduleType,boolean completedDrawingDeleteOrReactivate, boolean isDeleting) throws Exception {
        Date curDate = dateUtils.getCurrentUTCDate();
        record.setRevision(newRecord ? 1L : (record.getRevision() + 1L));
        record.setWhoModified(userInfo.getLoginId());
        record.setDateModified(curDate);
        List<GCharMngmntBubbles> bubblesToSave = new ArrayList<>();
        if (!isNull(bubblesList) && !bubblesList.isEmpty()) {
            for (GCharMngmntBubbles bubble : bubblesList) {
                bubblesToSave.add(prepareBubbleToSave(bubble, curDate, record.getInspectionType()));
            }
        }
        if (completedDrawingDeleteOrReactivate) {
            deactivateOrReactivateCritRecordList(record,moduleType);
        }
        return charManagementDAO.saveOrUpdateCharManagement(record, newRecord, bubblesToSave,partNumbersToSave,savePartNumberRelList, isDeleting);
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
        List<GCharMngmntBubbles> bubblesList = request.getBubbles();
        List<GCharMngmntPartNumRel> charMngmntPartNumRel = gCharMngmntPartNumberRelDAO.getCharManagementPartNumberRelList(record.getgCharManagementPk());
        Map<Long, GCharMngmntPartNumRel> charMngmntPartNumRelMap = charMngmntPartNumRel.stream()
                .collect(Collectors.toMap(GCharMngmntPartNumRel::getgCharMngmntPartNumRelPk, Function.identity()));
        if (EnumTypes.CHAR_MANAGEMENT_MODULES.RI.getValue().equals(request.getModuleType())) {
            response = createRiCriteriaRecords(session, bubblesList, record, curDate, charMngmntPartNumRelMap);
        } else {
            response = createIpCriteriaRecords(session, bubblesList, record, curDate, charMngmntPartNumRelMap);
        }
        if (isNullorEmpty(response.getMessage())) {
            record.setRevision(record.getRevision() + 1L);
            record.setWhoModified(userInfo.getLoginId());
            record.setDateModified(dateUtils.getCurrentUTCDate());
            record.setIsComplete("T");
            charManagementDAO.saveOrUpdateCharManagement(session, record, false, null,null,false);
        }
        response.setCharManagement(record);
        response.setBubbles(gCharMngmntBubbleDAO.getCharManagementBubbles(request.getCharManagement().getgCharManagementPk(),
                request.getCharManagement().getBusinessUnit()));
        return response;
    }

    private CharManagementCompleteResponseDTO createRiCriteriaRecords(Session session, List<GCharMngmntBubbles> bubblesList,
                                                     GCharManagement record, Date curDate,
                                                                      Map<Long,GCharMngmntPartNumRel> charMngmntPartNumRelMap) throws Exception {
        CharManagementCompleteResponseDTO response = new CharManagementCompleteResponseDTO();
        RiSetup riSetup = riCriteriaDAO.getRiSetup(record.getBusinessUnit());
        List<Long> critSnList = new ArrayList<>();
        bubblesList = bubblesList.stream()
                .sorted(Comparator.comparingLong(GCharMngmntBubbles::getBubbleNo)).collect(Collectors.toList());
        if (!isNull(bubblesList) && !bubblesList.isEmpty()) {
            for (GCharMngmntBubbles bubble : bubblesList) {
                JsonNode critRows = JsonHelper.stringToJSON(bubble.getCritRecordList());
                JsonNode propertiesRows = JsonHelper.stringToJSON(bubble.getCharDimProperties());

                for (int i = 0; i < critRows.size(); i++) {
                    JsonNode critRow = critRows.get(i);
                    if ("H".equals(bubble.getBubbleType()) || "C".equals(bubble.getBubbleState())) {
                        if (critRow.has("savedCritSnList")) {
                            JsonNode savedCritSns = critRow.get("savedCritSnList");
                            for (int j = 0; j < savedCritSns.size(); j++) {
                                critSnList.add(savedCritSns.get(j).asLong());
                            }
                        }
                        continue;
                    }
                    JsonNode property = propertiesRows.get(i);
                    JsonNode critCode = critRow.get("critCode");
                    RiCriteria riCriteria;
                    riCriteria = new RiCriteria();
                    BeanUtils.copyProperties(record, riCriteria);
                    riCriteria.setCritCode(critCode.asText());
                    riCriteria.setCharDimensionPropertiesClob(StringHelper.stringToClob(property.toString()));
                    riCriteria.setCritRev(1L);
                    List<RiCritRequiredTools> riCritRequiredTools = new ArrayList<>();
                    setCriteriaDefaultValues(riCriteria, null, null);
                    setRiCriteriaApproval(riCriteria, riSetup, curDate);
                    RiCriteria criteria = setValuesFromJson(critRow, riCritRequiredTools, RiCriteria.class);
                    criteria.setInstMtsn(saveMemoText(session, critRow, EnumTypes.CHAR_MANAGEMENT_MODULES.RI.getValue(), record.getBusinessUnit()));
                    PropertyHelper.copyProperties(criteria, riCriteria, PropertyHelper.getNullPropertyNames(criteria));
                    List<GCharMngmntPartNumRel> partNumRelList = getCharManagementPartNumberRelList(bubble, charMngmntPartNumRelMap);
                    List<RiCriteria> criteriaListToSave = new ArrayList<>();
                    for (GCharMngmntPartNumRel partNumRel : partNumRelList) {
                        String partNumber = partNumRel.getPartNumber();
                        String partRevision = partNumRel.getPartRevision();
                        if ("T".equals(riSetup.getIgnorePartRev())) {
                            partRevision = isNullorEmpty(riSetup.getSubstPartRev()) ? "N/A" : riSetup.getSubstPartRev();
                        }
                        if (isDuplicateRiCriteriaExist(record, partNumber, partRevision, critCode)) {
                            response.setMessage("CRITERIA_RECROD_ALREADY_EXIST_FOR_BUBBLE");
                            response.setFailedBubbleNo(bubble.getBubbleNo());
                            response.setRiCriteriaList(riCriteriaDAO.getRiSpecificCritByCritSnList(session, critSnList, record.getBusinessUnit()));
                            return response;
                        }
                        RiCriteria riCriteriaCpy = new RiCriteria();
                        BeanUtils.copyProperties(riCriteria, riCriteriaCpy);
                        riCriteriaCpy.setPartNumber(partNumber);
                        riCriteriaCpy.setPartRevision(partRevision);
                        criteriaListToSave.add(riCriteriaCpy);
                    }
                    List<Long> savedCritSNList = new ArrayList<>();
                    for(RiCriteria criteriaToSave: criteriaListToSave) {
                        riCriteriaDAO.saveRiSpecCriteria(session, criteriaToSave, riCritRequiredTools);
                        savedCritSNList.add(criteriaToSave.getCritSn());
                        critSnList.add(criteriaToSave.getCritSn());
                    }
                    JsonNode savedCritSn = JsonHelper.stringToJSON(String.valueOf(savedCritSNList));
                    ((ObjectNode) critRow).put("savedCritSnList", savedCritSn);
                    if (i == critRows.size() - 1) {
                        bubble.setBubbleState("C");
                        bubble.setCritRecordList(critRows.toString());
                        charManagementDAO.saveOrUpdateBubble(session, prepareBubbleToSave(bubble, curDate, record.getInspectionType()));
                    }
                }
            }
        }
        response.setRiCriteriaList(riCriteriaDAO.getRiSpecificCritByCritSnList(session, critSnList, record.getBusinessUnit()));
        return response;
    }

    private CharManagementCompleteResponseDTO createIpCriteriaRecords(Session session, List<GCharMngmntBubbles> bubblesList,
                                                     GCharManagement record, Date curDate, Map<Long,GCharMngmntPartNumRel> charMngmntPartNumRelMap) throws Exception {
        CharManagementCompleteResponseDTO response = new CharManagementCompleteResponseDTO();
        List<Long> critSnList = new ArrayList<>();
        IpSetup ipSetup = inspectionDAO.getIpSetup(record.getBusinessUnit());
        if (!isNull(bubblesList) && !bubblesList.isEmpty()) {
            for (GCharMngmntBubbles bubble : bubblesList) {
                JsonNode critRows = JsonHelper.stringToJSON(bubble.getCritRecordList());
                JsonNode propertiesRows = JsonHelper.stringToJSON(bubble.getCharDimProperties());

                for (int i = 0; i < critRows.size(); i++) {
                    JsonNode critRow = critRows.get(i);
                    if ("H".equals(bubble.getBubbleType()) || "C".equals(bubble.getBubbleState())) {
                        if (critRow.has("savedCritSnList")) {
                            JsonNode savedCritSns = critRow.get("savedCritSnList");
                            for (int j = 0; j < savedCritSns.size(); j++) {
                                critSnList.add(savedCritSns.get(j).asLong());
                            }
                        }
                        continue;
                    }
                    JsonNode property = propertiesRows.get(i);
                    JsonNode critCode = critRow.get("critCode");
                    IpCriteria ipCriteria = new IpCriteria();
                    List<RiCritRequiredTools> riCritRequiredTools = new ArrayList<>();
                    BeanUtils.copyProperties(record, ipCriteria);
                    ipCriteria.setCritCode(critCode.asText());
                    ipCriteria.setCharDimensionPropertiesClob(StringHelper.stringToClob(property.toString()));
                    ipCriteria.setCritRev(1L);
                    setCriteriaDefaultValues(null, ipCriteria, ipSetup);
                    setIpCriteriaApproval(ipCriteria, ipSetup, curDate);
                    removeRiNodes(critRow);
                    IpCriteria criteria = setValuesFromJson(critRow, riCritRequiredTools, IpCriteria.class);
                    criteria.setInstMtsn(saveMemoText(session, critRow, EnumTypes.CHAR_MANAGEMENT_MODULES.IP.getValue(),
                            record.getBusinessUnit()));
                    PropertyHelper.copyProperties(criteria, ipCriteria, PropertyHelper.getNullPropertyNames(criteria));
                    ipCriteria.setRequiredToolsList(convertToolsFromRiToIp(riCritRequiredTools));
                    List<GCharMngmntPartNumRel> partNumRelList = getCharManagementPartNumberRelList(bubble,charMngmntPartNumRelMap);

                    List<IpCriteria> criteriaListToSave = new ArrayList<>();
                    for (GCharMngmntPartNumRel partNumRel : partNumRelList) {
                        String partNumber = partNumRel.getPartNumber();
                        String partRevision = partNumRel.getPartRevision();
                        partRevision = "T".equals(ipSetup.getIgnorePartRev()) ? ipSetup.getDfltKeyValue() : partRevision;
                        if(!checkDuplicateIpCriteria(record, critCode.asText(), ipSetup, partNumber, partRevision)){
                            response.setMessage("CRITERIA_RECROD_ALREADY_EXIST_FOR_BUBBLE");
                            response.setFailedBubbleNo(bubble.getBubbleNo());
                            response.setIpCriteriaList(inspectionDAO.getIpSpecificCritByCritSnList(session, critSnList, record.getBusinessUnit()));
                            return response;
                        }
                        IpCriteria criteriaCpy = new IpCriteria();
                        BeanUtils.copyProperties(ipCriteria, criteriaCpy);
                        criteriaCpy.setPartNumber(partNumber);
                        criteriaCpy.setPartRevision(partRevision);
                        criteriaListToSave.add(criteriaCpy);
                    }
                    List<Long> savedCritSNList = new ArrayList<>();
                    for(IpCriteria criteriaToSave: criteriaListToSave) {
                        inspectionDAO.saveOnlyIpCriteria(session, criteriaToSave);
                        savedCritSNList.add(criteriaToSave.getCritSn());
                        critSnList.add(criteriaToSave.getCritSn());
                    }
                    JsonNode savedCritSn = JsonHelper.stringToJSON(String.valueOf(savedCritSNList));
                    ((ObjectNode) critRow).put("savedCritSnList", savedCritSn);
                    if (i == critRows.size() - 1) {
                        bubble.setBubbleState("C");
                        bubble.setCritRecordList(critRows.toString());
                        charManagementDAO.saveOrUpdateBubble(session, prepareBubbleToSave(bubble, curDate, record.getInspectionType()));
                    }
                }
            }
        }
        response.setIpCriteriaList(inspectionDAO.getIpSpecificCritByCritSnList(session, critSnList, record.getBusinessUnit()));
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

    private <T> T setValuesFromJson(JsonNode node, List<RiCritRequiredTools> riCritRequiredTools,
                                    Class<T> className) throws Exception {
        ObjectMapper mapper = new ObjectMapper();
        if (node.has("requiredToolsList")) {
                JsonNode tools = node.get("requiredToolsList");
                for (int i = 0; i < tools.size(); i++) {
                    JsonNode tool = tools.get(i);
                    RiCritRequiredTools reqTool = mapper.treeToValue(tool, RiCritRequiredTools.class);
                    riCritRequiredTools.add(reqTool);
                }
            ((ObjectNode) node).remove("requiredToolsList");
        }
        mapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES,false);
        T criteria = mapper.treeToValue(node, className);
        return criteria;
    }

    private boolean checkDuplicateIpCriteria(GCharManagement record, String critCode, IpSetup ipSetup, String partNumber,String partRevision) {
        IpSpecificCriteriaRequestDTO critRequest = new IpSpecificCriteriaRequestDTO();
        critRequest.setCritCode(critCode);
        critRequest.setOperationCode(record.getOperationCode());
        critRequest.setProcessCode(record.getProcessCode());
        critRequest.setStepOrder(record.getStepOrder());
        critRequest.setStepOrderSub(record.getStepOrderSub());
        critRequest.setCustomer(record.getCustomerNumber());
        critRequest.setPartNumber(partNumber);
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
        GetIpCriteriaHistAuditTrailResponseDTO critList = inspectionDAO.getSpecificCrit(critRequest, true, null);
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

    private GCharMngmntBubbles prepareBubbleToSave(GCharMngmntBubbles bubble, Date curDate, String moduleType) throws Exception {
        bubble.setRevision(bubble.getgCharMngmntBubblesPk() == 0L ? 1L : bubble.getRevision() + 1L);
        bubble.setWhoModified(userInfo.getLoginId());
        bubble.setDateModified(curDate);
        if ("I".equals(bubble.getrStatus())) {
            JsonNode critRows = JsonHelper.stringToJSON(bubble.getCritRecordList());
            for (int i = 0; i < critRows.size(); i++) {
                JsonNode critRow = critRows.get(i);
                if (critRow.has("attachmentGrpViewable")) {
                    attachmentsDAO.deleteHardAttachments(moduleType, critRow.get("attachmentGrpViewable").asLong(),
                            bubble.getBusinessUnit());
                }
            }
        }
        return bubble;
    }

    private CharManagementSaveRequestDTO prepareDuplicateResponse(GCharManagement record) throws Exception {
        CharManagementSaveRequestDTO response = new CharManagementSaveRequestDTO();
        response.setMessage("DUPLICATE_CHAR_MANAGEMENT_RECORD_EXISTS");
        response.setCharManagement(record);
        response.setBubbles(gCharMngmntBubbleDAO.getCharManagementBubbles(record.getgCharManagementPk(),
                record.getBusinessUnit()));
        return response;
    }

    private List<IpCritRequiredTools> convertToolsFromRiToIp(List<RiCritRequiredTools> riCritRequiredTools) {
        List<IpCritRequiredTools> ipCritRequiredTools = new ArrayList<>();
        if (!isNull(riCritRequiredTools) && !riCritRequiredTools.isEmpty()) {
            for (RiCritRequiredTools tool : riCritRequiredTools) {
                IpCritRequiredTools ipTool = new IpCritRequiredTools();
                BeanUtils.copyProperties(tool, ipTool);
                ipCritRequiredTools.add(ipTool);
            }
        }
        return ipCritRequiredTools;
    }

    private Long saveMemoText(Session session, JsonNode node, String moduleType, String businessUnit) throws Exception {
        if (node.has("instText")) {
            return memosDAO.updateMemo(session, moduleType, node.get("instText").asText(), businessUnit, 0L);
        }
        return null;
    }

    private void removeRiNodes(JsonNode critRow) {
        String[] nodesToRemove = {"periodicInsp", "sourceInsp", "appliesToCertify"};
        for (String node : nodesToRemove) {
            if (critRow.has(node)) {
                ((ObjectNode) critRow).remove(node);
            }
        }
    }

    public CharManagementPartNumbersDTO getCharManagementPartNumberRelList(CharManagementDataRequestDTO request) throws Exception {
        CharManagementPartNumbersDTO response = new CharManagementPartNumbersDTO();
        response.setPartNumberList(gCharMngmntPartNumberRelDAO.getCharManagementPartNumberRelList(request.getCharManagementPk()));
        return response;
    }

    public List<GCharMngmntPartNumRel> getCharManagementPartNumberRelList(GCharMngmntBubbles bubble, Map<Long, GCharMngmntPartNumRel> charMngmntPartNumRelMap) throws Exception {
        JsonNode bubbleAdditionalProperties = JsonHelper.stringToJSON(bubble.getBubbleAdditionalProperties());
        String selectedPartNumberPkListFieldName = "selectedPartNumberPkList";
        List<GCharMngmntPartNumRel> partNumRelList = new ArrayList<>();
        if(bubbleAdditionalProperties.has(selectedPartNumberPkListFieldName)) {
            JsonNode selectedPartNumberPkList = JsonHelper.stringToJSON(
                    String.valueOf(bubbleAdditionalProperties.get(selectedPartNumberPkListFieldName))
            );
            for (int partNumPKIndx = 0; partNumPKIndx < selectedPartNumberPkList.size(); partNumPKIndx++) {
                JsonNode partNumPk = selectedPartNumberPkList.get(partNumPKIndx);
                long pk = partNumPk.asLong();
                if (charMngmntPartNumRelMap.containsKey(pk)) {
                    partNumRelList.add(charMngmntPartNumRelMap.get(pk));
                }
            }
        }
        return partNumRelList;
    }

    public boolean isDuplicateRiCriteriaExist(GCharManagement record, String partNumber, String partRevision, JsonNode critCode) {
        RiCriteria riCriteria = riCriteriaDAO.getRiSpecificCrit(critCode.asText(), partNumber, record.getSupplier(),
                partRevision, record.getCustomerNumber(), record.getSiteCode(), record.getManufacturer(),
                record.getPoNumber(), record.getPoLine(), record.getBusinessUnit(), null);
        if (!isNull(riCriteria)) {
            return true;
        } else {
            return false;
        }
    }

    public List<GCharMangMentQueryDTO> filterByCritCodeRefLocation(List<GCharMangMentQueryDTO> charManagementList, String critCode, String refLocation) {
        Set<GCharMangMentQueryDTO> resultSet = new HashSet<>();

        charManagementList.stream().forEach(record -> {
            try {
                if (!isNullorEmpty(record.getCritRecordList()) && recordMatchesCriteriaQuery(record.getCritRecordList(), critCode, refLocation)) {
                    record.setCritRecordList(null);
                    resultSet.add(record);
                }
            } catch (Exception e) {
                throw new RuntimeException(e);
            }
        });
        return new ArrayList<>(resultSet);
    }

    boolean recordMatchesCriteriaQuery(String critRecordList, String critCode, String refLocation) throws Exception {
        JsonNode critRows = JsonHelper.stringToJSON(critRecordList);

        for (int i = 0; i < critRows.size(); i++) {
            JsonNode critRow = critRows.get(i);
            if (!isNullorEmpty(critCode) && critRow.has("critCode") &&
                    matchStrings(critCode, critRow.get("critCode").asText(""))) {
                return true;
            }
            if (!isNullorEmpty(refLocation) && critRow.has("referenceLocation") &&
                    matchStrings(refLocation, critRow.get("referenceLocation").asText(""))) {
                return true;
            }
        }
        return false;
    }

    boolean matchStrings(String string1, String string2) {
        if (string1.contains("%") || string1.contains("_")) {
            string1 = string1.replace(".", "\\.").replace("*", "\\*");
            string1 = string1.replace("_", ".").replace("%", ".*");
            return string2.matches(string1);
        } else {
            return string1.equals(string2);
        }
    }
    public CharManagementActivePartNumRelListResponseDTO getActivePartNumberRelList(CharManagementActivePartNumRelListRequestDTO req) throws Exception {
        CharManagementActivePartNumRelListResponseDTO response = new CharManagementActivePartNumRelListResponseDTO();
        List<GCharMngmntPartNumRel> activePartNumRelList = gCharMngmntPartNumberRelDAO.getCharManagementActivePartNumberRelList(req.getgCharManagementPkList());
        response.setActivePartNumRelList(activePartNumRelList);
        return response;
    }
    public CharManagementBubblesDTO getCharManagementAllBubbleList(CharManagementAllBubblesRequestDTO request) throws Exception {
        CharManagementBubblesDTO response = new CharManagementBubblesDTO();
        response.setBubblesList(gCharMngmntBubbleDAO.getCharManagementBubblesList(request.getgCharManagementPkList(),
                request.getBusinessUnit()));
        return response;
    }
    @Transactional
    public void deactivateOrReactivateCritRecordListForBubble(Session session,GCharMngmntBubbles bubble, GCharManagement record, String moduleType) throws Exception {
        JsonNode critRows = JsonHelper.stringToJSON(bubble.getCritRecordList());
        for (int i = 0; i < critRows.size(); i++) {
            JsonNode critRow = critRows.get(i);
            if (critRow.has("savedCritSnList")) {
                List<Long> critSnList = new ArrayList<>();
                JsonNode savedCritSns = critRow.get("savedCritSnList");
                for (int j = 0; j < savedCritSns.size(); j++) {
                    critSnList.add(savedCritSns.get(j).asLong());
                }
                if (EnumTypes.CHAR_MANAGEMENT_MODULES.RI.getValue().equals(moduleType)) {
                    reactivateOrDeactivateRICritList(session,critSnList,record);
                } else {
                    reactivateOrDeactivateIPCritList(session,critSnList,record);
                }
            }
        }
    }
    public void reactivateOrDeactivateRICritList(Session session,List<Long> critSnList, GCharManagement record) {
        List<RiCriteria> riCriteriaList = riCriteriaDAO.getRiSpecificCritByCritSnList(session,critSnList,record.getBusinessUnit());
        for (RiCriteria riCriteria : riCriteriaList) {
            riCriteria.setRStatus(record.getrStatus());
            riCriteria.setCritRev(riCriteria.getCritRev() + 1);
            riCriteria.setWhoModified(userInfo.getLoginId());
        }
    }
    public void reactivateOrDeactivateIPCritList(Session session,List<Long> critSnList, GCharManagement record) throws Exception {
        if ("I".equals(record.getrStatus())) {
            List<IpCriteria> ipCriteriaList = inspectionDAO.getIpSpecificCritByCritSnList(session, critSnList, record.getBusinessUnit());
            for (IpCriteria ipCriteria : ipCriteriaList) {
                IpCriteriaHist ipCriteriatHist = new IpCriteriaHist();
                PropertyHelper.copyProperties( ipCriteria, ipCriteriatHist, PropertyHelper.getNullPropertyNames( ipCriteria ) );
                ipCriteriatHist.setCritRev(ipCriteriatHist.getCritRev() + 1L);
                ipCriteriatHist.setWhoModified(userInfo.getLoginId());
                inspectionDAO.deleteIpCriteria(ipCriteria);
                ipCriteriatHist.setIpCriteriaHistPk(0);
                inspectionDAO.saveIpCriteriaHist(ipCriteriatHist);
            }
        } else {
            List<IpCriteriaHist> ipCriteriaHistList = inspectionDAO.getIpSpecificCritHistByCritSnList(session, critSnList, record.getBusinessUnit());
            for (IpCriteriaHist ipCriteriaHist : ipCriteriaHistList) {
                IpCriteria ipCriteria = new IpCriteria();
                PropertyHelper.copyProperties( ipCriteriaHist, ipCriteria, PropertyHelper.getNullPropertyNames( ipCriteriaHist ) );
                ipCriteria.setCritRev(ipCriteria.getCritRev() + 1L);
                ipCriteria.setWhoModified(userInfo.getLoginId());
                ipCriteria.setIpCriteriaPk(0);
                inspectionDAO.saveIpCriteriaAndHist(ipCriteria,false,null,null);
            }
        }
    }
    @Transactional
    public void deactivateOrReactivateCritRecordList(GCharManagement record, String moduleType) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        List<GCharMngmntBubbles> bubbles = gCharMngmntBubbleDAO.getCharManagementBubbles(record.getgCharManagementPk(),
                record.getBusinessUnit());
        for (GCharMngmntBubbles bubble : bubbles) {
            deactivateOrReactivateCritRecordListForBubble(session,bubble,record,moduleType);
        }
    }

    public ServerIpResponseDTO getServerIp() {
        ServerIpResponseDTO response = new ServerIpResponseDTO();
        response.setIpAddress(servletRequest.getLocalAddr());
        response.setPort(servletRequest.getLocalPort());
        response.setName(servletRequest.getLocalName());
        return response;
    }
}
