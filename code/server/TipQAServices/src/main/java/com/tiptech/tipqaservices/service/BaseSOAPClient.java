package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.service.utils.Ns1UserTokenWebServiceCallback;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.ws.client.core.support.WebServiceGatewaySupport;

public class BaseSOAPClient extends WebServiceGatewaySupport {
  private static final Logger log = LoggerFactory.getLogger(BaseSOAPClient.class);
  
  public Object makeSOAPRequest(String endpoint, Object request) {
      return makeSOAPRequest(endpoint, request, null, null);
  }
  
  public Object makeSOAPRequest(String endpoint, Object request, String username, String password) {
      log.debug("Making SOAP request");
      if(StringHelper.isNullorEmpty(username)) {
          log.debug("without security.");
          return getWebServiceTemplate().marshalSendAndReceive(endpoint, request);
      } else {
          log.debug("with security");
          return getWebServiceTemplate().marshalSendAndReceive(endpoint, request, new Ns1UserTokenWebServiceCallback(username, password));
      }
  }
}
