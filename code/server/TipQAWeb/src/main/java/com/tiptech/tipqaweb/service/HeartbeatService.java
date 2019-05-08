// LINT_TAG 848C5472C293228279E6932735BFBBE12247D1369C18128EC71BD9B953C84150
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.ServiceRegistryDAO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import javax.servlet.ServletContextEvent;
import javax.servlet.ServletContextListener;
import java.net.InetAddress;
import java.net.UnknownHostException;

/**
 * @author touhid
 */
@Service
@EnableScheduling
public class HeartbeatService implements Runnable, ServletContextListener {
    private final static Logger logger = LogManager.getLogger(HeartbeatService.class);
    private static long generatedId;

    private final ServiceRegistryDAO serviceRegistryDAO;

    @Autowired
    public HeartbeatService(ServiceRegistryDAO serviceRegistryDAO) {
        this.serviceRegistryDAO = serviceRegistryDAO;
    }

    @Override
    @Scheduled(cron = "0 */1 * * * *")
    public void run() {
        long updatedAt;
        String privateHostAddress;
        int port = 8080;

        if (Long.valueOf(0L).equals(generatedId)) {
            try {
                privateHostAddress = InetAddress.getLocalHost().getHostAddress();
                generatedId = serviceRegistryDAO.register(privateHostAddress, port);
            } catch (UnknownHostException e) {
                System.exit(1);
            }
        } else {
            updatedAt = serviceRegistryDAO.renew(generatedId);
            logger.info(updatedAt);
        }
    }

    @Override
    public void contextInitialized(ServletContextEvent event) {
        logger.info(event.getServletContext().getServerInfo());
    }

    @Override
    public void contextDestroyed(ServletContextEvent sce) {
        logger.info("finalize");
    }
}
