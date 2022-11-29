// LINT_TAG CF23E4F297BA68F67AE3547CD6C2B466A415ABDE748AAB508F5533D2AB56D574
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service.AccessControl;

import com.tiptech.tipqadatamodel.dao.EmailMsgWebDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceReportsDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceReportsMailDAO;
import com.tiptech.tipqadatamodel.domain.ModuleLogLevelDTO;
import com.tiptech.tipqadatamodel.domain.ServerLogRequestDTO;
import com.tiptech.tipqadatamodel.domain.ServerLogResponseDTO;
import com.tiptech.tipqadatamodel.domain.TEmailOptions;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.EmailWithAttachmentSendDTO;
import com.tiptech.tipqadatamodel.enums.UpdateKind;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.FileUtils;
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
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Future;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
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
    private ThreadExecutorService executorService;

    @Autowired
    NotificationService notificationService;

    @Autowired
    NotificationTemplateService notificationTemplateService;

    @Autowired
    EmailMsgWebDAO emailMsgWebDAO;

    final static Logger logger = LogManager.getLogger(ServerLogService.class);
    
    public ServerLogResponseDTO getServerLogForView(ServerLogRequestDTO request) throws Exception{
        ServerLogResponseDTO response = new ServerLogResponseDTO();

        response = getServerLogsForSingleModule(request);

        return response;
    }

    ServerLogResponseDTO getServerLogsForSingleModule(ServerLogRequestDTO request) throws Exception{
        flushAllServerLogs();

        ServerLogResponseDTO response = new ServerLogResponseDTO();
        String finalLogMsg = "";
        Date startTime = getStartTimeForFetchingLogs(request.getLogDuration());
        String lineSeparator = System.getProperty("line.separator");
        Date lastCheckedDate = dateUtils.getTruncateDBDate();

        List<String> fileNames;
        fileNames = getFilenames(request, lastCheckedDate);

        for (String fileName : fileNames) {
            try {
                byte[] arr = getLogFileBuffers(fileName);

                String orig = new String(arr);
                String test = orig.concat("0000-00-00 00:00:00");

                String logLevel = ServerLogEnums.getLogLevelRegex(request.getLogLevel());

                String patternString = "(?<time>\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2})"+ " "
                        + "(?<level>" + logLevel + ")" + " (.+?)(?=\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2})";

                Pattern pattern = Pattern.compile(patternString, Pattern.DOTALL);
                Matcher matcher = pattern.matcher(test);

//              List<String> listMatches = new ArrayList<>();

                while(matcher.find()) {
                    String date = matcher.group(1);
                    String level = matcher.group(2);
                    boolean includeLog = isLogDateValid(startTime, date);
                    if (!includeLog) {
                        break;
                    }
                    includeLog = includeLog && isLogLevelValid(request.getLogLevel(), level);
                    if (includeLog) {
                        finalLogMsg += matcher.group(0) + lineSeparator;
                    }
//                  listMatches.add(matcher.group(0));
                }
            } catch (Exception ex) {
                logger.error(ex.getMessage());
            }
        }

        response.setLogMsg(finalLogMsg);
        return response;
    }

    public void flushAllServerLogs() {
        final LoggerContext logCtx = ((LoggerContext) LogManager.getContext());
        for(final org.apache.logging.log4j.core.Logger logger : logCtx.getLoggers()) {
            for(final Appender appender : logger.getAppenders().values()) {
                if(appender instanceof AbstractOutputStreamAppender) {
                    ((AbstractOutputStreamAppender) appender).getManager().flush();
                }
            }
        }
    }

    private Date getStartTimeForFetchingLogs(Integer reqLogDuration) {
        Date currentDate = dateUtils.addDays(dateUtils.getCurrentUTCDate(), -4);
        Integer logDuration = isNull(reqLogDuration) ? -15 : reqLogDuration;
//        logDuration = -(2*1440);
        Date startTime = dateUtils.addOrSubtractMinutes(currentDate, logDuration);
        return  startTime;
    }

    private boolean verifyIfNewLog(String[] splited, String targetLogLevel) {
        boolean result = true;

        if (splited.length < 2 || isNull(dateUtils.getDateFromISOString(splited[0] + " " + splited[1]))) {
            result = false;
        }


        if (splited.length < 3 || !isValidLogLevel(targetLogLevel)) {
            result = false;
        }

        return result;
    }

    private boolean shouldIncludeLog(String[] splited, String targetLogLevel, Date startTime) {
        boolean result = false;

        Date logDateTime = dateUtils.getDateFromISOString(splited[0] + " " + splited[1]);
        ServerLogEnums logLevel = ServerLogEnums.valueOf(splited[2]);

        if (logDateTime.after(startTime) && ServerLogEnums.valueOf(targetLogLevel).isLowerOrEqualPrecedent(logLevel)) {
            result = true;
        }

        return result;
    }

    private boolean isLogDateValid (Date startTime, String logDateString) {
        Date logDateTime = dateUtils.getDateFromISOString(logDateString);
        return logDateTime.after(startTime);
    }

    private boolean isLogLevelValid (String targetLogLevel, String logLevel) {
        ServerLogEnums level = ServerLogEnums.valueOf(logLevel);
        return ServerLogEnums.valueOf(targetLogLevel).isLowerOrEqualPrecedent(level);
    }

    public boolean isValidLogLevel(String validatingLogLevel) {
        ServerLogEnums[] logLevels = ServerLogEnums.values();
        boolean isValidLoglevel = Arrays.stream(logLevels).anyMatch(item -> item.getValue().equals(validatingLogLevel));
        return  isValidLoglevel;
    }

    private String getParentDirForServerLog() {
        String webAppContextPath = context.getRealPath("");
        return webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "server-log";
    }

    private String getTemporaryServerLogPath(String parentDir, String module, String logLevel,
                                             String fileNameDateString, String index) {
        String serverLogPath = parentDir + File.separator + getLogFileName(module, false);

        if (!isNull(logLevel)) {
            serverLogPath = serverLogPath + "-" + logLevel;
        }
        if (!isNull(fileNameDateString)) {
            serverLogPath = serverLogPath + "-" + fileNameDateString;
        }
        if (!isNull(index)) {
            serverLogPath = serverLogPath + "-" + index;
        }
        return serverLogPath + File.separator + getLogFileName(module, false) + "-" + fileNameDateString
                + (!isNull(index) ? "-" + index :"");
    }

    private List<String> getFilenames(ServerLogRequestDTO request, Date logDate) throws Exception {

        List<String> fileNames = new ArrayList<>();
        String logFileName = getRollingFileName(request.getModule());
        LoggerContext ctx = (LoggerContext) LogManager.getContext(true);
        Configuration config = ctx.getConfiguration();
        RollingFileAppender rollingFileAppender = config.getAppender(logFileName);

        // If it is the current date, then, target log file should be scanned as well.
        if ((isNull(logDate) || dateUtils.getDateHour().compareTo(dateUtils.getLastTimeOfDate(logDate)) < 0)
                && FileUtils.validateFileExists(rollingFileAppender.getFileName())) {
            fileNames.add(rollingFileAppender.getFileName());
        }

        Integer rollFileStartIndex = 1;
        Integer rollFileEndIndex = 15;
        String filePattern = rollingFileAppender.getFilePattern();
        String fileNameDateString = dateUtils.getDateString(logDate, "MM-dd-yyyy");
        String folderNameDateString = dateUtils.getMonthYearFromDate(logDate, "yyyy-MM");

        for (Integer index = rollFileStartIndex; index <= rollFileEndIndex; index++) {
            String currentFileName = filePattern;
            currentFileName = currentFileName.replace("%d{MM-dd-yyyy}" , fileNameDateString);
            currentFileName = currentFileName.replace("${date:yyyy-MM}" , folderNameDateString);
            currentFileName = currentFileName.replace("%i" , index.toString());
            logger.info(currentFileName);

            if (FileUtils.validateFileExists(currentFileName)) {
                if (currentFileName.endsWith(".gz")) {
                    byte[] buffer = FileUtils.getGzipBuffer(currentFileName);
                    System.out.println(buffer);
                }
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
        String fileName = "";

        switch (moduleName) {
            case "AC":
                fileName = "AcRollingFile";
//                break;
            case "NC":
                fileName = "NcRollingFile";
//                break;
            default:
                fileName = "RollingFile";
        }

        return  fileName;
    }

    private String getLogFileName(String moduleName, boolean withExtension) {
        String fileName = "";

        switch (moduleName) {
            case "AC":
                fileName = "ACapp";
                break;
            case "NC":
                fileName = "NCapp";
                break;
            default:
                fileName = "app";
        }

        if(withExtension) {
            fileName += ".log";
        }

        return  fileName;
    }

    public AttachmentResponseDTO getServerLogsForEmail(ServerLogRequestDTO request) throws Exception {
        AttachmentResponseDTO response = new AttachmentResponseDTO();
        List<ModuleLogLevelDTO> moduleLogLevelList = request.getModuleLogLevelList();
        String fileNameDateString = dateUtils.getDateString(dateUtils.getTruncateDBDate(), "MM-dd-yyyy");
        for(ModuleLogLevelDTO moduleLogLevelDTO: moduleLogLevelList) {
            ServerLogRequestDTO singleModuleReq = new ServerLogRequestDTO();
            ServerLogResponseDTO singleModuleResponse = new ServerLogResponseDTO();
            copyProperties(request, singleModuleReq);
            singleModuleReq.setModule(moduleLogLevelDTO.getModule());
            singleModuleReq.setLogLevel(moduleLogLevelDTO.getLogLevel());
            singleModuleResponse = getServerLogsForSingleModule(singleModuleReq);
            String serverLogPath = getTemporaryServerLogPath(getParentDirForServerLog(), moduleLogLevelDTO.getModule(),
                    moduleLogLevelDTO.getLogLevel(), fileNameDateString, null);

//            FileUtils.createFile(serverLogPath, null, "log");
            String fileName = serverLogPath + ".log";
//            FileUtils.writeToFile(singleModuleResponse.getLogMsg(), fileName, false);

            AttachmentUpdateRequestDTO attachReq = new AttachmentUpdateRequestDTO();
            copyProperties(response, attachReq);
            attachReq.setAttachment(singleModuleResponse.getLogMsg().getBytes());
            attachReq.setBusinessUnit(singleModuleReq.getBusinessUnit());

            response = uploadLogFilesInDB(attachReq, fileName);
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
        req.setCritAttachPk(0);
        req.setStoreDoc("F");
        req.setStoreFile("T");
        req.setDocViewed("F");
        req.setReuseAttachGrp(true);
        req.setProprietary("F");
        req.setUpdateKind(UpdateKind.Insert);

        return attachmentsService.updateAttachment(req);
    }


    public BaseDTO sendServerLogEmail(EmailWithAttachmentSendDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        TEmailOptions emailOptions = interfaceReportsDAO.getEmailOptions(userInfo.getBusinessUnit());

        String emailToAddress = request.getEmailInfo().getEmailTo();
        String emailFromAddress =!isNullorEmpty(request.getEmailInfo().getEmailFrom())
                ? request.getEmailInfo().getEmailFrom() :
                (!isNullorEmpty(emailOptions.smtpUserName)
                        ? emailOptions.smtpUserName
                        : InterfaceReportsMailDAO.getDefaultFrom());



        SendEmailInfoDTO emailInfoDTO = new SendEmailInfoDTO(
                emailOptions, dateUtils.getCurrentUTCDate(), new byte[10], true,
                "title", emailToAddress, emailFromAddress, userInfo.getLoginId(), request.getEmailInfo().getEmailSubject(),
                request.getEmailInfo().getEmailBody(), request.getEmailInfo().getEmailCc());

        EmailSendingService emailSendingService = new EmailSendingService(emailInfoDTO, notificationService,
                notificationTemplateService, emailMsgWebDAO);
        ExecutorService executor = executorService.getInstance();
        Future<Boolean> emailSendingFuture = executor.submit(emailSendingService);
        boolean success = emailSendingFuture.get().booleanValue();

        if (success) {
            response.setMessage("Success");
        } else {
            response.setMessage("Email Sending Failed");
        }

        return response;
    }

}
