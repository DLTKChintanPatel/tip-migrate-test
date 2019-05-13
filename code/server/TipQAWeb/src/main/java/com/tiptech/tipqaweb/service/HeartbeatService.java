// LINT_TAG 8A8DDBEC7384599B81A09D42DC6CF2365BC85D1AA33FE044E46C1BD306A4616C
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.ServiceRegistryDAO;
import lombok.Getter;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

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
        long updatedAt;

        updatedAt = serviceRegistryDAO.renewNode(generatedId);
        logger.info(updatedAt);
    }
}
