// LINT_TAG B30F41AAEC0F54DC6CB2EFA21B04EB02C92641B9124539BFCA9012BE14460B12
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.ServiceRegistryDAO;
import com.tiptech.tipqadatamodel.domain.ServiceRegistry;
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

        if (nodes.isEmpty()) {
            return;
        }

        serviceRegistryDAO.removeNodes(nodes);
    }
}
