// LINT_TAG C99A5C829DC6C887430EE4D07F8A325F95D35B4373FD0C378395AFBC0EB41C16
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.ServiceRegistryDAO;
import com.tiptech.tipqadatamodel.domain.ServiceRegistry;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * @author touhid
 */
@Service(value = "SweepService")
@EnableScheduling
public class SweepService implements Runnable {
    private final static Logger logger = LogManager.getLogger(MessageJobLookupService.class);
    private final ServiceRegistryDAO serviceRegistryDAO;

    @Autowired
    public SweepService(ServiceRegistryDAO serviceRegistryDAO) {
        this.serviceRegistryDAO = serviceRegistryDAO;
    }

    @Override
    @Scheduled(cron = "0 */60 * * * *")
    public void run() {
        logger.log(Level.DEBUG, "MRAS : SweepService heartbeat");
        List<ServiceRegistry> nodes;
        nodes = serviceRegistryDAO.getOrphanNodes(60);

        if (nodes.isEmpty()) {
            return;
        }

        serviceRegistryDAO.removeNodes(nodes);
    }
}
