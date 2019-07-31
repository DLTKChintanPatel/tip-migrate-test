// LINT_TAG 8B6C81BC2F041F290E43A60AA40DB2152E95A4C0D9E38223DB1B813B939A3B81
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.LoggedInUsersDAO;
import com.tiptech.tipqadatamodel.domain.LoggedInUsersList;
import com.tiptech.tipqaservices.dto.LoggedInUsersResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service(value = "LoggedInUsersService")
public class LoggedInUsersService {
    @Autowired
    private LoggedInUsersDAO loggedInUsersDAO;

    public LoggedInUsersResponseDTO getLoggedInUsersList() {
        LoggedInUsersResponseDTO response = new LoggedInUsersResponseDTO();
        List<LoggedInUsersList> loggedInUsers = loggedInUsersDAO.getLoggedInUsers();
        response.setLoggedInUsersList(loggedInUsers);
        return response;
    }
}
