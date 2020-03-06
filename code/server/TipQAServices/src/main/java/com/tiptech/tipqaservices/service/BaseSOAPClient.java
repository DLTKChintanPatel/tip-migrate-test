// LINT_TAG 315AB4A9DBC1C252526A671D13BAC2499555D855BD1C45E728BF6EEDD8A43F67
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.service.utils.Ns1UserTokenWebServiceCallback;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.oxm.jaxb.Jaxb2Marshaller;
import org.springframework.ws.client.core.WebServiceTemplate;
import org.springframework.ws.client.core.support.WebServiceGatewaySupport;

public class BaseSOAPClient extends WebServiceGatewaySupport {
  private static final Logger log = LoggerFactory.getLogger(BaseSOAPClient.class);
  
  public Object makeSOAPRequest(String endpoint, Object request, Jaxb2Marshaller marshaller) {
      return makeSOAPRequest(endpoint, request, marshaller, null, null);
  }
  
  public Object makeSOAPRequest(String endpoint, Object request, Jaxb2Marshaller marshaller, String username, String password) {
      log.debug("Making SOAP request");
      WebServiceTemplate template = getWebServiceTemplate();
      template.setMarshaller(marshaller);
      template.setUnmarshaller(marshaller);
      if(StringHelper.isNullorEmpty(username)) {
          log.debug("without security.");
          return template.marshalSendAndReceive(endpoint, request);
      } else {
          log.debug("with security");
          return template.marshalSendAndReceive(endpoint, request, new Ns1UserTokenWebServiceCallback(username, password));
      }
  }
}
