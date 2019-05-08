// LINT_TAG 9B21BA8A276B89C66F139CDCBC3AF0CBAC41AD9872AB131250A413EAF4A9B9C8
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.ServiceRegistryDAO;
import com.tiptech.tipqadatamodel.domain.ServiceRegistry;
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
@Service
@EnableScheduling
public class SweepService implements Runnable {
    private final static Logger logger = LogManager.getLogger(HeartbeatService.class);
    private final ServiceRegistryDAO serviceRegistryDAO;

    @Autowired
    public SweepService(ServiceRegistryDAO serviceRegistryDAO) {
        this.serviceRegistryDAO = serviceRegistryDAO;
    }

    @Override
    @Scheduled(cron = "0 */60 * * * *")
    public void run() {
        List<ServiceRegistry> nodes;
        nodes = serviceRegistryDAO.getOrphanNodes(60);
        try {
            serviceRegistryDAO.removeNodes(nodes);
        } catch (Throwable e) {
            logger.error(e);
        }
    }
}
