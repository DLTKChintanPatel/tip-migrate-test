// LINT_TAG B5543BD4EF7FB661BA508BF60427902778DD6451C57A14D469243DBD557EBB5B
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AcIdsDAO;
import com.tiptech.tipqadatamodel.dao.LoggedInUsersDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.GAudit;
import com.tiptech.tipqadatamodel.domain.GLoggedInUsers;
import com.tiptech.tipqadatamodel.domain.LoggedInUsersList;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoggedInUserHistObjDTO;
import com.tiptech.tipqadatamodel.dto.LoggedInUsersHistResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqaservices.dto.LoggedInUsersCountDTO;
import com.tiptech.tipqaservices.dto.LoggedInUsersRequestDTO;
import com.tiptech.tipqaservices.dto.LoggedInUsersResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

@Service(value = "LoggedInUsersService")
public class LoggedInUsersService {
    @Autowired
    private LoggedInUsersDAO loggedInUsersDAO;

    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private AcIdsDAO acIdsDAO;

    @Autowired
    private UserInfo userInfo;

    public LoggedInUsersResponseDTO getLoggedInUsersList(LoggedInUsersRequestDTO request) throws Throwable {
        LoggedInUsersResponseDTO response = new LoggedInUsersResponseDTO();
        List<LoggedInUsersList> loggedInUsers = loggedInUsersDAO.getLoggedInUsers(request.isShowAllBu(), request.getBusinessUnit(), userInfo.getLoginId(),request.isLastActivity());
        response.setLoggedInUsersList(loggedInUsers);

        List<String> loginIds = loggedInUsers.stream().map(x -> x.getLoginId()).collect(Collectors.toList());

        if (loginIds.size()!=0) {
            List<AcIds> acIdsList = acIdsDAO.getAcIdsList(loginIds);
            loggedInUsers = loggedInUsers.stream().map(user -> {
                AcIds acIds = acIdsList.stream().filter(x -> x.getLoginid().equals(user.getLoginId())).findFirst().orElse(new AcIds());
                user.setFirstName(acIds.getFirstname());
                user.setLastName(acIds.getLastname());
                return user;
            }).collect(Collectors.toList());
        }

        return response;
    }

    public boolean deleteLoggedInUsers(LoggedInUsersRequestDTO request, String sessionId) throws Throwable {
        return loggedInUsersDAO.deleteLoggedInUsers(request.getLoginId(), request.getBusinessUnit(), sessionId);
    }

    public void saveOrUpdateLoggedInUsers(LoggedInUsersRequestDTO request, String sessionId, String client) throws Throwable {
        if (loggedInUsersDAO.isSessionLoggedOut(request.getLoginId(), request.getBusinessUnit(), sessionId)) {
            return;
        }
        try {
            GLoggedInUsers userDetails = new GLoggedInUsers();
            userDetails.setLoginid(request.getLoginId());
            userDetails.setBusinessUnit(request.getBusinessUnit());
            userDetails.setSessionId(sessionId);
            userDetails.setWorkflow(request.getWorkflow());
            userDetails.setReadOnly(request.getReadOnly());
            boolean isLoginApi = request.getApi().toLowerCase().contains("login");
            loggedInUsersDAO.saveOrUpdateLoggedInUsers(userDetails, isLoginApi, client);

            /** Update GAudit table also when a server side call is made */
            GAudit gAudit = new GAudit();
            gAudit.setLoginid(request.getLoginId());
            gAudit.setOsuser(request.getLoginId());
            gAudit.setBusinessUnit(request.getBusinessUnit());
            gAudit.setSessionName(sessionId);
            gAudit.setModulefrom(request.getWorkflow());
            gAudit.setModuleid(request.getWorkflow());
            gAudit.setReadOnly(request.getReadOnly());
            loggedInUsersDAO.saveOrUpdateGAudit(gAudit, client);
        } catch (Throwable e) {
            throw e;
        }
    }

    public LoggedInUsersHistResponseDTO getLoggedInUsersHist(LoggedInUsersRequestDTO request) {
        LoggedInUsersHistResponseDTO response = new LoggedInUsersHistResponseDTO();
        String bu = request.isShowAllBu() ? "!!!" : request.getBusinessUnit();
        Date date = utilDAO.getCurrentUTCDate();
        List<LoggedInUserHistObjDTO> tipqaLoginHistData = loggedInUsersDAO.getUserHistObject(date ,bu, "T");
        response.setTipqaLoginHistData(tipqaLoginHistData);
        List<LoggedInUserHistObjDTO> tipSfeLoginHistData = loggedInUsersDAO.getUserHistObject(date ,bu, "S");
        response.setTipSfeLoginHistData(tipSfeLoginHistData);
        List<LoggedInUserHistObjDTO> readOnlyLoginHistData = loggedInUsersDAO.getUserHistObject(date ,bu, "R");
        response.setReadOnlyLoginHistData(readOnlyLoginHistData);
        return response;
    }

