// LINT_TAG 7084E4D15FC384641FE61AFAB8F9AAEFE6E7A03B727613CCC9CB9ED83DB8800C
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.LoggedInUsersDAO;
import com.tiptech.tipqadatamodel.domain.LoggedInUsersList;
import com.tiptech.tipqaservices.dto.LoggedInUsersRequestDTO;
import com.tiptech.tipqaservices.dto.LoggedInUsersResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service(value = "LoggedInUsersService")
public class LoggedInUsersService {
    @Autowired
    private LoggedInUsersDAO loggedInUsersDAO;

    public LoggedInUsersResponseDTO getLoggedInUsersList() throws Throwable {
        LoggedInUsersResponseDTO response = new LoggedInUsersResponseDTO();
        List<LoggedInUsersList> loggedInUsers = loggedInUsersDAO.getLoggedInUsers();
        response.setLoggedInUsersList(loggedInUsers);
        return response;
    }

    public boolean deleteLoggedInUsers(LoggedInUsersRequestDTO request) throws Throwable {
        return loggedInUsersDAO.deleteLoggedInUsers(request.getLoginId(), request.getBusinessUnit());
    }
}
