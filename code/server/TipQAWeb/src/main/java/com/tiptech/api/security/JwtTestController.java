// LINT_TAG BF80D41928E44C2788F65D2D03CBE0C24BF46CF2B4913F08F28002329BB3749A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.api.security;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqaweb.security.JwtUtil;
import com.tiptech.tipqaweb.security.model.JwtUser;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value="JwtTestControllerAPI")
public class JwtTestController {
    
    @Autowired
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
