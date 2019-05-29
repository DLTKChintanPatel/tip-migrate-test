// LINT_TAG 10027AC69E5EAA6BE632A62F81E80FDE59528FE2DC74079F229D873C949A9252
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
@Service(value = "MessageJobLookupService")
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
