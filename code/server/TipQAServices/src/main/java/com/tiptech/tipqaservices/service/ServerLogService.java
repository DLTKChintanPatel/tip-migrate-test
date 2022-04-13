// LINT_TAG 6193270818F62CEACAB00B626AA4A2399217C8A2894722CE05F1BEC4EB711B70
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.domain.ServerLogDTO;
import com.tiptech.tipqadatamodel.domain.ServerLogRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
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
import java.io.FileNotFoundException;
import java.util.Arrays;
import java.util.Date;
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

//    @Autowired
//    private ServletContext context;

    final static Logger logger = LogManager.getLogger(ServerLogService.class);
    
    public ServerLogDTO getServerLogForView(ServerLogRequestDTO request) {
        ServerLogDTO response = new ServerLogDTO();

        response = getServerLogsForSingleModule(request);

        return response;
    }

    ServerLogDTO getServerLogsForSingleModule(ServerLogRequestDTO request) {
        ServerLogDTO response = new ServerLogDTO();
        Date currentDate = dateUtils.getCurrentUTCDate();
        Integer logDuration = -15;
        Date startTime = dateUtils.addOrSubtractMinutes(currentDate, logDuration);

        flushAllServerLogs();

        LoggerContext ctx = (LoggerContext) LogManager.getContext(true);
        Configuration config = ctx.getConfiguration();
        RollingFileAppender rollingFileAppender = config.getAppender("RollingFile");
         logger.error(rollingFileAppender.getFileName().replaceFirst("[^\\/]+$", ""));
//        String actualfolderPath = "C:"+ File.separator + "tomcat9" + File.separator + "TipQA" + File.separator + "logs" + File.separator + "app.log";
        File file = new File(rollingFileAppender.getFileName());

        String currentLog = "";
        String finalLogMsg = "";
        boolean shouldIncludePreviousLog = false;
        String lineSeparator = System.getProperty("line.separator");
        try {
            Scanner myReader = new Scanner(file);
            while (myReader.hasNextLine()) {
                String line = myReader.nextLine();
//                System.out.println(data);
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
            }

            if (!currentLog.isEmpty() && shouldIncludePreviousLog) {
                finalLogMsg += currentLog + lineSeparator;
            }
            myReader.close();
        } catch (FileNotFoundException e) {
            logger.error(e.getMessage());
        }

        response.setMessageText(finalLogMsg);
        return response;
    }

    private void flushAllServerLogs() {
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

}
