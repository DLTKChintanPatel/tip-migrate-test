// LINT_TAG 77A7A1DA500AE5EE24B9FDB7F68ADAB2E9B0AAA9F0D17F67FA6679972544B867
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CharManagementDAO;
import com.tiptech.tipqadatamodel.dao.CharManagementDrawingDAO;
import com.tiptech.tipqadatamodel.domain.GCharManagement;
import com.tiptech.tipqadatamodel.domain.GCharManagementDrawing;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.FileUtils;
import com.tiptech.tipqaservices.dto.CharManagementDataRequestDTO;
import com.tiptech.tipqaservices.dto.CharManagementDrawingUploadRequestDTO;
import com.tiptech.tipqaservices.dto.CharManagementQueryRequestDTO;
import com.tiptech.tipqaservices.dto.CharManagementQueryResponseDTO;
import com.tiptech.tipqaservices.dto.CharManagementSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.sql.Blob;
import java.sql.SQLException;
import static java.util.Objects.isNull;

@Service(value = "CharManagementService")
public class CharManagementService {

    final static Logger logger = LogManager.getLogger(CommonCodeMaintService.class);

    @Autowired
    private CharManagementDAO charManagementDAO;

    @Autowired
    private CharManagementDrawingDAO charManagementDrawingDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private DateUtils dateUtils;

    public CharManagementSaveRequestDTO saveOrUpdateCharManagement (CharManagementSaveRequestDTO request) {
        GCharManagement recordFromRequest = request.getCharManagement();
        GCharManagement existingRecord = charManagementDAO.getCharManagementRecord(recordFromRequest.getDrawingNo(),
                recordFromRequest.getDrawingRev(), recordFromRequest.getPartNumber(), recordFromRequest.getPartRevision(),
                recordFromRequest.getBusinessUnit());
        if (request.getNewRecord()) {
            if (!isNull(existingRecord)) {
                request.setMessage("DUPLICATE_CHAR_MANAGEMENT_RECORD_EXISTS");
                return request;
            }
            GCharManagement newRecord = new GCharManagement();
            BeanUtils.copyProperties(recordFromRequest, newRecord);
            newRecord.setRevision(1L);
            newRecord.setrStatus("A");
            newRecord.setWhoModified(userInfo.getLoginId());
            newRecord.setDateModified(dateUtils.getCurrentDBDate());
            charManagementDAO.saveOrUpdateCharManagement(newRecord);
            request.setCharManagement(charManagementDAO.getCharManagementRecord(newRecord.getDrawingNo(),
                    newRecord.getDrawingRev(), newRecord.getPartNumber(), newRecord.getPartRevision(), newRecord.getBusinessUnit()));
        } else {
            if (!isNull(existingRecord) && existingRecord.getgCharManagementPk() != recordFromRequest.getgCharManagementPk()) {
                request.setMessage("DUPLICATE_CHAR_MANAGEMENT_RECORD_EXISTS");
                return request;
            }
            BeanUtils.copyProperties(recordFromRequest, existingRecord);
            existingRecord.setRevision(existingRecord.getRevision() + 1L);
            existingRecord.setWhoModified(userInfo.getLoginId());
            existingRecord.setDateModified(dateUtils.getCurrentDBDate());
            charManagementDAO.saveOrUpdateCharManagement(existingRecord);
            request.setCharManagement(existingRecord);
        }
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
}
