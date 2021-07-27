// LINT_TAG A864E1F1FFA223B52A67D33002FA978BB36346AA9ADC76A3DE454BFAAB67BACB
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.tiptech.tipqadatamodel.dao.CharManagementDAO;
import com.tiptech.tipqadatamodel.dao.CharManagementDrawingDAO;
import com.tiptech.tipqadatamodel.dao.GCharMngmntBubbleDAO;
import com.tiptech.tipqadatamodel.dao.RiCriteriaDAO;
import com.tiptech.tipqadatamodel.domain.GCharManagement;
import com.tiptech.tipqadatamodel.domain.GCharManagementDrawing;
import com.tiptech.tipqadatamodel.domain.GCharMngmntBubbles;
import com.tiptech.tipqadatamodel.domain.IpCriteria;
import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.domain.RiSetup;
import com.tiptech.tipqadatamodel.dto.GCharMngmntBubbleResultDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.FileUtils;
import com.tiptech.tipqadatamodel.util.JsonHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.CharManagementBubblesDTO;
import com.tiptech.tipqaservices.dto.CharManagementDataRequestDTO;
import com.tiptech.tipqaservices.dto.CharManagementDrawingUploadRequestDTO;
import com.tiptech.tipqaservices.dto.CharManagementQueryRequestDTO;
import com.tiptech.tipqaservices.dto.CharManagementQueryResponseDTO;
import com.tiptech.tipqaservices.dto.CharManagementSaveRequestDTO;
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
import java.util.Date;
import java.util.List;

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
    private ReceivingInspectionCodeMaintenanceService riCodeMaintenanceService;

    @Autowired
    private MemoService memoService;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private DateUtils dateUtils;

    public CharManagementSaveRequestDTO saveOrUpdateCharManagement (CharManagementSaveRequestDTO request) throws Exception {
        GCharManagement recordFromRequest = request.getCharManagement();
        GCharManagement existingRecord = charManagementDAO.getCharManagementRecord(recordFromRequest.getDrawingNo(),
                recordFromRequest.getDrawingRev(), recordFromRequest.getPartNumber(), recordFromRequest.getPartRevision(),
                recordFromRequest.getBusinessUnit());

        //TODO: Check duplication and show proper prompt
        if (request.getNewRecord()) {
            if (!isNull(existingRecord)) {
                request.setMessage("DUPLICATE_CHAR_MANAGEMENT_RECORD_EXISTS");
                return request;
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
                request.setMessage("DUPLICATE_CHAR_MANAGEMENT_RECORD_EXISTS");
                return request;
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
        newDrawing.setDateModified(dateUtils.getCurrentDBDate());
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
        response.setCharManagementList(charManagementDAO.getCharManagementList(request.getDrawingNo(), request.getDrawingRev(),
                request.getPartNumber(), request.getrStatus(), request.getBusinessUnit()));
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
        Date curDate = dateUtils.getCurrentDBDate();
        record.setRevision(newRecord ? 1L : record.getRevision() + 1L);
        record.setWhoModified(userInfo.getLoginId());
        record.setDateModified(curDate);
        List<GCharMngmntBubbles> bubblesToSave = new ArrayList<>();
        if (!isNull(bubblesList) && !bubblesList.isEmpty()) {
            for (GCharMngmntBubbleResultDTO bubble : bubblesList) {
                GCharMngmntBubbles bubbleToSave = new GCharMngmntBubbles();
                BeanUtils.copyProperties(bubble, bubbleToSave);
                bubbleToSave.setRevision(bubbleToSave.getgCharMngmntBubblesPk() == 0L ? 1L : bubbleToSave.getRevision() + 1L);
                bubbleToSave.setWhoModified(userInfo.getLoginId());
                bubbleToSave.setDateModified(curDate);
                bubbleToSave.setBubbleLocation(StringHelper.stringToClob(bubble.getBubbleLocationString()));
                bubbleToSave.setBubbleText(StringHelper.stringToClob(bubble.getBubbleTextString()));
                bubbleToSave.setCharDimProperties(StringHelper.stringToClob(bubble.getCharDimPropertiesString()));
                bubblesToSave.add(bubbleToSave);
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
        CharManagementCompleteResponseDTO response = new CharManagementCompleteResponseDTO();
        Date curDate = dateUtils.getCurrentDBDate();
        GCharManagement record = request.getCharManagement();
        record.setRevision(record.getRevision() + 1L);
        record.setWhoModified(userInfo.getLoginId());
        record.setDateModified(dateUtils.getCurrentDBDate());
        record.setIsComplete("T");
        List<GCharMngmntBubbleResultDTO> bubblesList = request.getBubbles();
        List<GCharMngmntBubbles> bubblesToSave = new ArrayList<>();
        if (!isNull(bubblesList) && !bubblesList.isEmpty()) {
            for (GCharMngmntBubbleResultDTO bubble : bubblesList) {
                GCharMngmntBubbles bubbleToSave = new GCharMngmntBubbles();
                BeanUtils.copyProperties(bubble, bubbleToSave);
                bubbleToSave.setBubbleLocation(StringHelper.stringToClob(bubble.getBubbleLocationString()));
                bubbleToSave.setBubbleText(StringHelper.stringToClob(bubble.getBubbleTextString()));
                bubbleToSave.setCharDimProperties(StringHelper.stringToClob(bubble.getCharDimPropertiesString()));
                bubbleToSave.setRevision(bubbleToSave.getRevision() + 1L);
                bubbleToSave.setWhoModified(userInfo.getLoginId());
                bubbleToSave.setDateModified(curDate);
                bubbleToSave.setBubbleState("A");
                bubblesToSave.add(bubbleToSave);
            }
        }
        charManagementDAO.saveOrUpdateCharManagement(session, record, false, bubblesToSave);

        if ("RI".equals(request.getModuleType())) {
            response.setRiCriteriaList(createRiCriteriaRecords(session, bubblesList, record));
        }
        return response;
    }

    private List<RiCriteria> createRiCriteriaRecords(Session session, List<GCharMngmntBubbleResultDTO> bubblesList, GCharManagement record) throws Exception {
        List<RiCriteria> criteriaList = new ArrayList<>();
        RiSetup riSetup = riCriteriaDAO.getRiSetup(record.getBusinessUnit());
        if (!isNull(bubblesList) && !bubblesList.isEmpty()) {
            for (GCharMngmntBubbleResultDTO bubble : bubblesList) {
                if ("H".equals(bubble.getBubbleType())) {
                    continue;
                }
                JsonNode critRows = JsonHelper.stringToJSON(bubble.getCharDimPropertiesString());

                for (int i = 0; i < critRows.size(); i++) {
                    JsonNode critRow = critRows.get(i);
                    JsonNode critCode = critRow.get("critCode");
                    if (!isNull(critCode) && StringHelper.isNullorEmpty(critCode.asText())) {
                        //TODO: Error
                        continue;
                    }
                    RiCriteria riCriteria;
                    riCriteria = riCriteriaDAO.getRiSpecificCrit(critCode.asText(),record.getPartNumber(), record.getSupplier(),
                            record.getPartRevision(), record.getCustomerNumber(), record.getSiteCode(), record.getManufacturer(),
                            record.getPoNumber(), record.getPoLine(), record.getBusinessUnit());
                    if(!isNull(riCriteria)){
                        //TODO: Error
                    }
                    riCriteria = new RiCriteria();
                    BeanUtils.copyProperties(record, riCriteria);
                    if ("T".equals(riSetup.getIgnorePartRev())) {
                        riCriteria.setPartRevision(StringHelper.isNullorEmpty(riSetup.getSubstPartRev()) ? "N/A" : riSetup.getSubstPartRev());
                    }
                    riCodeMaintenanceService.setRiCriteriaDefaults(riCriteria);
                    riCriteria.setCritCode(critCode.asText());
                    riCriteria.setCharDimensionPropertiesClob(StringHelper.stringToClob(critRow.toString()));
                    riCriteria.setDateApproved(null);
                    riCriteria.setCritStatus("W");
                    riCriteria.setApprovedBy(null);
                    riCriteria.setCritRev(1L);
                    riCriteria.setCritDate(dateUtils.getCurrentDBDate());
                    riCriteria.setWhoModified(userInfo.getLoginId());
                    riCriteria.setMeasurementReq("F");
                    riCriteria.setAccountability("C");
                    riCriteria.setToolNumbersRequired("F");
                    riCriteria.setAllowAttributeSpecs("F");
                    setValuesFromJson(riCriteria, null, critRow, record.getBusinessUnit());
                    riCriteriaDAO.saveRiSpecCriteria(session, riCriteria);
                    criteriaList.add(riCriteria);
                }
            }
        }
        return criteriaList;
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
        if (node.has("target") && !StringHelper.isNullorEmpty(node.get("target").asText())) {
            criteria.setTarget(new BigDecimal(node.get("target").asText()));
        }
        if (node.has("bilateralTolerance") && !StringHelper.isNullorEmpty(node.get("bilateralTolerance").asText())) {
            criteria.setBilateralTolerance(new BigDecimal(node.get("bilateralTolerance").asText()));
        }
        if (node.has("minimum") && !StringHelper.isNullorEmpty(node.get("minimum").asText())) {
            criteria.setSpecMin(new BigDecimal(node.get("minimum").asText()));
        }
        if (node.has("maximum") && !StringHelper.isNullorEmpty(node.get("maximum").asText())) {
            criteria.setSpecMax(new BigDecimal(node.get("maximum").asText()));
        }
        if (node.has("negativeTolerance") && !StringHelper.isNullorEmpty(node.get("negativeTolerance").asText())) {
            criteria.setNegativeTolerance(new BigDecimal(node.get("negativeTolerance").asText()));
        }
        if (node.has("positiveTolerance") && !StringHelper.isNullorEmpty(node.get("positiveTolerance").asText())) {
            criteria.setPositiveTolerance(new BigDecimal(node.get("positiveTolerance").asText()));
        }
        if (node.has("UoM")) {
            criteria.setUnits2(node.get("UoM").asText());
        }
        if (node.has("multi") && !StringHelper.isNullorEmpty(node.get("multi").asText())) {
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
}
