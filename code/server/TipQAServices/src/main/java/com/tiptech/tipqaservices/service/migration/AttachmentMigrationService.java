// LINT_TAG 7A44607F8122975CFA19E78C0D2B79DE4C3FD02A064B7631438142D3ADADA228
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentUpdateRequestDTO;
import com.tiptech.tipqadatamodel.enums.UpdateKind;
import com.tiptech.tipqadatamodel.util.FileUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.MigrationAttachmentDTO;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.AttachmentsService;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.File;
import java.sql.SQLException;
import java.util.List;

@Service(value = "AttachmentMigrationService")
public class AttachmentMigrationService extends BaseMigrationService {
    final String recordType = "Attachment";
    final int maxlengthForFilename = 255;

    @Autowired
    AttachmentsService attachmentsService;

    public static String getKey(long attachmentGrp, String moduleType, String businessUnit) {
        return attachmentGrp + "#" + moduleType + "#" + businessUnit;
    }

    private String getRecordDetails(MigrationAttachmentDTO record) {
        return record.getBusinessUnit() + "," + record.getModuleType() + ", " + record.getAttachmentGrp() + ", " + record.getAtSn() + ", " + record.getFilename();
    }

    public boolean exportAttachmentGrp(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                       long attachmentGrp, String moduleType, String businessUnit) throws SQLException {
        boolean success = true;
        String key = getKey(attachmentGrp, moduleType, businessUnit);
        if (!exportTracker.getAttachmentSet().contains(key) && attachmentGrp > 0) {
            try {
                AttachmentRequestDTO req = new AttachmentRequestDTO();
                req.setModuleType(moduleType);
                req.setAttachmentGrp(attachmentGrp);
                req.setBusinessUnit(businessUnit);
                req.setrStatus("A");
                List<AttachmentResponseDTO> attachmentList = attachmentsService.getAttachmentList(req);
                exportTracker.getAttachmentSet().add(key);
                String buString = "AC".equals(moduleType) ? MigrationEnums.BU_STRING.ALT_AC.getValue() : businessUnit;
                String relativeDir = getRelativeDirForAttachment(attachmentGrp, moduleType, buString);
                for (AttachmentResponseDTO attachment : attachmentList) {
                    MigrationAttachmentDTO migrationAttachmentDTO = new MigrationAttachmentDTO();
                    BeanUtils.copyProperties(attachment, migrationAttachmentDTO);
                    migrationAttachmentDTO.setModuleType(moduleType);
                    try {
                        exportSingleAttachment(resultantMigrationDTO, exportTracker, relativeDir, migrationAttachmentDTO);
                    } catch (Exception ex) {
                        exportTracker.logExportFailure(recordType, getRecordDetails(migrationAttachmentDTO), ex);
                    }
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, businessUnit + "," + moduleType + ", " + attachmentGrp, ex);
                throw ex;
            }
        }
        return success;
    }

    private String getRelativeDirForAttachment(long attachmentGrp, String moduleType, String businessUnit) {
        return MigrationEnums.BU_MIGRATION_OBJECTS.AttachmentDir.getFileName()
                + File.separator
                + businessUnit
                + File.separator
                + moduleType
                + File.separator
                + attachmentGrp;
    }

    private String getFilenameForAttachment(MigrationAttachmentDTO attachment) {
        String extension = FileUtils.getFileExtensionFromFileName(attachment.getFilename());
        return attachment.getAtSn() + "_" + attachment.getAtRev() + "." + extension;
    }

    private String getFilenameWithinLimit(String filename) {
        if (filename.length() > maxlengthForFilename) {
            String extension = FileUtils.getFileExtensionFromFileName(filename);
            if (extension.length() > maxlengthForFilename || extension.isEmpty()) {
                filename = filename.substring(0, maxlengthForFilename);
            } else {
                filename = filename.substring(0, maxlengthForFilename - 1 - extension.length()) + "." + extension; // subtracting 1 for dot(.)
            }
        }
        return filename;
    }

    private void exportSingleAttachment(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                                        String relativeDir,
                                        MigrationAttachmentDTO attachment) throws Exception {
        AttachmentResponseDTO attachmentResponseDTO = attachmentsService.getAttachment(
                convertAttachmentResponseToRequest(attachment),
                true);
        String responseFilename = attachmentResponseDTO.getFilename();
        if (!StringHelper.isNullorEmpty(responseFilename) && !responseFilename.equals(attachment.getFilename())) {
            attachment.setFilename(getFilenameWithinLimit(responseFilename));
        }

        String outputFileName = getFilenameForAttachment(attachment);

        if (attachmentResponseDTO.getAttachment() == null) {
            exportTracker.getMigrationLoggerService().warning("The attachment " + getRecordDetails(attachment) + " does not have any content.");
        } else {
            FileUtils.uploadFileToDirectory(exportTracker.getTemporaryZipDirPath(), relativeDir,
                    outputFileName, attachmentResponseDTO.getAttachment());
        }
        resultantMigrationDTO.getAttachments().add(attachment);
        exportTracker.logExportSuccess(recordType, getRecordDetails(attachment));
    }

