// LINT_TAG F0D357230ECEFA1AB21B813E3A55A2357DBBE09A9D3F6F3FD6849A104ED831CA

package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseCursorRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmCreateAttachmentWithoutContentDTO;
import com.tiptech.tipqadatamodel.dto.RefactorBuSettingsRequestDTO;
import com.tiptech.tipqadatamodel.dto.ExportImportLogsResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ExportTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.migration.ImportConfiguration;
import com.tiptech.tipqaservices.service.ImportExportBuSettingsService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

import javax.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;


@RestController(value = "ImportExportBuSettingsController")
public class ImportExportBuSettingsController {

    final static Logger logger = LogManager.getLogger(ConfigurationController.class);

    @Autowired
    ImportExportBuSettingsService importExportBuSettingsService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "/importexportbusettings/typelists", method = RequestMethod.PUT)
    public ExportTypeListResponseDTO getCapabilityCodeList(@RequestBody BaseRequestDTO req) {
        ExportTypeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmImportExportBuSettings332"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = importExportBuSettingsService.getExportTypeLists(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new ExportTypeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/importexportbusettings/exportbusettings", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> exportBuSettings(@RequestBody RefactorBuSettingsRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmImportExportBuSettings332"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                byte[] exportData = importExportBuSettingsService.exportBuSettings(req.getExportReqDTO());
                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                String date = LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd-MMM-yyyy"));
                String filename = req.getBusinessUnit() + "-TipTech-" + date + ".tip";
                ContentDisposition contentDisposition = ContentDisposition.builder("inline").filename(filename).build();
                headers.setContentDisposition(contentDisposition);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(exportData, headers, HttpStatus.OK);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/exportreadablesettings", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> exportReadableSettings(@RequestBody RefactorBuSettingsRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmImportExportBuSettings332"};
        try {
                byte[] exportData = importExportBuSettingsService.exportReadableSettings(req);
                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                String date = LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd-MMM-yyyy"));
                String filename = req.getBusinessUnit() + "-TipTech-" + date + ".tip";

                File currDir = new File(".");
                String path = currDir.getAbsolutePath();

                String fileLocation = path.substring(0, path.length() - 1) + "temp.xlsx";
                ContentDisposition contentDisposition = ContentDisposition.builder("inline").filename(fileLocation).build();
                headers.setContentDisposition(contentDisposition);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(exportData, headers, HttpStatus.OK);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/importexportbuSettings/importbusettings", method = RequestMethod.POST, consumes = {"multipart/form-data"})
    public BaseDTO importBuSettings(@RequestParam(name = "file") MultipartFile file,
                                    @RequestParam(name = "overwriteSettings") boolean overwriteSettings,
                                    @RequestParam(name = "businessUnit") String businessUnit) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmImportExportBuSettings332"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                importExportBuSettingsService.importBuSettings(file, new ImportConfiguration(businessUnit, overwriteSettings));
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new DmCreateAttachmentWithoutContentDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/importexportbuSettings/getExportImportLogs", method = RequestMethod.PUT)
    public @ResponseBody
    ExportImportLogsResponseDTO getExportImportLogs(@RequestBody BaseCursorRequestDTO request) {
        ExportImportLogsResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmImportExportBuSettings332"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = importExportBuSettingsService.getExportImportLogs(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ExportImportLogsResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
