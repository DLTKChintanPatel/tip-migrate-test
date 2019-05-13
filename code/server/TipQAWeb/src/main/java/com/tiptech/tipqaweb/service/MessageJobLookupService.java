// LINT_TAG 78FA39BA491ECDA46F98E0ED411272EB635F5EFC4997537E8DB365B17261E9B0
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
