// LINT_TAG 5DD4FD456489FFA923E434941E228F87D1F4F0CBB9110DFE671416099F6C4EE2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service.AccessControl;

import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dao.EmailMsgWebDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceReportsDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceReportsMailDAO;
import com.tiptech.tipqadatamodel.domain.ModuleLogLevelDTO;
import com.tiptech.tipqadatamodel.domain.ServerLogRequestDTO;
import com.tiptech.tipqadatamodel.domain.ServerLogResponseDTO;
import com.tiptech.tipqadatamodel.domain.TEmailOptions;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.EmailWithAttachmentSendDTO;
import com.tiptech.tipqadatamodel.enums.UpdateKind;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.FileUtils;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SendEmailInfoDTO;
import com.tiptech.tipqaservices.enums.ServerLogEnums;
import com.tiptech.tipqaservices.service.AttachmentsService;
import com.tiptech.tipqaservices.service.EmailSendingService;
import com.tiptech.tipqaservices.service.NotificationService;
import com.tiptech.tipqaservices.service.NotificationTemplateService;
import com.tiptech.tipqaservices.service.ThreadExecutorService;
import com.tiptech.tipqaservices.service.UserInfo;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.core.Appender;
import org.apache.logging.log4j.core.LoggerContext;
import org.apache.logging.log4j.core.appender.AbstractOutputStreamAppender;
import org.apache.logging.log4j.core.appender.RollingFileAppender;
import org.apache.logging.log4j.core.config.Configuration;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.servlet.ServletContext;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.sql.SQLException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Future;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.zip.ZipOutputStream;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static com.tiptech.tipqaservices.service.ReportService.convertToZipIncludingSubFolders;
import static java.util.Objects.isNull;

/**
 *
 * @author Enosis
 */
@Service(value = "ServerLogService")
public class ServerLogService {

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private ServletContext context;

    @Autowired
    private AttachmentsService attachmentsService;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private InterfaceReportsDAO interfaceReportsDAO;

    @Autowired
    NotificationService notificationService;

    @Autowired
    NotificationTemplateService notificationTemplateService;

    @Autowired
    EmailMsgWebDAO emailMsgWebDAO;

    @Autowired
    AttachmentsDAO attachmentsDAO;

    private static final int ATTACHMENT_SIZE_LIMIT = 10000000;

    final static Logger logger = LogManager.getLogger(ServerLogService.class);
    
    public ServerLogResponseDTO getServerLogForView(ServerLogRequestDTO request) throws Exception{
        return getServerLogsForSingleModule(request);
    }

    ServerLogResponseDTO getServerLogsForSingleModule(ServerLogRequestDTO request) throws Exception{
        flushAllServerLogs();

        ServerLogResponseDTO response = new ServerLogResponseDTO();
        StringBuilder finalLogMsg = new StringBuilder();
        Date startTime = getStartTimeForFetchingLogs(request.getLogDuration());
        Date lastCheckedDate = dateUtils.getTruncateDBDate();

        List<String> fileNames;
        fileNames = getFilenames(request, lastCheckedDate);

        for (String fileName : fileNames) {
            try {
                byte[] arr = getLogFileBuffers(fileName);

                String s = new String(arr, StandardCharsets.UTF_8);
                StringBuilder sb = new StringBuilder(s);
                sb.append("0000-00-00 00:00:00");   // Adding dummy date time to match the regex for the last log entry

                String logLevel = ServerLogEnums.getLogLevelRegex(request.getLogLevel());

                String patternString = "(?<dateTime>\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2})"+ " "
                        + "(?<level>" + logLevel + ")" + " (.+?)(?=\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2})";

                Pattern pattern = Pattern.compile(patternString, Pattern.DOTALL);
                Matcher matcher = pattern.matcher(sb);

                while(matcher.find()) {
                    String dateTime = matcher.group("dateTime");
                    String level = matcher.group("level");
                    boolean includeLog = isLogDateValid(startTime, dateTime);
                    if (!includeLog) {
                        break;  // Discontinuing based on log time
                    }

                    includeLog = isLogLevelValid(request.getLogLevel(), level);
                    if (includeLog) {
                        finalLogMsg.append(matcher.group(0));
                    }
                }
            } catch (Exception ex) {
                logger.error(ex.getMessage());
            }
        }

        if (finalLogMsg.length() == 0) {
            response.setMessage("NO_LOGS_FOUND_FOR_VARIED_REASONS");
        } else {
            response.setLogMsg(finalLogMsg.toString());
        }
        return response;
    }

