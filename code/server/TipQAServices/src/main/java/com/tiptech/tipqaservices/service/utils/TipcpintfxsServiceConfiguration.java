package com.tiptech.tipqaservices.service.utils;

import com.tiptech.tipqaservices.service.TipcpintfxsServiceClient;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.oxm.jaxb.Jaxb2Marshaller;

@Configuration
public class TipcpintfxsServiceConfiguration {
    
  @Bean
  public Jaxb2Marshaller marshaller() {
    Jaxb2Marshaller marshaller = new Jaxb2Marshaller();
    // this package must match the package in the <generatePackage> specified in
    // pom.xml
    marshaller.setContextPath("com.tiptech.tipqaservices.deltek.tipcpintfxsservice");
    return marshaller;
  }

  @Bean
  public TipcpintfxsServiceClient countryClient(Jaxb2Marshaller marshaller) {
    TipcpintfxsServiceClient client = new TipcpintfxsServiceClient();
    client.setMarshaller(marshaller);
    client.setUnmarshaller(marshaller);
    return client;
  }
}
