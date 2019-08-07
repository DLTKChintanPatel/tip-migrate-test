// LINT_TAG F7D344293A073CC0C97E6EE836A0E6EB0362EED3CAAE8427FE4956609076972C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.LoggedInUsersList;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class LoggedInUsersResponseDTO extends BaseDTO {
    List<LoggedInUsersList> loggedInUsersList;

    public LoggedInUsersResponseDTO() {
    }

    public LoggedInUsersResponseDTO(List<LoggedInUsersList> loggedInUsersList) {
        this.loggedInUsersList = loggedInUsersList;
    }

    public List<LoggedInUsersList> getLoggedInUsersList() {
        return loggedInUsersList;
    }

    public void setLoggedInUsersList(List<LoggedInUsersList> loggedInUsersList) {
        this.loggedInUsersList = loggedInUsersList;
    }
}