    public LoggedInUsersResponseDTO getModuleLicenseUsageData(BaseRequestDTO request) throws Throwable {
        LoggedInUsersResponseDTO response = new LoggedInUsersResponseDTO();
        Date date = utilDAO.getCurrentUTCDate();
        date = DateUtils.truncate(date);
        String bu = request.getBusinessUnit(); // For select data from all business unit we are using '!!!'
        LoggedInUsersCountDTO tipQaCnt = new LoggedInUsersCountDTO();
        LoggedInUsersCountDTO tipSfeCnt = new LoggedInUsersCountDTO();
        LoggedInUsersCountDTO readOnlyCnt = new LoggedInUsersCountDTO();
        
        populateCurrentUserCounts(tipQaCnt, tipSfeCnt, readOnlyCnt, date, bu);
        populateWeekUserCounts(tipQaCnt, tipSfeCnt, readOnlyCnt, date, bu);
        populateMonthUserCounts(tipQaCnt, tipSfeCnt, readOnlyCnt, date, bu);

        response.setTipQaCnt(tipQaCnt);
        response.setTipSfeCnt(tipSfeCnt);
        response.setReadOnlyCnt(readOnlyCnt);

        return response;
    }

    private void populateCurrentUserCounts(LoggedInUsersCountDTO tipQaCnt, LoggedInUsersCountDTO tipSfeCnt,
                                           LoggedInUsersCountDTO readOnlyCnt, Date date, String bu) {
        populateCurrentUserCountsBasedOnWorkflow(tipQaCnt, date, bu, "T");
        populateCurrentUserCountsBasedOnWorkflow(tipSfeCnt, date, bu, "S");
        populateCurrentUserCountsBasedOnWorkflow(readOnlyCnt, date, bu, "R");
    }

    private void populateCurrentUserCountsBasedOnWorkflow(LoggedInUsersCountDTO userCnt, Date date, String bu, String workflow) {
        Object[] userCounts = loggedInUsersDAO.getLicenseUsageCurrent(date, bu, workflow);;
        if (userCounts != null) {
            userCnt.setCurrentPeak(userCounts[0] != null ? Long.parseLong(((Number) userCounts[0]).toString()) : 0L);
            userCnt.setCurrentAvg(userCounts[1] != null ? Long.parseLong(((Number) userCounts[1]).toString()) : 0L);
        }
    }

    private void populateWeekUserCounts(LoggedInUsersCountDTO tipQaCnt, LoggedInUsersCountDTO tipSfeCnt,
                                           LoggedInUsersCountDTO readOnlyCnt, Date date, String bu) {
        populateWeekUserCountsBasedOnWorkflow(tipQaCnt, date, bu, "T");
        populateWeekUserCountsBasedOnWorkflow(tipSfeCnt, date, bu, "S");
        populateWeekUserCountsBasedOnWorkflow(readOnlyCnt, date, bu, "R");
    }

    private void populateWeekUserCountsBasedOnWorkflow(LoggedInUsersCountDTO userCnt, Date date, String bu, String workflow) {
        Object[] userCounts = loggedInUsersDAO.getLicenseUsageWeek(date, bu, workflow);
        if (userCounts != null) {
            userCnt.setWeekPeak(userCounts[0] != null ? Long.parseLong(((Number) userCounts[0]).toString()) : 0L);
            userCnt.setWeekAvg(userCounts[1] != null ? Long.parseLong(((Number) userCounts[1]).toString()) : 0L);
        }
    }

    private void populateMonthUserCounts(LoggedInUsersCountDTO tipQaCnt, LoggedInUsersCountDTO tipSfeCnt,
                                        LoggedInUsersCountDTO readOnlyCnt, Date date, String bu) {
        populateMonthUserCountsBasedOnWorkflow(tipQaCnt, date, bu, "T");
        populateMonthUserCountsBasedOnWorkflow(tipSfeCnt, date, bu, "S");
        populateMonthUserCountsBasedOnWorkflow(readOnlyCnt, date, bu, "R");
    }

    private void populateMonthUserCountsBasedOnWorkflow(LoggedInUsersCountDTO userCnt, Date date, String bu, String workflow) {
        Object[] userCounts = loggedInUsersDAO.getLicenseUsageMonth(date, bu, workflow);
        if (userCounts != null) {
            userCnt.setMonthPeak(userCounts[0] != null ? Long.parseLong(((Number) userCounts[0]).toString()) : 0L);
            userCnt.setMonthAvg(userCounts[1] != null ? Long.parseLong(((Number) userCounts[1]).toString()) : 0L);
        }
    }

    public GAudit getGAuditRecordsByLoginId(String loginId) throws Throwable {
         List<GAudit> gAuditList = loggedInUsersDAO.getGAuditRecordsByLoginId(loginId);
         if(gAuditList != null && !gAuditList.isEmpty()){
             return gAuditList.get(0);
         }
         return null;
    }
}
