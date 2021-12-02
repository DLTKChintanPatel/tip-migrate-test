// LINT_TAG 21BBFF6C2D88CDA060B9061CFCE87B9D1BAF50441D5A26567C7F43BC0CD2C952
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.service.utils.Ns1UserTokenWebServiceCallback;
import com.tiptech.tipqaservices.util.JwtTokenGenerator;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.oxm.jaxb.Jaxb2Marshaller;
import org.springframework.ws.client.core.WebServiceTemplate;
import org.springframework.ws.client.core.support.WebServiceGatewaySupport;

public class BaseSOAPClient extends WebServiceGatewaySupport {
    private static final Logger log = LoggerFactory.getLogger(BaseSOAPClient.class);

    @Autowired
    JwtTokenGenerator jwtTokenGenerator;

  
  public Object makeSOAPRequest(String endpoint, Object request, Jaxb2Marshaller marshaller) {
      return makeSOAPRequest(endpoint, request, marshaller, null, null, null);
  }
  
  public Object makeSOAPRequest(String endpoint, Object request, Jaxb2Marshaller marshaller, String username, String usernameWithoutSysName, String password) {
      log.debug("Making SOAP request");
      WebServiceTemplate template = getWebServiceTemplate();
      template.setMarshaller(marshaller);
      template.setUnmarshaller(marshaller);
      if(StringHelper.isNullorEmpty(username)) {
          log.debug("without security.");
          return template.marshalSendAndReceive(endpoint, request);
      } else {
          log.debug("with security");
          if(password != null && password.length() > 200) {
              //if length is greater than assume that it is a private key
              password = jwtTokenGenerator.generateToken("TIPQA", endpoint, usernameWithoutSysName, password);
          }

          return template.marshalSendAndReceive(endpoint, request, new Ns1UserTokenWebServiceCallback(username, password));
      }
  }
}