    public void flushAllServerLogs() {
        final LoggerContext logCtx = ((LoggerContext) LogManager.getContext());
        for(final org.apache.logging.log4j.core.Logger logger : logCtx.getLoggers()) {
            for(final Appender appender : logger.getAppenders().values()) {
                if(appender instanceof AbstractOutputStreamAppender) {
                    ((AbstractOutputStreamAppender<?>) appender).getManager().flush();
                }
            }
        }
    }

    private Date getStartTimeForFetchingLogs(Integer reqLogDuration) {
        Date currentDate = dateUtils.getCurrentUTCDate();
        int logDuration = isNull(reqLogDuration) ? -60 : reqLogDuration;
        return DateUtils.addOrSubtractMinutes(currentDate, logDuration);
    }

    private boolean isLogDateValid (Date startTime, String logDateString) {
        Date logDateTime = DateUtils.getDateFromISOString(logDateString);
        return logDateTime.after(startTime);
    }

    private boolean isLogLevelValid (String targetLogLevel, String logLevel) {
        ServerLogEnums level = ServerLogEnums.valueOf(logLevel);
        return ServerLogEnums.valueOf(targetLogLevel).isLowerOrEqualPrecedent(level);
    }

    private String getParentDirForServerLog() {
        String webAppContextPath = context.getRealPath("");
        return webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "server-log";
    }

    private String getTemporaryServerLogPath(String parentDir, String module, String logLevel, String fileNameDateString) {
        String serverLogPath = parentDir + File.separator + getLogFileName(module);

        if (!isNull(logLevel)) {
            serverLogPath = serverLogPath + "-" + logLevel;
        }
        if (!isNull(fileNameDateString)) {
            serverLogPath = serverLogPath + "-" + fileNameDateString;
        }

        return serverLogPath + File.separator + getLogFileName(module) + "-" + fileNameDateString;
    }

    private List<String> getFilenames(ServerLogRequestDTO request, Date logDate) throws Exception {

        List<String> fileNames = new ArrayList<>();
        String logFileName = getRollingFileName(request.getModule());
        LoggerContext ctx = (LoggerContext) LogManager.getContext(true);
        Configuration config = ctx.getConfiguration();
        RollingFileAppender rollingFileAppender = config.getAppender(logFileName);

        // If it is the current date, then, target log file should be scanned as well.
        if ((isNull(logDate) || dateUtils.getDateHour().compareTo(DateUtils.getLastTimeOfDate(logDate)) < 0)
                && FileUtils.validateFileExists(rollingFileAppender.getFileName())) {
            fileNames.add(rollingFileAppender.getFileName());
        }

        // Getting logs up to 5~10 MB which will be present within target log file and the first archive file
        int rollFileStartIndex = 1;
        int rollFileEndIndex = 1;
        String filePattern = rollingFileAppender.getFilePattern();
        String fileNameDateString = dateUtils.getDateString(logDate, "MM-dd-yyyy");
        String folderNameDateString = dateUtils.getMonthYearFromDate(logDate, "yyyy-MM");

        for (int index = rollFileStartIndex; index <= rollFileEndIndex; index++) {
            String currentFileName = filePattern;
            currentFileName = currentFileName.replace("%d{MM-dd-yyyy}" , fileNameDateString);
            currentFileName = currentFileName.replace("${date:yyyy-MM}" , folderNameDateString);
            currentFileName = currentFileName.replace("%i" , Integer.toString(index));

            if (FileUtils.validateFileExists(currentFileName)) {
                fileNames.add(currentFileName);
            }
        }

        return fileNames;
    }

