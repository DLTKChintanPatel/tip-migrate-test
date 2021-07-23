// LINT_TAG 7B283D43BBD286671CE05591E77F0A9935F39D3B5E2C6A73660687DD3E75426D
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CharManagementDAO;
import com.tiptech.tipqadatamodel.dao.CharManagementDrawingDAO;
import com.tiptech.tipqadatamodel.dao.GCharMngmntBubbleDAO;
import com.tiptech.tipqadatamodel.domain.GCharManagement;
import com.tiptech.tipqadatamodel.domain.GCharManagementDrawing;
import com.tiptech.tipqadatamodel.domain.GCharMngmntBubbles;
import com.tiptech.tipqadatamodel.dto.GCharMngmntBubbleResultDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.FileUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.CharManagementBubblesDTO;
import com.tiptech.tipqaservices.dto.CharManagementDataRequestDTO;
import com.tiptech.tipqaservices.dto.CharManagementDrawingUploadRequestDTO;
import com.tiptech.tipqaservices.dto.CharManagementQueryRequestDTO;
import com.tiptech.tipqaservices.dto.CharManagementQueryResponseDTO;
import com.tiptech.tipqaservices.dto.CharManagementSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.sql.Blob;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

import static java.util.Objects.isNull;

@Service(value = "CharManagementService")
public class CharManagementService {

    @Autowired
    private CharManagementDAO charManagementDAO;

    @Autowired
    private GCharMngmntBubbleDAO gCharMngmntBubbleDAO;

    @Autowired
    private CharManagementDrawingDAO charManagementDrawingDAO;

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
        record.setRevision(newRecord ? 1L : record.getRevision() + 1L);
        record.setWhoModified(userInfo.getLoginId());
        record.setDateModified(dateUtils.getCurrentDBDate());
        List<GCharMngmntBubbles> bubblesToSave = new ArrayList<>();
        if (!isNull(bubblesList) && !bubblesList.isEmpty()) {
            for (GCharMngmntBubbleResultDTO bubble : bubblesList) {
                GCharMngmntBubbles bubbleToSave = new GCharMngmntBubbles();
                BeanUtils.copyProperties(bubble, bubbleToSave);
                bubbleToSave.setRevision(bubbleToSave.getgCharMngmntBubblesPk() == 0L ? 1L : bubbleToSave.getRevision() + 1L);
                bubbleToSave.setWhoModified(userInfo.getLoginId());
                bubbleToSave.setDateModified(dateUtils.getCurrentDBDate());
                bubbleToSave.setBubbleLocation(StringHelper.stringToClob(bubble.getBubbleLocationString()));
                bubbleToSave.setBubbleText(StringHelper.stringToClob(bubble.getBubbleTextString()));
                bubbleToSave.setCharDimProperties(StringHelper.stringToClob(bubble.getCharDimPropertiesString()));
                bubblesToSave.add(bubbleToSave);
            }
        }
        charManagementDAO.saveOrUpdateCharManagement(record, true, bubblesToSave);
    }

    public CharManagementBubblesDTO getCharManagementBubbleList(CharManagementDataRequestDTO request) throws Exception {
        CharManagementBubblesDTO response = new CharManagementBubblesDTO();
        response.setBubblesList(gCharMngmntBubbleDAO.getCharManagementBubbles(request.getCharManagementPk(),
                request.getBusinessUnit()));
        return response;
    }
}
