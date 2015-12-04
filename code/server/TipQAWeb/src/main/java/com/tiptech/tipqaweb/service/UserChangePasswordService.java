package com.tiptech.tipqaweb.service;

import com.tiptech.tipqaweb.dto.UserChangePasswordRequestDTO;
import com.tiptech.tipqaweb.dto.UserChangePasswordResponseDTO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.security.authentication.encoding.ShaPasswordEncoder;
import org.springframework.stereotype.Service;

/**
 *
 * @author rjw 12/2/15 : Created for Portal System use
 */
@Service
@Scope("singleton")

public class UserChangePasswordService {

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private UserDAO userDAO;
    
    public UserChangePasswordResponseDTO changepassword(UserChangePasswordRequestDTO userLoginRequestDTO, boolean isPortal) {
        UserChangePasswordResponseDTO userChangePasswordResponseDTO = new UserChangePasswordResponseDTO();
        final String loginId = userLoginRequestDTO.getLoginId();
        final String password = userLoginRequestDTO.getPassword();
        final String newpassword = userLoginRequestDTO.getNewpassword();
        AcIds acIds = businessUnitDAO.getAcIds(loginId);

        userChangePasswordResponseDTO.setIsSuccess(false);
        userChangePasswordResponseDTO.setMessage("Update failed");
        if (!validate(loginId, password, acIds)) {
            userChangePasswordResponseDTO.setMessage("Invalid LoginID/Password");
            return userChangePasswordResponseDTO;
        }

        final String hashedPassword = getHash(loginId, newpassword);
        final int modifications = userDAO.UpdatePassword(loginId, hashedPassword);
        if (modifications == 1) {
            userChangePasswordResponseDTO.setIsSuccess(true);
            userChangePasswordResponseDTO.setMessage("Success");            
        }
        return userChangePasswordResponseDTO;
    }
    
    private boolean validate(String user, String password, AcIds acIds) {
        boolean isValid = false;

        final String hashedPassword = getHash(user, password);
        if (hashedPassword.equals(acIds.getPasswd())) {
            isValid = true;
        }
        return isValid;
    }
    
    private String getHash(String user, String password) {
        ShaPasswordEncoder passwordEncoder = new ShaPasswordEncoder(256);
        final String hashedPassword = passwordEncoder.encodePassword(user + password, "").toUpperCase();
        return hashedPassword;
    }
    
}
