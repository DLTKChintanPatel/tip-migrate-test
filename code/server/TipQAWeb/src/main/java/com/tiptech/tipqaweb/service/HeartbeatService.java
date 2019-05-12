// LINT_TAG 3462D85C8DF6957D8997044C71B3C58AD6159D9EDD480CAA1E99D471AC421418
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.ServiceRegistryDAO;
import com.tiptech.tipqadatamodel.util.NodeStatus;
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
@Service
@EnableScheduling
public class HeartbeatService implements Runnable {
    private final static Logger logger = LogManager.getLogger(HeartbeatService.class);
    @Getter
    public static long generatedId;
    private final ServiceRegistryDAO serviceRegistryDAO;

    @Autowired
    public HeartbeatService(ServiceRegistryDAO serviceRegistryDAO) {
        this.serviceRegistryDAO = serviceRegistryDAO;
    }

    @Override
    @Scheduled(cron = "0 */10 * * * *")
    public void run() {
        long updatedAt;

        if (Long.valueOf(0L).equals(generatedId)) {
            generatedId = serviceRegistryDAO.registerNode(NodeStatus.getIP(), NodeStatus.getPort());

        } else {
            updatedAt = serviceRegistryDAO.renewNode(generatedId);
            logger.info(updatedAt);
        }
    }
}
