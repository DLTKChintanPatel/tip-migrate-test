// LINT_TAG E10B734D86C2E2337E25CB9CBBD955A7F1754DC8F15F47B88507876462150948
package com.tiptech.tipqaservices.service;

import java.util.Map;
import java.util.Date;
import java.util.List;
import java.util.Arrays;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Collections;

import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;
import org.apache.commons.collections.map.HashedMap;

import com.tiptech.tipqadatamodel.dao.ApqTypeDAO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.domain.ApqRecord;
import com.tiptech.tipqadatamodel.domain.GTaskCode;
import com.tiptech.tipqadatamodel.dao.DmTaskCodeDAO;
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
    private DmTaskCodeDAO dmTaskCodeDAO;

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
                for (ApqRecord apqRecord : apqRecordList) {
                    String key = apqRecord.getApqType() + "#" + apqRecord.getTypeRev() + "#" + apqRecord.getBusinessUnit();
                    if (apqTypeHistMap.get(key) == null) {
                        ApqTypeHist apqTypeHist = apqTypeDAO.getApqTypeHist(apqRecord.getApqType(), apqRecord.getTypeRev(), Arrays.asList(apqRecord.getBusinessUnit()));
                        apqTypeHistMap.put(key, apqTypeHist);
                    }

                    List<ApqTaskPlan> apqTaskPlanList = apqTaskPlanDAO.getApqTaskPlanListByApqsn(apqRecord.getBusinessUnit(), apqRecord.getApqsn());

                    if (!isNull(apqTaskPlanList) && !apqTaskPlanList.isEmpty()) {
                        boolean allBlank = true;
                        boolean anyLateTask = false;
                        boolean anyPendingTask = false;
                        ApqTaskPlan headerPlan = null;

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
                            advProductQualityService.evaluateScheduleStatus(apqTaskPlanDTO, headerPlan);
                            BeanUtils.copyProperties(apqTaskPlanDTO, apqTaskPlan);

                            GTaskCode gTaskCode = dmTaskCodeDAO.getDMTaskCode(Arrays.asList(apqTaskPlan.getBusinessUnit()), apqTaskPlan.getTaskCode(), "A");
                            if (!isNull(gTaskCode) && "T".equals(gTaskCode.getAlwScheduleStatImpactApq()) && StringHelper.isNullorEmpty(apqTaskPlan.getScheduleStatus())) {
                                if ("Pending".equals(apqTaskPlan.getScheduleStatus())) {
                                    anyPendingTask = true;
                                }
                                if ("Late".equals(apqTaskPlan.getScheduleStatus())) {
                                    anyLateTask = true;
                                }
                            }
                            allBlank &= (StringHelper.isNullorEmpty(apqTaskPlan.getScheduleStatus()));
                            if ("T".equals(apqTaskPlan.getIsHeader())) {
                                headerPlan = apqTaskPlan;
                            }
                        }

                        if (allBlank) {
                            apqRecord.setScheduleStatus("Green");
                        } else if (anyLateTask) {
                            apqRecord.setScheduleStatus("Red");
                        } else if (anyPendingTask) {
                            apqRecord.setScheduleStatus("Yellow");
                        }
                        apqTaskPlanDAO.saveOrUpdateObjects(apqTaskPlanList);
                    }
                }

                List<ApqTypeHist> apqTypeHistList = new ArrayList<>();
                for (ApqTypeHist apqTypeHist : apqTypeHistMap.values()) {
                    apqTypeHist.setNextRunDate(dateUtils.addOrSubtractBusinessDays(apqTypeHist.getNextRunDate(), 1));
                    apqTypeHistList.add(apqTypeHist);
                }

                apqTypeDAO.saveOrUpdateObjects(apqTypeHistList);
                advProductQualityDAO.saveOrUpdateObjects(apqRecordList);
            }

            logger.log(Level.DEBUG, "ApqBackgroundTaskExecutor Stopped");

        } catch (Exception e) {
            logger.error("ApqBackgroundTaskExecutor Exception: " + e.getMessage(), e);
        }
    }
}
