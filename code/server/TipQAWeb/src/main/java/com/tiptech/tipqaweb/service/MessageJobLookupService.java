// LINT_TAG 1CDF2F58E3D4BF23E094581AA1A637E681929C3F3DE89D2899BCB1804CB711F4
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.MessageJobDAO;
import com.tiptech.tipqadatamodel.domain.MessageJob;
import com.tiptech.tipqadatamodel.util.NodeStatus;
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
public class MessageJobLookupService implements Runnable {
    private final MessageJobDAO messageJobDAO;
    private final PushNotificationService pushNotificationService;

    @Autowired
    public MessageJobLookupService(
            MessageJobDAO messageJobDAO,
            PushNotificationService pushNotificationService
    ) {
        this.messageJobDAO = messageJobDAO;
        this.pushNotificationService = pushNotificationService;
    }


    @Override
    @Scheduled(cron = "10 * * * * *")
    public void run() {
        List<MessageJob> jobs;

        jobs = messageJobDAO.getPendingJobs(NodeStatus.getNodeId());

        if (jobs.isEmpty()) {
            return;
        }

        for (MessageJob job : jobs) {
            pushNotificationService.publish(job);
            messageJobDAO.completeJob(job.getId());
        }
    }
}
