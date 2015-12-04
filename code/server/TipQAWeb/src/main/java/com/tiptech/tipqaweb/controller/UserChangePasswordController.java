package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaweb.dto.UserChangePasswordRequestDTO;
import com.tiptech.tipqaweb.dto.UserChangePasswordResponseDTO;
import com.tiptech.tipqaweb.service.UserChangePasswordService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author rjw  12/2/15 : Created for Portal System use
 */

@RestController
public class UserChangePasswordController {

    @Autowired
    private UserChangePasswordService userChangePasswordService;

    public UserChangePasswordController() {
    }

    @RequestMapping(value = "/changePassword", method = RequestMethod.PUT)
    public UserChangePasswordResponseDTO portalLogin(@RequestBody UserChangePasswordRequestDTO userChangePasswordRequestDTO) {
        UserChangePasswordResponseDTO resp = userChangePasswordService.changepassword(userChangePasswordRequestDTO, true);
        return resp;
    }
    
}
