// LINT_TAG 7FE13987EE9498532ED7D0AB496E2826CEAA7A065AF9F6A84AB9F3087CD57DBA
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.ServiceRegistryDAO;
import lombok.Getter;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.util.Date;

/**
 * @author touhid
 */
@Service(value = "HeartbeatService")
@EnableScheduling
public class HeartbeatService implements Runnable {
    private final static Logger logger = LogManager.getLogger(HeartbeatService.class);
    @Getter
    public static String generatedId;
    private final ServiceRegistryDAO serviceRegistryDAO;

    @Autowired
    public HeartbeatService(ServiceRegistryDAO serviceRegistryDAO) {
        this.serviceRegistryDAO = serviceRegistryDAO;
        generatedId = serviceRegistryDAO.registerNode();
        logger.info(generatedId);
    }

    @Override
    @Scheduled(cron = "0 */10 * * * *")
    public void run() {
        Date updatedAt;

        updatedAt = serviceRegistryDAO.renewNode(generatedId);
        logger.info(updatedAt);
    }
}