    private byte[] getLogFileBuffers(String fileName) throws Exception {

        byte[] buffer;
        if(FileUtils.validateFileExists(fileName)) {
            if (fileName.endsWith(".gz")) {
                buffer = FileUtils.getGzipBuffer(fileName);
            } else {
                buffer = Files.readAllBytes(Paths.get(fileName));
            }
        } else {
            buffer = new byte[10];
        }

        return buffer;
    }

    private String getRollingFileName(String moduleName) {
        String fileName;

        switch (moduleName) {
            case "AC":
                fileName = "AcRollingFile";
                break;
            case "AM":
                fileName = "AmRollingFile";
                break;
            case "CM":
                fileName = "CmRollingFile";
                break;
            case "CA":
                fileName = "CaRollingFile";
                break;
            case "CH":
                fileName = "ChRollingFile";
                break;
            case "DM":
                fileName = "DmRollingFile";
                break;
            case "FME":
                fileName = "FmeRollingFile";
                break;
            case "GT":
                fileName = "GtRollingFile";
                break;
            case "IAL":
                fileName = "InboundInterfaceRollingFile";
                break;
            case "IP":
                fileName = "IpRollingFile";
                break;
            case "MD":
                fileName = "MdRollingFile";
                break;
            case "NC":
                fileName = "NcRollingFile";
                break;
            case "OAL":
                fileName = "OutboundInterfaceRollingFile";
                break;
            case "RI":
                fileName = "RiRollingFile";
                break;
            case "RSK":
                fileName = "RskRollingFile";
                break;
            case "SFE":
                fileName = "SfeRollingFile";
                break;
            case "SM":
                fileName = "SmRollingFile";
                break;
            case "SN":
                fileName = "SnRollingFile";
                break;
            case "SPC":
                fileName = "SpcRollingFile";
                break;
            case "TCM":
                fileName = "TcmRollingFile";
                break;
            case "TM":
                fileName = "TmRollingFile";
                break;
            default:
                fileName = "RollingFile";
        }

        return  fileName;
    }

    private String getLogFileName(String moduleName) {
        String fileName;

        switch (moduleName) {
            case "AC":
                fileName = "AcModule";
                break;
            case "AM":
                fileName = "AmModule";
                break;
            case "CM":
                fileName = "CmModule";
                break;
            case "CA":
                fileName = "CaModule";
                break;
            case "CH":
                fileName = "ChModule";
                break;
            case "DM":
                fileName = "DmModule";
                break;
            case "FME":
                fileName = "FmeModule";
                break;
            case "GT":
                fileName = "GtModule";
                break;
            case "IAL":
                fileName = "InboundInterfaceModule";
                break;
            case "IP":
                fileName = "IpModule";
                break;
            case "MD":
                fileName = "MdModule";
                break;
            case "NC":
                fileName = "NcModule";
                break;
            case "OAL":
                fileName = "OutboundInterfaceModule";
                break;
            case "RI":
                fileName = "RiModule";
                break;
            case "RSK":
                fileName = "RskModule";
                break;
            case "SFE":
                fileName = "SfeModule";
                break;
            case "SM":
                fileName = "SmModule";
                break;
            case "SN":
                fileName = "SnModule";
                break;
            case "SPC":
                fileName = "SpcModule";
                break;
            case "TCM":
                fileName = "TcmModule";
                break;
            case "TM":
                fileName = "TmModule";
                break;
            default:
                fileName = "app";
        }

        return  fileName;
    }

