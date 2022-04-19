// LINT_TAG 946399E1AF8EF9B46F2A1E609215244BBE6CCBDE1AA235ED3F2684B1DD045A0E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service.AccessControl;

import com.tiptech.tipqadatamodel.domain.ServerLogDTO;
import com.tiptech.tipqadatamodel.domain.ServerLogRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.FileUtils;
import com.tiptech.tipqaservices.enums.ServerLogEnums;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.core.Appender;
import org.apache.logging.log4j.core.LoggerContext;
import org.apache.logging.log4j.core.appender.AbstractOutputStreamAppender;
import org.apache.logging.log4j.core.appender.RollingFileAppender;
import org.apache.logging.log4j.core.config.Configuration;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.File;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.Scanner;

import static java.util.Objects.isNull;

/**
 *
 * @author Enosis
 */
@Service(value = "ServerLogService")
public class ServerLogService {

    @Autowired
    DateUtils dateUtils;

    final static Logger logger = LogManager.getLogger(ServerLogService.class);
    
    public ServerLogDTO getServerLogForView(ServerLogRequestDTO request) throws Exception{
        ServerLogDTO response = new ServerLogDTO();

        response = getServerLogsForSingleModule(request);

        return response;
    }

    ServerLogDTO getServerLogsForSingleModule(ServerLogRequestDTO request) throws Exception{
        flushAllServerLogs();

        ServerLogDTO response = new ServerLogDTO();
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

                        if (!verifyIfNewLog(splitLine, request.getLoggingLevel())) {
                            currentLog += lineSeparator + line;
                            continue;
                        }

                        if (!currentLog.isEmpty() && shouldIncludePreviousLog) {
                            finalLogMsg += currentLog + lineSeparator;
                        }
                        currentLog = line;
                        shouldIncludePreviousLog = shouldIncludeLog(splitLine, request.getLoggingLevel(), startTime);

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
                if(startTime.compareTo(lastCheckedDate) > 0) {
                    shouldContinueScan = false;
                }
            } else {
                shouldContinueScan = false;
            }
        }

        response.setMessageText("<pre>" + finalLogMsg + "</pre>");
        return response;
    }

    public void flushAllServerLogs() {
        final LoggerContext logCtx = ((LoggerContext) LogManager.getContext());
        for(final org.apache.logging.log4j.core.Logger logger : logCtx.getLoggers()) {
            if (logger.getName().contains("nonconformance")) {
                logger.error(logger.getName());
            }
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

    private List<String> getFilenames(ServerLogRequestDTO request, Date logDate) throws Exception {

        List<String> fileNames = new ArrayList<>();
        String logFileName = getRollingFileName(request.getModule());
        LoggerContext ctx = (LoggerContext) LogManager.getContext(true);
        Configuration config = ctx.getConfiguration();
        RollingFileAppender rollingFileAppender = config.getAppender(logFileName);

        logger.error(rollingFileAppender.getFileName().replaceFirst("[^\\/]+$", ""));
//        logger.info(rollingFileAppender.getFileName().replaceFirst("[^\\/]+$", ""));

        // If it is the current date, then, target log file should be scanned as well.
        if ((isNull(logDate) || dateUtils.getDateHour().compareTo(dateUtils.getLastTimeOfDate(logDate)) < 0)
                && FileUtils.validateFileExists(rollingFileAppender.getFileName())) {
            fileNames.add(rollingFileAppender.getFileName());
        }

//        Integer rollFileStartIndex = 1;
//        Integer rollFileEndIndex = 15;
//        String filePattern = rollingFileAppender.getFilePattern();
//        String FileNameDateString = dateUtils.getDateString(logDate, "MM-dd-yyyy");
//        String FolderNameDateString = dateUtils.getMonthYearFromDate(logDate, "yyyy-MM");
//
//        for (Integer index = rollFileStartIndex; index <= rollFileEndIndex; index++) {
//            String currentFileName = filePattern;
//            currentFileName = currentFileName.replace("%d{MM-dd-yyyy}" , FileNameDateString);
//            currentFileName = currentFileName.replace("${date:yyyy-MM}" , FolderNameDateString);
//            currentFileName = currentFileName.replace("%i" , index.toString());
//
//            if (FileUtils.validateFileExists(currentFileName)) {
//                if (currentFileName.endsWith(".gz")) {
//                    String target = rollingFileAppender.getFileName().substring(0, rollingFileAppender.getFileName().length() - "ACapp.log".length());
////                    String target = "D:/";
//                    FileUtils.unzipGzip(currentFileName, target);
//                }
//                fileNames.add(currentFileName);
//            }
//        }

        return fileNames;
    }

    private String getRollingFileName(String moduleName) {
        String fileName = "";

        switch (moduleName) {
            case "AC":
                fileName = "AcRollingFile";
                break;
            case "NC":
                fileName = "NcRollingFile";
                break;
            default:
                fileName = "RollingFile";
        }

        return  fileName;
    }

//    private String getLogFileName(String moduleName) {
//        String fileName = "";
//
//        switch (moduleName) {
//            case "AC":
//                fileName = "ACapp.log";
//                break;
//            case "NC":
//                fileName = "NCapp.log";
//                break;
//            default:
//                fileName = "app.log";
//        }
//
//        return  fileName;
//    }

}
