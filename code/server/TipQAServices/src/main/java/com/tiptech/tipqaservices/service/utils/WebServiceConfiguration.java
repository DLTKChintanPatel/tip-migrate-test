package com.tiptech.tipqaservices.service.utils;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.oxm.jaxb.Jaxb2Marshaller;

@Configuration(value = "WebServiceConfiguration")
public class WebServiceConfiguration {
    
  @Bean(value = "marshaller")
  public Jaxb2Marshaller marshaller() {
    Jaxb2Marshaller marshaller = new Jaxb2Marshaller();
    // this package must match the package in the <generatePackage> specified in
    // pom.xml
    marshaller.setContextPath("com.tiptech.tipqaservices.deltek.cpwwsgenericmoduleservice");
    return marshaller;
  }
}