    public AttachmentResponseDTO getServerLogsForEmail(ServerLogRequestDTO request) throws Exception {
        AttachmentResponseDTO response = new AttachmentResponseDTO();
        List<ModuleLogLevelDTO> moduleLogLevelList = request.getModuleLogLevelList();
        String fileNameDateString = dateUtils.getDateString(dateUtils.getTruncateDBDate(), "MM-dd-yyyy");
        int failCnt = 0;
        for(ModuleLogLevelDTO moduleLogLevelDTO: moduleLogLevelList) {
            ServerLogRequestDTO singleModuleReq = new ServerLogRequestDTO();
            ServerLogResponseDTO singleModuleResponse;
            copyProperties(request, singleModuleReq);
            singleModuleReq.setModule(moduleLogLevelDTO.getModule());
            singleModuleReq.setLogLevel(moduleLogLevelDTO.getLogLevel());
            singleModuleResponse = getServerLogsForSingleModule(singleModuleReq);
            if (!isNullorEmpty(singleModuleResponse.getMessage())) {
                failCnt++;
                continue;
            }
            String serverLogPath = getTemporaryServerLogPath(getParentDirForServerLog(), moduleLogLevelDTO.getModule(),
                    moduleLogLevelDTO.getLogLevel(), fileNameDateString);

            String fileName = serverLogPath + ".log";

            AttachmentUpdateRequestDTO attachReq = new AttachmentUpdateRequestDTO();
            copyProperties(response, attachReq);
            attachReq.setAttachment(singleModuleResponse.getLogMsg().getBytes());
            attachReq.setBusinessUnit(singleModuleReq.getBusinessUnit());

            response = uploadLogFilesInDB(attachReq, fileName);
        }

        if (failCnt == moduleLogLevelList.size()) {
            response.setMessage("NO_LOGS_FOUND_FOR_VARIED_REASONS");
        }

        return response;
    }

    private AttachmentResponseDTO uploadLogFilesInDB(AttachmentUpdateRequestDTO req, String filePath) throws Exception {

        File file = new File(filePath);

        req.setFilename(file.getName());
        if (isNull(req.getAttachment())) {
            req.setAttachment(Files.readAllBytes(Paths.get(filePath)));
        }
        req.setModuleType("AC");
        req.setAtSn(0);
        req.setAtRev(0);
        req.setStoreDoc("F");
        req.setStoreFile("T");
        req.setDocViewed("F");
        req.setReuseAttachGrp(true);
        req.setProprietary("F");
        req.setUpdateKind(UpdateKind.Insert);

        return attachmentsService.updateAttachment(req);
    }


    public BaseDTO sendServerLogEmail(EmailWithAttachmentSendDTO request) throws Throwable {
        BaseDTO response = new BaseDTO();
        TEmailOptions emailOptions = interfaceReportsDAO.getEmailOptions(userInfo.getBusinessUnit());

        String emailToAddress = request.getEmailInfo().getEmailTo();
        String emailFromAddress =!isNullorEmpty(request.getEmailInfo().getEmailFrom())
                ? request.getEmailInfo().getEmailFrom() :
                (!isNullorEmpty(emailOptions.smtpUserName)
                        ? emailOptions.smtpUserName
                        : InterfaceReportsMailDAO.getDefaultFrom());

        ReportResponseDTO reportResponseDTO = generateZipForLogFiles(request.getAttachmentInfo(), "ServerLog");

        if (!isNullorEmpty(reportResponseDTO.getMessage())) {
            response.setMessage(reportResponseDTO.getMessage());
            return response;
        }

        SendEmailInfoDTO emailInfoDTO = new SendEmailInfoDTO(
                emailOptions, dateUtils.getCurrentUTCDate(), reportResponseDTO.getAttachment(), true,
                reportResponseDTO.getFilename(), emailToAddress, emailFromAddress, userInfo.getLoginId(),
                request.getEmailInfo().getEmailSubject(), request.getEmailInfo().getEmailBody(),
                request.getEmailInfo().getEmailCc());

        EmailSendingService emailSendingService = new EmailSendingService(emailInfoDTO, notificationService,
                notificationTemplateService, emailMsgWebDAO);
        ExecutorService executor = ThreadExecutorService.getInstance();
        Future<Boolean> emailSendingFuture = executor.submit(emailSendingService);
        boolean success = emailSendingFuture.get();

        if (success) {
            response.setMessage("Success");
        } else {
            response.setMessage("Email Sending Failed");
        }

        return response;
    }

