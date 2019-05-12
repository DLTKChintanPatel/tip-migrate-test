// LINT_TAG 902886E608FD31D7D0F2712FCB8307214DF08F96277A538F40383DFBFC5AC4B4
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
        generatedId = serviceRegistryDAO.registerNode(NodeStatus.getIP(), NodeStatus.getPort());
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
