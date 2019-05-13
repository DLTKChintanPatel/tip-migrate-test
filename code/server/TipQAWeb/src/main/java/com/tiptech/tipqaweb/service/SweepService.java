// LINT_TAG F1C54AC315DFEDB0D16F59EC12B6B09EEF2DC4AEAB8613A5F14AC7E9CDEDA2B1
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
@Service(value = "SweepService")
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