    public ReportResponseDTO generateZipForLogFiles(AttachmentRequestDTO request, String logFileName) throws  Throwable  {
        ReportResponseDTO response = new ReportResponseDTO();
        long attachmentGrp = request.getAttachmentGrp();
        String businessUnit = request.getBusinessUnit();
        String moduleType = request.getModuleType();

        if (attachmentGrp == 0) {
            return response;
        }

        String webAppContextPath = context.getRealPath("");
        String reportTempFolder = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + logFileName;
        File parentFolder = new File(webAppContextPath + "WEB-INF" + File.separator + "reports");
        String strDate = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH-mm-ss-SSS"));
        String zipFileName = logFileName + "s";
        String folderName = zipFileName + "_" + strDate;
        String actualFolderPath = reportTempFolder + File.separator + folderName;
        File file = new File(actualFolderPath);
        if (file.mkdirs() && parentFolder.exists() && parentFolder.canWrite()) {
            List <AttachmentResponseDTO> attachmentResponseList = getAttachmentListForReport(
                    attachmentGrp, businessUnit, moduleType);

            for (AttachmentResponseDTO attachmentResponse : attachmentResponseList) {
                if ("T".equals(attachmentResponse.getStoreFile())) {
                    OutputStream attachmentOutputStream = new FileOutputStream(actualFolderPath + File.separator + attachmentResponse.getFilename());
                    if (attachmentResponse.getAttachment() != null) {
                        attachmentOutputStream.write(attachmentResponse.getAttachment());
                    }
                    attachmentOutputStream.close();
                }
            }

            ZipOutputStream reportZip = new ZipOutputStream(new FileOutputStream(actualFolderPath + ".zip"));
            convertToZipIncludingSubFolders(file, reportZip, actualFolderPath);
            reportZip.close();
            File zipFile = new File(actualFolderPath + ".zip");
            byte[] zipByteArr = Files.readAllBytes(zipFile.toPath());

            response.setAttachment(zipByteArr);
            response.setFilename(zipFileName + ".zip");
            if (file.exists()) {
                org.apache.commons.io.FileUtils.forceDelete(file);
            }
            if (zipFile.exists()) {
                org.apache.commons.io.FileUtils.forceDelete(zipFile);
            }
            if (zipByteArr.length > ATTACHMENT_SIZE_LIMIT) {
                response.setMessage("LOG_TOO_LARGE_FOR_EMAIL_CONTACT_ADMINISTRATOR");
                return response;
            }
        }
        else {
            throw new IOException("No write permission");
        }
        return response;
    }

    public List<AttachmentResponseDTO> getAttachmentListForReport(Long grp, String businessUnit, String moduleType) throws SQLException {
        List <AttachmentResponseDTO> responseList = new ArrayList<>();
        AttachmentRequestDTO aRequest = new AttachmentRequestDTO();
        aRequest.setAttachmentGrp(grp);
        aRequest.setBusinessUnit(businessUnit);
        aRequest.setrStatus("A");
        aRequest.setModuleType(moduleType);
        if (aRequest.getAtSn() == 0 && aRequest.getAttachmentGrp() > 0) {
            List<AttachmentResponseDTO> responses = attachmentsDAO.getAttachmentList(aRequest);

            if (responses != null && responses.size() > 0) {
                for (AttachmentResponseDTO response : responses) {
                    AttachmentRequestDTO tempRequest = new AttachmentRequestDTO();

                    tempRequest.setAtSn(response.getAtSn());
                    tempRequest.setAtRev(response.getAtRev());
                    tempRequest.setAttachmentGrp(response.getAttachmentGrp());
                    tempRequest.setBusinessUnit(response.getBusinessUnit());

                    tempRequest.setModuleType(aRequest.getModuleType());
                    tempRequest.setrStatus(aRequest.getrStatus());
                    responseList.add(attachmentsDAO.getAttachment(tempRequest));
                }
            }
        }
        return responseList;
    }

    public BaseDTO deleteServerLogEmailAttachments(AttachmentRequestDTO request) {
        BaseDTO response = new BaseDTO();
        int cnt = attachmentsDAO.deleteHardAttachments(request.getModuleType(), request.getAttachmentGrp(),
                request.getBusinessUnit());
        if (cnt == 0) {
            response.setMessage("Attachment Delete Failed");
        }
        return response;
    }

}