    private AttachmentRequestDTO convertAttachmentResponseToRequest(MigrationAttachmentDTO attachment) {
        AttachmentRequestDTO requestDTO = new AttachmentRequestDTO();
        requestDTO.setBusinessUnit(attachment.getBusinessUnit());
        requestDTO.setAttachmentGrp(attachment.getAttachmentGrp());
        requestDTO.setModuleType(attachment.getModuleType());
        requestDTO.setAtSn(attachment.getAtSn());
        requestDTO.setAtRev(attachment.getAtRev());
        requestDTO.setDmsn(attachment.getDmsn());
        requestDTO.setDocRev(attachment.getDocRev());
        requestDTO.setDmsnBusinessUnit(attachment.getDmsnBusinessUnit());
        return requestDTO;
    }

    public long importAttachmentGrp(ImportTracker importTracker, long attachmentGrp, String moduleType, String srcBusinessUnit, String destinationBusinessUnit) {
        String dfltAcBuString = MigrationEnums.BU_STRING.DFLT_AC.getValue();
        String buString = "AC".equals(moduleType) ? dfltAcBuString : srcBusinessUnit;

        String key = getKey(attachmentGrp, moduleType, buString);
        long importedAttachmentGrp = 0;
        if (attachmentGrp > 0) {
            if (importTracker.getImportedAttachmentGrpMap().containsKey(key)) {
                importedAttachmentGrp = importTracker.getImportedAttachmentGrpMap().get(key);
            } else if (!importTracker.getAttachmentListByAttachmentKey().containsKey(key)) {
                importTracker.getMigrationLoggerService()
                        .warning("Skipping attachment (" + srcBusinessUnit + "," + moduleType + ", " + attachmentGrp + ") as no trace found in the imported file.");
                importedAttachmentGrp = 0;
            } else {
                List<MigrationAttachmentDTO> attachmentList = importTracker.getAttachmentListByAttachmentKey().get(key);
                for (MigrationAttachmentDTO attachment : attachmentList) {
                    try {
                        importedAttachmentGrp = importSingleAttachment(importTracker, attachment, importedAttachmentGrp, destinationBusinessUnit);
                        importTracker.logSaveSuccessful(recordType, getRecordDetails(attachment), ImportTracker.OPERATION_TYPE.INSERT);
                    } catch (Exception ex) {
                        importTracker.logException(recordType, getRecordDetails(attachment), ImportTracker.OPERATION_TYPE.INSERT, ex);
                    }
                }
            }
            importTracker.getImportedAttachmentGrpMap().put(key, importedAttachmentGrp);
        }
        return importedAttachmentGrp;
    }

    private long importSingleAttachment(ImportTracker importTracker, MigrationAttachmentDTO attachment, long importedAttachmentGrp, String destinationBusinessUnit) throws Exception {
        AttachmentUpdateRequestDTO updateReq = new AttachmentUpdateRequestDTO();
        // Setting default values for new attachment
        updateReq.setUpdateKind(UpdateKind.Insert);
        updateReq.setAtSn(0);
        updateReq.setAtRev(0);
        updateReq.setCritAttachPk(0);
        updateReq.setStoreDoc("F"); // We are saving doc as attachment
        updateReq.setDocViewed("F");
        updateReq.setReuseAttachGrp(true);

        // Setting values from source
        updateReq.setFilename(attachment.getFilename());
        updateReq.setStoreFile(attachment.getStoreFile());
        updateReq.setProprietary(attachment.getProprietary());
        updateReq.setPage(attachment.getPage());

        // Setting important properties
        updateReq.setModuleType(attachment.getModuleType());
        updateReq.setAttachmentGrp(importedAttachmentGrp);
        updateReq.setBusinessUnit(destinationBusinessUnit);

        try {
            updateReq.setAttachment(getBytesForImportingFile(importTracker, attachment));
        } catch (Exception ex) {
            importTracker.getMigrationLoggerService().warning("Setting the attachment content as null as the file for attachment" + getRecordDetails(attachment) + " cannot be found.");
        }

        AttachmentResponseDTO response = attachmentsService.updateAttachment(updateReq);
        return response.getAttachmentGrp();
    }

    private byte[] getBytesForImportingFile(ImportTracker importTracker, MigrationAttachmentDTO attachment) throws Exception {
        String buString = "AC".equals(attachment.getModuleType()) ? MigrationEnums.BU_STRING.ALT_AC.getValue() : attachment.getBusinessUnit();
        return FileUtils.getAllBytesOfFile(importTracker.getTemporaryExtractDirPath()
                + File.separator
                + getRelativeDirForAttachment(attachment.getAttachmentGrp(), attachment.getModuleType(), buString)
                + File.separator
                + getFilenameForAttachment(attachment)
        );
    }

    public static void populateAttachmentGrpMapForImport(ImportTracker importTracker, ResultantMigrationDTO migrationDTO) {
        if (migrationDTO.getAttachments() != null && !migrationDTO.getAttachments().isEmpty()) {
            importTracker.setAttachmentListByAttachmentKey(
                    ListUtils.groupList(migrationDTO.getAttachments(), attachment -> getKey(attachment.getAttachmentGrp(), attachment.getModuleType(), attachment.getBusinessUnit()))
            );
        }
    }
}
