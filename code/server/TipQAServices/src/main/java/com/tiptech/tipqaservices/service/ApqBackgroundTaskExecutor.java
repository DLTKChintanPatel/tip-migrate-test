// LINT_TAG 34E6A4DC05BEF3C17D43C807B08712FC7098C234B12C2B8ED7BBAE6486BA6016
package com.tiptech.tipqaservices.service;

import java.util.Map;
import java.util.Date;
import java.util.List;
import java.util.Arrays;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Collections;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;
import org.apache.commons.collections.map.HashedMap;

import com.tiptech.tipqadatamodel.dao.ApqTypeDAO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.domain.ApqRecord;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.domain.ApqTypeHist;
import com.tiptech.tipqadatamodel.domain.ApqTaskPlan;
import com.tiptech.tipqadatamodel.dto.ApqTaskPlanDTO;
import com.tiptech.tipqadatamodel.dao.ApqTaskPlanDAO;
import com.tiptech.tipqadatamodel.dao.AdvProductQualityDAO;

import static java.util.Objects.isNull;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.beans.factory.annotation.Autowired;


@Service(value = "ApqBackgroundTaskExecutor")
public class ApqBackgroundTaskExecutor implements Runnable {

    private final static Logger logger = LogManager.getLogger(ApqBackgroundTaskExecutor.class);

    @Autowired
    private AdvProductQualityService advProductQualityService;

    @Autowired
    private AdvProductQualityDAO advProductQualityDAO;

    @Autowired
    private ApqTaskPlanDAO apqTaskPlanDAO;

    @Autowired
    private ApqTypeDAO apqTypeDAO;

    @Autowired
    private DateUtils dateUtils;

    @Override
    @Scheduled(fixedDelay = 60000)
    public void run() {
        logger.log(Level.DEBUG, "ApqBackgroundTaskExecutor Running");
        try {
            Date now = dateUtils.getCurrentDBDate();
            Map<String, ApqTypeHist> apqTypeHistMap = new HashedMap();
            List<ApqRecord> apqRecordList = advProductQualityDAO.getApqRecordsForScheduleStatusUpdate(now);

            if (!isNull(apqRecordList) && !apqRecordList.isEmpty()) {
                List<ApqRecord> apqRecordsToSave = new ArrayList<>();
                for (ApqRecord apqRecord : apqRecordList) {
                    String key = apqRecord.getApqType() + "#" + apqRecord.getTypeRev() + "#" + apqRecord.getBusinessUnit();
                    if (apqTypeHistMap.get(key) == null) {
                        ApqTypeHist apqTypeHist = apqTypeDAO.getApqTypeHist(apqRecord.getApqType(), apqRecord.getTypeRev(), Arrays.asList(apqRecord.getBusinessUnit()));
                        apqTypeHistMap.put(key, apqTypeHist);
                    }

                    List<ApqTaskPlan> apqTaskPlanList = apqTaskPlanDAO.getApqTaskPlanListByApqsn(apqRecord.getBusinessUnit(), apqRecord.getApqsn());

                    if (!isNull(apqTaskPlanList) && !apqTaskPlanList.isEmpty()) {
                        ApqTaskPlan headerPlan = null;
                        List<ApqTaskPlan> taskPlansToSave = new ArrayList<>();
                        List<ApqTaskPlanDTO> listToGetProcessingStatus = new ArrayList<>();
                        StringBuilder headerPlanStatus = new StringBuilder();

                        Collections.sort(apqTaskPlanList, new Comparator() {
                            @Override
                            public int compare(Object o1, Object o2) {
                                ApqTaskPlan obj1 = (ApqTaskPlan) o1;
                                ApqTaskPlan obj2 = (ApqTaskPlan) o2;
                                return obj1.getTaskSequence().compareTo(obj2.getTaskSequence());
                            }
                        });

                        for (ApqTaskPlan apqTaskPlan : apqTaskPlanList) {
                            ApqTaskPlanDTO apqTaskPlanDTO = new ApqTaskPlanDTO();
                            BeanUtils.copyProperties(apqTaskPlan, apqTaskPlanDTO);
                            advProductQualityService.evaluateScheduleStatus(apqTaskPlanDTO, headerPlanStatus);
                            listToGetProcessingStatus.add(apqTaskPlanDTO);

                            if ("T".equals(apqTaskPlan.getIsHeader())) {
                                if (!isNull(headerPlan) && !headerPlanStatus.toString().equals(headerPlan.getScheduleStatus())) {
                                    headerPlan.setScheduleStatus(headerPlanStatus.toString());
                                    taskPlansToSave.add(advProductQualityService.prepareTaskPlanBeforeSaving(headerPlan,
                                            EnumTypes.LOG_MESSAGE.SYSTEM.getValue(), now, null, null));
                                }
                                headerPlan = apqTaskPlan;
                                headerPlanStatus.setLength(0);
                            } else if (!isNull(apqTaskPlan.getScheduleStatus())
                                        && !apqTaskPlan.getScheduleStatus().equals(apqTaskPlanDTO.getScheduleStatus())) {
                                BeanUtils.copyProperties(apqTaskPlanDTO, apqTaskPlan);
                                taskPlansToSave.add(advProductQualityService.prepareTaskPlanBeforeSaving(apqTaskPlan,
                                        EnumTypes.LOG_MESSAGE.SYSTEM.getValue(), now, null, null));
                            }

                        }

                        if (!isNull(headerPlan) && !headerPlanStatus.toString().equals(headerPlan.getScheduleStatus())) {
                            headerPlan.setScheduleStatus(headerPlanStatus.toString());
                            taskPlansToSave.add(advProductQualityService.prepareTaskPlanBeforeSaving(headerPlan,
                                    EnumTypes.LOG_MESSAGE.SYSTEM.getValue(), now, null, null));
                        }


                        String processingStatus = advProductQualityService.getApqProcessingScheduleStatusFromTaskPlans(listToGetProcessingStatus);

                        if (!StringHelper.isNullorEmpty(processingStatus) && !processingStatus.equals(apqRecord.getScheduleStatus())) {
                            apqRecord.setScheduleStatus(processingStatus);
                            apqRecord.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                            apqRecord.setDateModified(now);
                            apqRecord.setRevision(apqRecord.getRevision() + 1);
                            apqRecordsToSave.add(apqRecord);
                        }

                        apqTaskPlanDAO.saveOrUpdateApqTaskPlanList(taskPlansToSave);
                    }
                }

                List<ApqTypeHist> apqTypeHistList = new ArrayList<>();
                for (ApqTypeHist apqTypeHist : apqTypeHistMap.values()) {
                    apqTypeHist.setNextRunDate(DateUtils.addDay(apqTypeHist.getNextRunDate(), 1));
                    apqTypeHistList.add(apqTypeHist);
                }

                apqTypeDAO.saveOrUpdateObjects(apqTypeHistList);
                advProductQualityDAO.updateApqRecordList(apqRecordsToSave);
            }

            logger.log(Level.DEBUG, "ApqBackgroundTaskExecutor Stopped");

        } catch (Exception e) {
            logger.error("ApqBackgroundTaskExecutor Exception: " + e.getMessage(), e);
        }
    }
}
