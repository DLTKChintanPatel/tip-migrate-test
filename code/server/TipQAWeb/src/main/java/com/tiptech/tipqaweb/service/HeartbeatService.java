// LINT_TAG 629DE54A418DA49B283328F7521A238136A5047E85FFB5CE335F95C32C8C6AC5
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.ServiceRegistryDAO;
import lombok.Getter;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import jakarta.annotation.PostConstruct;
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
    }

    @PostConstruct
    public void init() {
        // registerNode() writes to the DB — running async avoids blocking startup.
        // run() already handles a missing/null generatedId via re-registration.
        Thread t = new Thread(() -> {
            generatedId = serviceRegistryDAO.registerNode();
            logger.info(generatedId);
        }, "heartbeat-register");
        t.setDaemon(true);
        t.start();
    }

    @Override
    @Scheduled(cron = "0 */10 * * * *")
    public void run() {
        logger.log(Level.DEBUG, "HeartbeatService");
        try {
            Date updatedAt = serviceRegistryDAO.renewNode(generatedId);
            logger.info(updatedAt);
        } catch (IllegalArgumentException e) {
            logger.warn("HeartbeatService: node {} not found in registry, attempting re-registration", generatedId);
            try {
                generatedId = serviceRegistryDAO.registerNode();
                logger.info("HeartbeatService: re-registered as node {}", generatedId);
            } catch (Exception re) {
                logger.warn("HeartbeatService: re-registration also failed", re);
            }
        } catch (Exception e) {
            logger.warn("HeartbeatService: failed to renew heartbeat for node {}", generatedId, e);
        }
    }
}
