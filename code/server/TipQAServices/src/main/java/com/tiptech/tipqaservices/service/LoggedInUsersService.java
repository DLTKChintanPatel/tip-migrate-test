// LINT_TAG FE8A2713861F965A0378E9A78FBB79E3ACBCB9C20D1408222065C5894D8B61F2
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.LoggedInUsersDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.GLoggedInUsers;
import com.tiptech.tipqadatamodel.domain.LoggedInUsersList;
import com.tiptech.tipqadatamodel.dto.LoggedInUserHistObjDTO;
import com.tiptech.tipqadatamodel.dto.LoggedInUsersHistResponseDTO;
import com.tiptech.tipqaservices.dto.LoggedInUsersRequestDTO;
import com.tiptech.tipqaservices.dto.LoggedInUsersResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;

@Service(value = "LoggedInUsersService")
public class LoggedInUsersService {
    @Autowired
    private LoggedInUsersDAO loggedInUsersDAO;

    @Autowired
    private UtilDAO utilDAO;

    public LoggedInUsersResponseDTO getLoggedInUsersList(LoggedInUsersRequestDTO request) throws Throwable {
        LoggedInUsersResponseDTO response = new LoggedInUsersResponseDTO();
        List<LoggedInUsersList> loggedInUsers = loggedInUsersDAO.getLoggedInUsers(request.isShowAllBu(), request.getBusinessUnit());
        response.setLoggedInUsersList(loggedInUsers);
        return response;
    }

    public boolean deleteLoggedInUsers(LoggedInUsersRequestDTO request, String sessionId) throws Throwable {
        return loggedInUsersDAO.deleteLoggedInUsers(request.getLoginId(), request.getBusinessUnit(), sessionId);
    }

    public void saveOrUpdateLoggedInUsers(LoggedInUsersRequestDTO request, String sessionId) throws Throwable {
        try {
            GLoggedInUsers userDetails = new GLoggedInUsers();
            userDetails.setLoginid(request.getLoginId());
            userDetails.setBusinessUnit(request.getBusinessUnit());
            userDetails.setSessionId(sessionId);
            boolean isLoginApi = request.getApi().toLowerCase().contains("login");
            loggedInUsersDAO.saveOrUpdateLoggedInUsers(userDetails, isLoginApi);
        } catch (Throwable e) {
            throw e;
        }
    }

    public LoggedInUsersHistResponseDTO getLoggedInUsersHist(LoggedInUsersRequestDTO request) {
        LoggedInUsersHistResponseDTO response = new LoggedInUsersHistResponseDTO();
        String bu = request.isShowAllBu() ? "!!!" : request.getBusinessUnit();
        Date date = utilDAO.getDBCurrentDate();
        List<LoggedInUserHistObjDTO> objList = loggedInUsersDAO.getUserHistObject(date ,bu);
        response.setLoginHistData(objList);
        return response;
    }
}
