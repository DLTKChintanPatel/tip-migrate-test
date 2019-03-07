// LINT_TAG FD09B24579E33EF0A8A30163B4B9246AE5220C14B95F719A22B73FEA7EA36BA0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.api.security;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqaweb.security.JwtUtil;
import com.tiptech.tipqaweb.security.model.JwtUser;
import javax.servlet.ServletContext;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value="JwtTestControllerAPI")
public class JwtTestController {
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @Autowired
    private ServletContext context;
    
    @RequestMapping(value = "/api/generateToken", method = RequestMethod.PUT)
    public BaseDTO tipqaLogin() throws Exception, Throwable {
        BaseDTO response = new BaseDTO();
        try {
            JwtUser jwtUser = new JwtUser("admin", 1, "USER");
            PropertyUtil.getSystemPropertyObjectAsJSON(context.getRealPath(""));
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
