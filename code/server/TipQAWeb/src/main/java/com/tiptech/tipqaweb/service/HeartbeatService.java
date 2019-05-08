// LINT_TAG 2F8E91DF8F17780D31DE8306BCA7B6F6DD437F7B2AEDC5D8482812F692145062
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.ServiceRegistryDAO;
import lombok.Getter;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.net.InetAddress;
import java.net.UnknownHostException;

/**
 * @author touhid
 */
@Service
@EnableScheduling
public class HeartbeatService implements Runnable {
    @Getter
    public static long generatedId;

    private final static Logger logger = LogManager.getLogger(HeartbeatService.class);
    private final ServiceRegistryDAO serviceRegistryDAO;

    @Autowired
    public HeartbeatService(ServiceRegistryDAO serviceRegistryDAO) {
        this.serviceRegistryDAO = serviceRegistryDAO;
    }

    @Override
    @Scheduled(cron = "0 */10 * * * *")
    public void run() {
        long updatedAt;
        String privateHostAddress;
        int port = 8080;

        if (Long.valueOf(0L).equals(generatedId)) {
            try {
                privateHostAddress = InetAddress.getLocalHost().getHostAddress();
                generatedId = serviceRegistryDAO.registerNode(privateHostAddress, port);
            } catch (UnknownHostException e) {
                logger.error(e);
            }
        } else {
            updatedAt = serviceRegistryDAO.renewNode(generatedId);
            logger.info(updatedAt);
        }
    }
}
