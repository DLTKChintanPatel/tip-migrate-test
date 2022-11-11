// LINT_TAG CF23E4F297BA68F67AE3547CD6C2B466A415ABDE748AAB508F5533D2AB56D574
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service.AccessControl;

import com.tiptech.tipqadatamodel.domain.ModuleLogLevelDTO;
import com.tiptech.tipqadatamodel.domain.ServerLogRequestDTO;
import com.tiptech.tipqadatamodel.domain.ServerLogResponseDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.EmailWithAttachmentSendDTO;
import com.tiptech.tipqadatamodel.enums.UpdateKind;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.FileUtils;
import com.tiptech.tipqaservices.enums.ServerLogEnums;
import com.tiptech.tipqaservices.service.AttachmentsService;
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
import java.util.Scanner;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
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
        boolean shouldContinueScan = true;
        Date startTime = getStartTimeForFetchingLogs(request.getLogDuration());
        String lineSeparator = System.getProperty("line.separator");
        Date lastCheckedDate = dateUtils.getTruncateDBDate();

        while(shouldContinueScan) {
            List<String> fileNames;
            Date firstDateOfTheFolder = null;
            fileNames = getFilenames(request, lastCheckedDate);

            for (String fileName : fileNames) {
                String currentLog = "";
                boolean shouldIncludePreviousLog = false;
                File file = new File(fileName);
                try {
                    Scanner myReader = new Scanner(file);
                    while (myReader.hasNextLine()) {
                        String line = myReader.nextLine();
                        String[] splitLine = line.split(" ");

                        if (!verifyIfNewLog(splitLine, request.getLogLevel())) {
                            currentLog += lineSeparator + line;
                            continue;
                        }

                        if (!currentLog.isEmpty() && shouldIncludePreviousLog) {
                            finalLogMsg += currentLog + lineSeparator;
                        }
                        currentLog = line;
                        shouldIncludePreviousLog = shouldIncludeLog(splitLine, request.getLogLevel(), startTime);

                        if (splitLine.length >= 2 && isNull(firstDateOfTheFolder)) {
                            firstDateOfTheFolder = dateUtils.getDateFromISOString(splitLine[0] + " " + splitLine[1]);
                        }
                    }

                    if (!currentLog.isEmpty() && shouldIncludePreviousLog) {
                        finalLogMsg += currentLog + lineSeparator;
                    }
                    myReader.close();
                } catch (Exception ex) {
                    logger.error(ex.getMessage());
                }
            }

            if (isNull(firstDateOfTheFolder) || startTime.compareTo(firstDateOfTheFolder) < 1) {
                lastCheckedDate = dateUtils.addDays(lastCheckedDate, -1);
                if(dateUtils.truncate(startTime).compareTo(lastCheckedDate) > 0) {
                    shouldContinueScan = false;
                }
            } else {
                shouldContinueScan = false;
            }
        }

//        response.setLogMsg("<pre>" + finalLogMsg + "</pre>");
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
        Date currentDate = dateUtils.getCurrentUTCDate();
        Integer logDuration = isNull(reqLogDuration) ? -15 : reqLogDuration;
        logDuration = -(2*1440);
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

//        logger.error(rollingFileAppender.getFileName().replaceFirst("[^\\/]+$", ""));
//        logger.info(rollingFileAppender.getFileName().replaceFirst("[^\\/]+$", ""));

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

            if (FileUtils.validateFileExists(currentFileName)) {
                if (currentFileName.endsWith(".gz")) {
                    String temporaryServerLogPath = getTemporaryServerLogPath(getParentDirForServerLog(), request.getModule(),
                            null, fileNameDateString, index.toString());
//                    String target = rollingFileAppender.getFileName().substring(0, rollingFileAppender.getFileName().length() - "ACapp.log".length());

                    FileUtils.unzipGzip(currentFileName, temporaryServerLogPath);
                }
                fileNames.add(currentFileName);
            }
        }

        return fileNames;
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

            FileUtils.createFile(serverLogPath, null, "log");
            String fileName = serverLogPath + ".log";
            FileUtils.writeToFile(singleModuleResponse.getLogMsg(), fileName, false);

            AttachmentUpdateRequestDTO attachReq = new AttachmentUpdateRequestDTO();
            copyProperties(response, attachReq);
            attachReq.setBusinessUnit(singleModuleReq.getBusinessUnit());

            response = uploadLogFilesInDB(attachReq, fileName);
        }

        return response;
    }

    private AttachmentResponseDTO uploadLogFilesInDB(AttachmentUpdateRequestDTO req, String filePath) throws Exception {

        File file = new File(filePath);

        req.setFilename(file.getName());
        req.setAttachment(Files.readAllBytes(Paths.get(filePath)));
        req.setModuleType("AC");
        req.setAtSn(0);
        req.setAtRev(0);
        req.setCritAttachPk(0);
        req.setStoreDoc("F");
        req.setStoreFile("F");
        req.setDocViewed("F");
        req.setReuseAttachGrp(false);
        req.setProprietary("F");
        req.setUpdateKind(UpdateKind.Insert);

        return attachmentsService.updateAttachment(req);
    }


    public ServerLogResponseDTO sendServerLogEmail(EmailWithAttachmentSendDTO request) throws Exception {
        ServerLogResponseDTO response = new ServerLogResponseDTO();

//        List<AttachmentResponseDTO> attachmentList = attachmentsService.getAttachmentList(request.getAttachmentInfo());




        return response;
    }

}
