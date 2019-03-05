// LINT_TAG F263B7016D0343E6446A4846835D16E4E0F319ACDB8F7FDD574FB4D8E53F2CCE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.api.security;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqaweb.security.JwtUtil;
import com.tiptech.tipqaweb.security.model.JwtUser;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value="JwtTestControllerAPI")
public class JwtTestController {
    
    private JwtUtil jwtUtil;
    
    @RequestMapping(value = "/api/generateToken", method = RequestMethod.PUT)
    public BaseDTO tipqaLogin() throws Exception, Throwable {
        BaseDTO response = new BaseDTO();
        try {
            JwtUser jwtUser = new JwtUser("admin", 1, "USER");
            String generatedToken = jwtUtil.generateToken(jwtUser);
            response.setMessage(generatedToken);
        } catch (Exception e) {
            e.printStackTrace();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
   }

}
