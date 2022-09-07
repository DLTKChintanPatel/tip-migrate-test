// LINT_TAG 7A7FA93D702725C73D91589CEA647DD5D6B00AB8FA67C726B02139E6021BED2B
package com.tiptech.tipqaservices.service;

import java.util.HashMap;
import java.util.Map;
import java.util.Date;
import java.util.List;
import java.util.Arrays;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Collections;
import java.util.stream.Collectors;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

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

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private UtilService utilService;

    @Override
    @Scheduled(fixedDelay = 60000)
    public void run() {
        logger.log(Level.DEBUG, "ApqBackgroundTaskExecutor Running");
        try {
            Date now = dateUtils.getCurrentUTCDate();
            Map<String, Boolean> apqTypeHistMap = new HashMap<>();
            List<ApqRecord> apqRecordList = advProductQualityDAO.getApqRecordsForScheduleStatusUpdate(now);

            if (!isNull(apqRecordList) && !apqRecordList.isEmpty()) {
                List<String> businessUnitList =
                        apqRecordList.stream().filter(agent -> !StringHelper.isNullorEmpty(agent.getBusinessUnit()))
                                .map(ApqRecord::getBusinessUnit)
                                .distinct()
                                .collect(Collectors.toList());
                if (!utilService.canRunScheduler(businessUnitList)) {
                    return;
                }
                for (ApqRecord apqRecord : apqRecordList) {
                    Transaction tx = null;
                    Session session = sessionFactory.openSession();
                    try {
                        tx = session.beginTransaction();
                        processApqRecordTaskPlans(session, apqRecord, now, apqTypeHistMap);
                        tx.commit();
                    } catch (Exception e) {
                        e.printStackTrace();
                        if (tx != null) {
                            tx.rollback();
                        }
                    } finally {
                        session.close();
                    }
                }
            }

            logger.log(Level.DEBUG, "ApqBackgroundTaskExecutor Stopped");

        } catch (Exception e) {
            logger.error("ApqBackgroundTaskExecutor Exception: " + e.getMessage(), e);
        }
    }

    private void processApqRecordTaskPlans(Session session, ApqRecord apqRecord, Date currentDate, Map<String, Boolean> apqTypeHistMap) throws Exception {
        List<ApqTaskPlan> apqTaskPlanList = apqTaskPlanDAO.getApqTaskPlanListByApqsn(session, apqRecord.getBusinessUnit(), apqRecord.getApqsn());
        if (!isNull(apqTaskPlanList) && !apqTaskPlanList.isEmpty()) {
            sortApqTaskPlanList(apqTaskPlanList);
            ApqTaskPlan headerPlan = null;
            List<ApqTaskPlanDTO> listToGetProcessingStatus = new ArrayList<>();
            StringBuilder headerPlanStatus = new StringBuilder();

            for (ApqTaskPlan apqTaskPlan : apqTaskPlanList) {
                ApqTaskPlanDTO apqTaskPlanDTO = new ApqTaskPlanDTO();
                BeanUtils.copyProperties(apqTaskPlan, apqTaskPlanDTO);
                // Created a new ticket TWJ-6097 for fixing Header task's schedule status for background executor. evaluateAllTaskToPopulateHeaderTaskStatus might need to send true under that issue.
                // sending evaluateAllTaskToPopulateHeaderTaskStatus false under this issue so that current behavior remain same for apq background executor.
                advProductQualityService.evaluateScheduleStatus(apqTaskPlanDTO, headerPlanStatus, false, false);
                listToGetProcessingStatus.add(apqTaskPlanDTO);

                if ("T".equals(apqTaskPlan.getIsHeader())) {
                    if (!isNull(headerPlan) && !headerPlanStatus.toString().equals(headerPlan.getScheduleStatus())) {
                        headerPlan.setScheduleStatus(headerPlanStatus.toString());
                        apqTaskPlanDAO.saveOrUpdateApqTaskPlan(session, advProductQualityService.prepareTaskPlanBeforeSaving(session, headerPlan,
                                EnumTypes.LOG_MESSAGE.SYSTEM.getValue(), currentDate, null, null));
                    }
                    headerPlan = apqTaskPlan;
                    headerPlanStatus.setLength(0);
                } else if (!isNull(apqTaskPlan.getScheduleStatus())
                        && !apqTaskPlan.getScheduleStatus().equals(apqTaskPlanDTO.getScheduleStatus())) {
                    BeanUtils.copyProperties(apqTaskPlanDTO, apqTaskPlan);
                    apqTaskPlanDAO.saveOrUpdateApqTaskPlan(session, advProductQualityService.prepareTaskPlanBeforeSaving(session, apqTaskPlan,
                            EnumTypes.LOG_MESSAGE.SYSTEM.getValue(), currentDate, null, null));
                }
            }

            if (!isNull(headerPlan) && !headerPlanStatus.toString().equals(headerPlan.getScheduleStatus())) {
                headerPlan.setScheduleStatus(headerPlanStatus.toString());
                apqTaskPlanDAO.saveOrUpdateApqTaskPlan(session, advProductQualityService.prepareTaskPlanBeforeSaving(session, headerPlan,
                        EnumTypes.LOG_MESSAGE.SYSTEM.getValue(), currentDate, null, null));
            }

            String processingStatus = advProductQualityService.getApqProcessingScheduleStatusFromTaskPlans(listToGetProcessingStatus);
            if (!StringHelper.isNullorEmpty(processingStatus) && !processingStatus.equals(apqRecord.getScheduleStatus())) {
                apqRecord.setScheduleStatus(processingStatus);
                session.saveOrUpdate(advProductQualityService.prepareApqRecordForSaving(apqRecord, EnumTypes.LOG_MESSAGE.SYSTEM.getValue(), currentDate));
            }
        }

        String key = getApqTypeHistMapKey(apqRecord);
        if (apqTypeHistMap.get(key) == null) {
            ApqTypeHist apqTypeHist = apqTypeDAO.getApqTypeHist(session, apqRecord.getApqType(), apqRecord.getTypeRev(), Arrays.asList(apqRecord.getBusinessUnit()));
            apqTypeHist.setNextRunDate(DateUtils.addDay(apqTypeHist.getNextRunDate(), 1));
            session.save(apqTypeHist);
            apqTypeHistMap.put(key, true);
        }
    }

    private String getApqTypeHistMapKey(ApqRecord apqRecord) {
        return apqRecord.getApqType() + "#" + apqRecord.getTypeRev() + "#" + apqRecord.getBusinessUnit();
    }

    private void sortApqTaskPlanList(List<ApqTaskPlan> apqTaskPlanList) {
        Collections.sort(apqTaskPlanList, new Comparator() {
            @Override
            public int compare(Object o1, Object o2) {
                ApqTaskPlan obj1 = (ApqTaskPlan) o1;
                ApqTaskPlan obj2 = (ApqTaskPlan) o2;
                return obj1.getTaskSequence().compareTo(obj2.getTaskSequence());
            }
        });
    }
}
