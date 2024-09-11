// LINT_TAG EABB6C72455673099E0D5375F6E85AB59B66D0ECC6EA80310A9240FB2ECC52EC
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
import jakarta.servlet.ServletContext;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value="JwtTestControllerAPI")
public class JwtTestController {
    final static Logger logger = LogManager.getLogger(JwtTestController.class);
    @Autowired
    private JwtUtil jwtUtil;
    
    @Autowired
    private ServletContext context;
    
    @RequestMapping(value = "/api/generateToken", method = RequestMethod.PUT)
    public BaseDTO tipqaLogin(@RequestBody JwtUser tokenRequest) throws Exception, Throwable {
        BaseDTO response = new BaseDTO();
        try {
            JwtUser jwtUser = new JwtUser(tokenRequest.getLoginId(), tokenRequest.getExpirationDate());
            PropertyUtil.getSystemPropertyObjectAsJSON(context.getRealPath(""));
            String generatedToken = jwtUtil.generateToken(jwtUser);
            response.setMessage(generatedToken);
        } catch (Exception e) {
            e.printStackTrace();
            logger.error("JwtUser - error message: " + e.getMessage(), e);
            logger.error("JwtUser - stack trace: " + e.getStackTrace(), e);
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
   }

}
