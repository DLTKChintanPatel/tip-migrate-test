// LINT_TAG F3BF4269CB54AE6C1E87E7609855A44FF846B8466F2D8621BB40DD9385BF5384
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.service.utils.Ns1UserTokenWebServiceCallback;
import com.tiptech.tipqaservices.util.JwtTokenGenerator;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.oxm.jaxb.Jaxb2Marshaller;
import org.springframework.ws.client.core.WebServiceTemplate;
import org.springframework.ws.client.core.support.WebServiceGatewaySupport;

import java.util.Base64;

public class BaseSOAPClient extends WebServiceGatewaySupport {
    private static final Logger log = LogManager.getLogger(BaseSOAPClient.class);

    @Autowired
    JwtTokenGenerator jwtTokenGenerator;

  
  public Object makeSOAPRequest(String endpoint, Object request, Jaxb2Marshaller marshaller) {
      return makeSOAPRequest(endpoint, request, marshaller, null, null, null, null);
  }
  
  public Object makeSOAPRequest(String endpoint, Object request, Jaxb2Marshaller marshaller, String username, String usernameWithoutSysName, String password, String tokenType) {
      log.debug("Making SOAP request");
      WebServiceTemplate template = getWebServiceTemplate();
      template.setMarshaller(marshaller);
      template.setUnmarshaller(marshaller);
      if(StringHelper.isNullorEmpty(username)) {
          log.debug("without security.");
          return template.marshalSendAndReceive(endpoint, request);
      } else {
          log.debug("with security");
          if(password != null && "JWT Token".equals(tokenType)) {
              //base64 decode private key before use
              byte[] decodedBytes = Base64.getDecoder().decode(password);
              password = new String(decodedBytes);
              password = jwtTokenGenerator.generateToken("TIPQA", endpoint, usernameWithoutSysName, password);
          }

          return template.marshalSendAndReceive(endpoint, request, new Ns1UserTokenWebServiceCallback(username, password));
      }
  }
}
